import { Params } from 'aoc.d'
import type { Dimension, World } from 'declarations'
import { transpileDeclaration } from 'typescript'

type TreePuzzle = {
  dimension: Dimension
  presents: number[]
}

type Present = string[][]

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

  const depthFirstSearch = (
    world: World,
    presentsLeft: number[],
    totalPresentsLeft: number,
    currentPath: string[],
    avaliableSlots: number,
    totalSlotsToFill: number,
    landLockedSlots: number
  ): boolean => {
    // first, let's see if we succeed
    if (totalPresentsLeft === 0) return true

    // if we have not enough available slots, we failed
    if (avaliableSlots < totalSlotsToFill) return false

    // I can pick the next piece, or I can rotate the current piece, or I can move to the next slot
    // I need an heuristic to decide which one, which heavy focus on putting pieces. I go for landlocked slots

    let newPresentsLeft = presentsLeft.slice()
  }

  const checkTree = (tree: TreePuzzle): boolean => {
    let world: World = []
    for (var row = 0; row < tree.dimension[1]; row++) world.push(new Array(tree.dimension[0]).fill('.'))

    let avaliableSlots = tree.dimension[0] * tree.dimension[1]

    let totalSlotsToFill = tree.presents.reduce(
      (acc, presentNumber, presentIndex) =>
        acc +
        presentNumber * presents[presentIndex].reduce((acc2, row) => acc2 + row.filter((r) => r === '#').length, 0),
      0
    )

    return depthFirstSearch(
      world,
      tree.presents.slice(),
      tree.presents.reduce((a, i) => a + i, 0),
      [],
      avaliableSlots,
      totalSlotsToFill,
      0
    )
  }

  const solveFor = (): number => trees.reduce((acc, tree) => acc + (checkTree(tree) ? 1 : 0), 0)

  if (!params.skipPart1) part1 = solveFor()
  if (!params.skipPart2) part2 = solveFor()

  return { part1, part2 }
}
