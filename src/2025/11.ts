import { Params } from 'aoc.d'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  let tree: Record<string, string[]> = {}
  for await (const line of lineReader) {
    const values = line.split(':')
    tree[values[0]] = values[1].trim().split(' ')
  }

  const solveFor = (from: string, to: string, cache: Record<string, number>): number => {
    if (cache[from] !== undefined) return cache[from]
    let result = 0
    if (from === to) result = 1
    else if (!tree[from]?.length) result = 0
    else {
      for (const nextFrom of tree[from]) result += solveFor(nextFrom, to, cache)
    }
    cache[from] = result
    return result
  }

  const solveForPart1 = () => solveFor('you', 'out', {})

  const solveForPart2 = () =>
    solveFor('svr', 'dac', {}) * solveFor('dac', 'fft', {}) * solveFor('fft', 'out', {}) +
    solveFor('svr', 'fft', {}) * solveFor('fft', 'dac', {}) * solveFor('dac', 'out', {})

  if (!params.skipPart1) part1 = solveForPart1()
  if (!params.skipPart2) part2 = solveForPart2()

  return { part1, part2 }
}
