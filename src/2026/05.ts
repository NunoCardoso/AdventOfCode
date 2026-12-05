import { Params } from 'aoc.d'
import { dec2oct } from 'util/conversion'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  type Operation = [string, number, number | undefined]

  let operations: Operation[]
  for await (const line of lineReader)
    operations = line
      .replaceAll(/[\[\]]/g, '')
      .split(' ')
      .map((val: string) => {
        if (val.startsWith('/')) return ['/', +val.substring(1, val.length), undefined]
        if (val.startsWith('*')) return ['*', +val.substring(1, val.length), undefined]
        if (val.startsWith('o')) return ['oct', undefined, undefined]
        if (val.startsWith('b')) return ['bksp', undefined, undefined]
        if (val.indexOf('->') >= 0)
          return ['->', +val.substring(0, val.indexOf('-')), +val.substring(val.indexOf('>') + 1, val.length)]
        return ['set', +val]
      })

  const doOperation = (op: Operation, currentValue: number): number => {
    if (op[0] === '/') return Math.floor(currentValue / op[1])
    if (op[0] === '*') return Math.floor(currentValue * op[1])
    if (op[0] === 'oct') return +dec2oct(currentValue)
    if (op[0] === 'bksp') return Number(String(currentValue).substring(0, String(currentValue).length - 1))
    if (op[0] === '->') return Number(String(currentValue).replaceAll(String(op[1]), String(op[2])))
    return Number(String(currentValue) + String(op[1])) // set
  }

  const doDepthSearchPart1 = (currentValue: number, seen: Set<number>, level: number) => {
    if (level > 3) return
    for (const operation of operations) {
      let newValue = doOperation(operation, currentValue)
      seen.add(newValue)
      doDepthSearchPart1(newValue, seen, level + 1)
    }
  }

  const doDepthSearchPart2 = (currentValue: number, seen: Set<number>) => {
    for (const operation of operations) {
      let newValue = doOperation(operation, currentValue)
      if (String(newValue).length > 4) continue
      if (seen.has(newValue)) continue
      seen.add(newValue)
      doDepthSearchPart2(newValue, seen)
    }
  }

  const solveForPart1 = (): number => {
    const seen: Set<number> = new Set()
    seen.add(0)
    doDepthSearchPart1(0, seen, 1)
    return Array.from(seen).reduce((acc, val) => acc + val, 0)
  }

  const solveForPart2 = (): number => {
    const seen: Set<number> = new Set()
    seen.add(0)
    doDepthSearchPart2(0, seen)
    return Array.from(seen).reduce((acc, val) => acc + val, 0)
  }

  if (!params.skipPart1) part1 = solveForPart1()
  if (!params.skipPart2) part2 = solveForPart2()

  return { part1, part2 }
}
