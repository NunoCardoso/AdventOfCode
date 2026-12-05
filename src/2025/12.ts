import { Params } from 'aoc.d'
import clc from 'cli-color'
import type { Dimension, DirectionAndFlip, Grid, Location, World } from 'declarations'
import { flipHorizontal, flipVertical, rotate } from 'util/grid'

type TreePuzzle = {
  dimension: Dimension
  presents: number[]
}

type Present = Grid<string>
type PresentMap = Record<DirectionAndFlip, Present>

type Move = {
  present: number
  location: Location
  direction: DirectionAndFlip
}

type Step = {
  world: World<string>
  boundingBox: Dimension
  stack: number[]
  moves: Move[]
  score: number
  availableSlots: number
  totalSlotsLeftToFill: number
}

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  let trees: TreePuzzle[] = []
  let presents: PresentMap[] = []
  let tempLines: string[][] = []
  let presentIndex = 0
  for await (const line of lineReader) {
    if (line.indexOf(':') > 0 && line.indexOf('x') > 0) {
      let bits = line.split(':')
      trees.push({
        dimension: bits[0].split('x').map(Number),
        presents: bits[1].trim().split(' ').map(Number)
      })
    } else {
      if (line.length > 0 && line.indexOf(':') < 0) {
        tempLines.push(line.trim().split(''))
      } else if (line.length === 0) {
        presents[presentIndex++] = {
          '^': tempLines,
          '>': rotate(tempLines, '>'),
          v: rotate(tempLines, 'v'),
          '<': rotate(tempLines, '<'),
          '-': flipHorizontal(tempLines),
          '|': flipVertical(tempLines)
        }
        tempLines = []
      }
    }
  }

  const getScore = (stack: number[], box: Dimension) => {
    return stack.reduce((acc, val) => acc + val, 0) * 10000 + box[0] * box[1]
  }

  const getTotalSlotsLeftToFill = (presentNumbers: number[], presents: PresentMap[]) =>
    presentNumbers.reduce(
      (acc, presentNumber, presentIndex) =>
        acc +
        presentNumber *
          presents[presentIndex]['^'].reduce(
            (acc2: number, row: string[]) => acc2 + row.filter((r) => r === '#').length,
            0
          ),
      0
    )

  const renderWorld = (tree: TreePuzzle, moves: Move[], puzzleNumber: number) => {
    console.log(tree, moves)
    const world: World<string> = Array(tree.dimension[0])
      .fill(null)
      .map(() => Array(tree.dimension[1]).fill('.'))
    let brick = [clc.red('#'), clc.yellow('#'), clc.green('#'), clc.cyan('#'), clc.blue('#'), clc.magenta('#')]
    for (const move of moves) {
      let present: Present = presents[move.present][move.direction]
      for (var row = 0; row < present.length; row++)
        for (var col = 0; col < present[0].length; col++)
          if (present[row][col] === '#') world[move.location[0] + row][move.location[1] + col] = brick[move.present]
    }
    console.info('====', puzzleNumber)
    for (const row of world) console.info(row.join(''))
    console.info('\n')
  }

  const renderMove = (move: Move) =>
    move.present + '-[' + move.location[0] + ',' + move.location[1] + ']' + move.direction

  const serializeState = (step: Step) => `${step.stack.join(',')}|${step.world.map((row) => row.join('')).join('/')}`

  const getCandidateStep = (step: Step, candidateMove: Move): Step | undefined => {
    let newStep: Step = {
      ...step,
      world: step.world.map((s) => s.slice()),
      stack: [...step.stack],
      moves: [...step.moves],
      boundingBox: [...step.boundingBox]
    }

    log.debug('candidateMove', candidateMove)

    let present = presents[candidateMove.present][candidateMove.direction]
    let totalSlots = 0

    for (var row = 0; row < present.length; row++) {
      for (var col = 0; col < present[0].length; col++) {
        if (present[row][col] === '#') {
          totalSlots++
          if (
            candidateMove.location[0] + row >= newStep.world.length ||
            candidateMove.location[1] + col >= newStep.world[0].length
          ) {
            log.debug('fail on bounds')
            return undefined
          }
          if (newStep.world[candidateMove.location[0] + row][candidateMove.location[1] + col] === '#') {
            log.debug('fail on conflict')
            return undefined
          } else {
            newStep.world[candidateMove.location[0] + row][candidateMove.location[1] + col] = present[row][col]
            if (candidateMove.location[0] + row > newStep.boundingBox[0])
              newStep.boundingBox[0] = candidateMove.location[0] + row
            if (candidateMove.location[1] + col > newStep.boundingBox[1])
              newStep.boundingBox[1] = candidateMove.location[1] + col
          }
        }
      }
    }
    log.debug('candidate success', newStep)

    // calculate score: Lowest better.
    // number of pieces * 10000, so the less pieces left, better
    // then, the lowest bounding box from [0,0]. smaller bounding box => more compact => better

    newStep.totalSlotsLeftToFill -= totalSlots
    newStep.availableSlots -= totalSlots
    newStep.stack[candidateMove.present]--
    newStep.moves.push(candidateMove)
    newStep.score = getScore(newStep.stack, newStep.boundingBox)
    return newStep
  }

  const doSearch = (avaliableSteps: Step[], failedStates: Set<string>): Move[] | undefined => {
    let step = avaliableSteps.pop()!
    log.debug('==== step', step)
    // first, let's see if we succeed
    if (step.stack.every((p) => p === 0)) {
      log.debug('success', step.moves)
      return step.moves
    }

    // if we have not enough available slots, we failed
    if (step.availableSlots < step.totalSlotsLeftToFill) {
      log.debug('fail', step)
      return undefined
    }

    let key = serializeState(step)
    if (failedStates.has(key)) return undefined

    // I can pick the next piece, I can rotate the current piece, or I can put on another slot
    // I need an heuristic to decide which one, which heavy focus on putting pieces.
    let found = false
    for (const presentIndex in step.stack) {
      if (step.stack[presentIndex] === 0) continue

      for (const direction of ['^', '>', 'v', '<', '-', '|'] as DirectionAndFlip[]) {
        for (var row = 0; row < step.world.length; row++) {
          for (var col = 0; col < step.world[0].length; col++) {
            let candidateStep: Step | undefined = getCandidateStep(step, {
              present: +presentIndex,
              direction,
              location: [row, col]
            } as Move)
            if (!!candidateStep) {
              found = true
              avaliableSteps.push(candidateStep)
            }
          }
        }
      }
    }
    if (!found) failedStates.add(key)
    else avaliableSteps.sort((a, b) => b.score - a.score) // lowest score is best, and goes last.
  }

  const checkTree = (tree: TreePuzzle, puzzleNumber: number): number => {
    let successFit: Move[] | undefined = undefined
    let boundingBox = [0, 0] as Dimension
    let openSteps = [
      {
        world: Array(tree.dimension[0])
          .fill(null)
          .map(() => Array(tree.dimension[1]).fill('.')),
        boundingBox,
        stack: tree.presents.slice(),
        moves: [],
        score: getScore(tree.presents, boundingBox),
        availableSlots: tree.dimension[0] * tree.dimension[1],
        totalSlotsLeftToFill: getTotalSlotsLeftToFill(tree.presents, presents)
      }
    ]
    let failedStates: Set<string> = new Set()
    let iteration = 0
    while (successFit === undefined && openSteps.length > 0) {
      let candidateSuccessFit = doSearch(openSteps, failedStates)
      if (!!candidateSuccessFit) successFit = candidateSuccessFit
      iteration++
      if (iteration % 1000 === 0)
        console.info('Iteration', iteration, 'open', openSteps.length, 'score', openSteps[openSteps.length - 1].score)
    }
    if (!!successFit) renderWorld(tree, successFit, puzzleNumber)
    return !!successFit ? 1 : 0
  }

  const solveFor = (): number => trees.reduce((acc, tree, i) => acc + checkTree(tree, i), 0)

  if (!params.skipPart1) part1 = solveFor()
  if (!params.skipPart2) part2 = solveFor()

  return { part1, part2 }
}
