import { Params } from 'aoc.d'
import clc from 'cli-color'
import type { Dimension, Direction, Grid, Location, World } from 'declarations'
import { rotate } from 'util/grid'

type TreePuzzle = {
  dimension: Dimension
  presents: number[]
}

type Present = Grid<string>

type Move = {
  present: number
  location: Location
  direction: Direction
}

type Step = {
  world: World<string>
  stack: number[]
  moves: Move[]
  availableSlots: number
  totalSlotsToFill: number
  landLockedSlots: number
}

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  let trees: TreePuzzle[] = []
  let presents: Present[] = []
  let tempLines: string[][] = []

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
        presents.push(tempLines)
        tempLines = []
      }
    }
  }

  const renderMove = (move: Move) =>
    move.present + '-[' + move.location[0] + ',' + move.location[1] + ']' + move.direction

  const getCandidateStep = (step: Step, candidateMove: Move): Step | undefined => {
    let newStep: Step = {
      ...step,
      world: step.world.map((s) => s.slice()),
      stack: [...step.stack],
      moves: [...step.moves]
    }

    log.debug('candidateMove', candidateMove)

    let present = rotate(presents[candidateMove.present], candidateMove.direction)
    let totalSlots = 0

    for (var row = 0; row < present.length; row++) {
      for (var col = 0; col < present[0].length; col++) {
        if (present[row][col] === '#') {
          totalSlots++
          if (row >= newStep.world.length || col >= newStep.world[0].length) {
            log.debug('fail on bounds')
            return undefined
          }
          if (newStep.world[candidateMove.location[0] + row][candidateMove.location[1] + col] === '#') {
            log.debug('fail on conflict')
            return undefined
          } else {
            newStep.world[candidateMove.location[0] + row][candidateMove.location[1] + col] = present[row][col]
          }
        }
      }
    }
    log.debug('candidate success', newStep)
    let newLandlockedSlots = 0
    newStep.totalSlotsToFill -= totalSlots
    newStep.availableSlots -= totalSlots + newLandlockedSlots
    newStep.landLockedSlots -= newLandlockedSlots
    newStep.stack[candidateMove.present]--
    newStep.moves.push(candidateMove)
    return newStep
  }
  const depthFirstSearch = (step: Step): Move[] | undefined => {
    log.debug('==== step', step)
    // first, let's see if we succeed
    if (step.stack.every((p) => p === 0)) {
      log.debug('success', step.moves)
      return step.moves
    }

    // if we have not enough available slots, we failed
    if (step.availableSlots < step.totalSlotsToFill) {
      log.debug('fail', step)
      return undefined
    }

    // I can pick the next piece, I can rotate the current piece, or I can put on another slot
    // I need an heuristic to decide which one, which heavy focus on putting pieces. I go for landlocked slots
    let poolOfCandidateSteps: Step[] = []

    for (const presentIndex in step.stack) {
      if (step.stack[presentIndex] === 0) continue

      for (const direction of ['^', '>', 'v', '<'] as Direction[]) {
        for (var row = 0; row < step.world.length - 2; row++) {
          for (var col = 0; col < step.world[0].length - 2; col++) {
            let candidateStep: Step | undefined = getCandidateStep(step, {
              present: +presentIndex,
              direction,
              location: [row, col]
            } as Move)
            if (!!candidateStep) poolOfCandidateSteps.push(candidateStep)
          }
        }
      }
    }

    poolOfCandidateSteps.sort((a, b) => b.landLockedSlots - a.landLockedSlots)
    log.debug('pool of candidates', poolOfCandidateSteps.length)

    for (const candidate of poolOfCandidateSteps) {
      const path = depthFirstSearch(candidate)
      if (path !== undefined) return path
    }
    return undefined
  }

  const getTotalSlotsToFill = (presentNumbers: number[], presents: Present[]) =>
    presentNumbers.reduce(
      (acc, presentNumber, presentIndex) =>
        acc +
        presentNumber * presents[presentIndex].reduce((acc2, row) => acc2 + row.filter((r) => r === '#').length, 0),
      0
    )

  const renderWorld = (tree: TreePuzzle, moves: Move[]) => {
    const world: World<string> = Array(tree.dimension[0])
      .fill(null)
      .map(() => Array(tree.dimension[1]).fill('.'))
    let brick = [clc.red('#'), clc.yellow('#'), clc.blue('#'), clc.green('#'), clc.magenta('#'), clc.cyan('#')]
    for (const move of moves) {
      let present: Present = rotate<Present>(presents[move.present].slice(), move.direction)
      for (var row = 0; row < present.length; row++)
        for (var col = 0; col < present[0].length; col++)
          world[move.location[0] + row][move.location[1] + col] = brick[move.present]
    }
    for (const row of world) console.info(row.join(''))
  }

  const checkTree = (tree: TreePuzzle): number => {
    const world = Array(tree.dimension[0])
      .fill(null)
      .map(() => Array(tree.dimension[1]).fill('.'))
    let moves: Move[] | undefined = depthFirstSearch({
      world,
      stack: tree.presents.slice(),
      moves: [],
      availableSlots: tree.dimension[0] * tree.dimension[1],
      totalSlotsToFill: getTotalSlotsToFill(tree.presents, presents),
      landLockedSlots: 0
    })
    if (!!moves) renderWorld(tree, moves)
    return !!moves ? 1 : 0
  }

  const solveFor = (): number => trees.reduce((acc, tree) => acc + checkTree(tree), 0)

  if (!params.skipPart1) part1 = solveFor()
  if (!params.skipPart2) part2 = solveFor()

  return { part1, part2 }
}
