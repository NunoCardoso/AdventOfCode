import { Params } from 'aoc.d'
import type { Dimension } from 'declarations'

type TreePuzzle = {
  dimension: Dimension
  presents: number[]
}

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  let trees: TreePuzzle[] = []
  let presents: number[] = []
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
        presents[presentIndex++] = tempLines.reduce((acc, l) => acc + l.filter((_) => _ === '#').length, 0)
        tempLines = []
      }
    }
  }

  const checkTree = (tree: TreePuzzle, puzzleNumber: number): number => {
    const presentsWidth = Math.floor(tree.dimension[0] / 3)
    const presentsHeight = Math.floor(tree.dimension[1] / 3)

    if (tree.presents.reduce((acc, p) => acc + p, 0) <= presentsWidth * presentsHeight) return 1

    let howManySlotsNeededToFit = tree.presents.reduce((acc, p, i) => acc + p * presents[i], 0)
    return howManySlotsNeededToFit <= tree.dimension[0] * tree.dimension[1] ? 1 : 0
  }

  const solveFor = (): number => trees.reduce((acc, tree, i) => acc + checkTree(tree, i), 0)

  if (!params.skipPart1) part1 = solveFor()

  return { part1, part2 }
}
