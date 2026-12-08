import { Params } from 'aoc.d'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: string = ''
  let part2: string = ''

  let seed: string = '',
    start: number = 0,
    length: number = 0
  for await (const line of lineReader) {
    let [what, amount] = line.split(': ')
    if (what === 'Seed') seed = amount
    if (what === 'Password start') start = +amount
    if (what === 'Password length') length = +amount
  }

  const solveFor = (seed: string, start: number, length: number): string => {
    let it = 0
    while (seed.length < length + start) {
      let s2 = seed.substring(it, 2 * it + 1)
      seed += [...s2].reverse().join('')
      it++
      log.debug('it', it, 'length', seed.length)
    }

    //log.debug(s)
    return seed.substring(start - 1, start + length - 1)
  }

  if (!params.skipPart1) part1 = solveFor(seed, start + 0, length)
  if (!params.skipPart2) part2 = solveFor(seed, start + 100000000000000, length)

  return { part1, part2 }
}
