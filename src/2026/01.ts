import { Params } from 'aoc.d'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  let hash: Record<string, number> = {}
  for await (const line of lineReader)
    if (hash[line] == undefined) hash[line] = 1
    else hash[line]++

  let ordered = Object.keys(hash).sort((a, b) => hash[b] - hash[a])
  part1 = ordered.slice(0, 3).reduce((acc, val) => acc * +val, 1)
  part2 = ordered.slice(-3).reduce((acc, val) => acc * +val, 1)

  return { part1, part2 }
}
