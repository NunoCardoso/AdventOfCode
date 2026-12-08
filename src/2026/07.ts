import { Params } from 'aoc.d'
import { Location } from 'declarations'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: string | undefined = ''
  let part2: string | undefined = ''

  type Operation = {
    op: 'at' | 'between' | 'from' | 'from2' | 'double' | 'double2'
    target: string
    target2?: string
    location?: Location
  }

  type OperationMap = Record<string, Operation[]>

  let operations: OperationMap = {}
  let solvedOnes: Record<string, Location> = {}
  let unsolvedOnes: string[] = []
  for await (const line of lineReader) {
    let res
    if (line.indexOf('is at') > 0) {
      res = line.match(/(.+) is at (.+),(.+)/)
      if (operations[res[1]] === undefined) operations[res[1]] = []
      solvedOnes[res[1]] = [+res[2], +res[3]]
      let index = unsolvedOnes.indexOf(res[1])
      if (index >= 0) unsolvedOnes.splice(index, 1)
    } else if (line.indexOf('is between') > 0) {
      res = line.match(/(.+) is between (.+) and (.+)/)
      if (operations[res[1]] === undefined) operations[res[1]] = []
      operations[res[1]].push({
        op: 'between',
        target: res[2],
        target2: res[3]
      })
      if (operations[res[2]] === undefined) operations[res[2]] = []
      operations[res[2]].push({
        op: 'double',
        target: res[1],
        target2: res[3]
      })
      if (operations[res[3]] === undefined) operations[res[3]] = []
      operations[res[3]].push({
        op: 'double',
        target: res[1],
        target2: res[2]
      })
      if (solvedOnes[res[1]] === undefined) unsolvedOnes.push(res[1])
      if (solvedOnes[res[2]] === undefined) unsolvedOnes.push(res[2])
      if (solvedOnes[res[3]] === undefined) unsolvedOnes.push(res[3])
    } else {
      res = line.match(/(.+) is (.+),(.+) from (.+)/)
      if (operations[res[1]] === undefined) operations[res[1]] = []
      operations[res[1]].push({
        op: 'from',
        location: [+res[2], +res[3]],
        target: res[4]
      })
      if (operations[res[4]] === undefined) operations[res[4]] = []
      operations[res[4]].push({
        op: 'from2',
        location: [+res[2] * -1, +res[3] * -1],
        target: res[1]
      })
      if (solvedOnes[res[1]] === undefined) unsolvedOnes.push(res[1])
      if (solvedOnes[res[4]] === undefined) unsolvedOnes.push(res[4])
    }
  }

  const between = (
    target: string,
    target2: string,
    operations: OperationMap,
    seen: string[],
    solvedOnes: Record<string, Location>
  ): Location | null => {
    let loc1: Location | null = solveFor(target, operations, seen, solvedOnes)
    let loc2: Location | null = solveFor(target2, operations, seen, solvedOnes)
    if (loc1 === null || loc2 === null) return null
    return [(loc1[0] + loc2[0]) / 2, (loc1[1] + loc2[1]) / 2]
  }

  const doDouble = (
    target: string,
    target2: string,
    operations: OperationMap,
    seen: string[],
    solvedOnes: Record<string, Location>
  ): Location | null => {
    let locTarget: Location | null = solveFor(target, operations, seen, solvedOnes)
    let loc2: Location | null = solveFor(target2, operations, seen, solvedOnes)
    if (locTarget === null || loc2 === null) return null
    // target is the one in betweeen
    let delta = [locTarget[0] - loc2[0], locTarget[1] - loc2[1]]
    return [locTarget[0] + delta[0], locTarget[1] + delta[1]]
  }

  const from = (
    target: string,
    location: Location,
    operations: OperationMap,
    seen: string[],
    solvedOnes: Record<string, Location>
  ): Location | null => {
    let loc: Location | null = solveFor(target, operations, seen, solvedOnes)
    return loc === null ? null : [loc[0] + location[0], loc[1] + location[1]]
  }

  const solveFor = (
    source: string,
    operations: OperationMap,
    seen: string[],
    solvedOnes: Record<string, Location>
  ): Location | null => {
    log.debug('doing', source, operations[source])
    if (solvedOnes[source] !== undefined) {
      log.debug('found solved', source)
      return solvedOnes[source]
    }
    if (seen.includes(source)) {
      log.debug('found loop', source, seen)
      return null
    }
    let res: Location | null = null
    for (const op of operations[source]) {
      if (op.op.startsWith('from') && solvedOnes[op.target!] !== undefined) {
        res = [solvedOnes[op.target][0] + op.location![0], solvedOnes[op.target][1] + op.location![1]]
        solvedOnes[source] = res!
        break
      }
      if (op.op === 'between' && solvedOnes[op.target!] !== undefined && solvedOnes[op.target2!] !== undefined) {
        res = between(op.target!, op.target2!, operations, [...seen, source], solvedOnes)
        solvedOnes[source] = res!
        break
      }
      if (op.op.startsWith('double') && solvedOnes[op.target!] !== undefined && solvedOnes[op.target2!] !== undefined) {
        res = doDouble(op.target!, op.target2!, operations, [...seen, source], solvedOnes)
        solvedOnes[source] = res!
        break
      }

      if (op.op.startsWith('from')) {
        res = from(op.target!, op.location!, operations, [...seen, source], solvedOnes)
        if (res !== null) {
          solvedOnes[source] = res!
          break
        }
      }
      if (op.op === 'between') {
        res = between(op.target!, op.target2!, operations, [...seen, source], solvedOnes)
        if (res !== null) {
          solvedOnes[source] = res!
          break
        }
      }
      if (op.op.startsWith('double')) {
        res = doDouble(op.target!, op.target2!, operations, [...seen, source], solvedOnes)
        if (res !== null) {
          solvedOnes[source] = res!
          break
        }
      }
    }
    return res
  }

  const findIt = (source: string, operations: OperationMap, solvedOnes: Record<string, Location>): Location | null => {
    log.debug('doing for source', source)
    while (solvedOnes[source] === undefined) {
      let changed = false

      for (const op of operations[source]) {
        let result: Location | null = null
        log.debug('solving', op)
        if (op.op.startsWith('from') && solvedOnes[op.target] !== undefined) {
          result = [solvedOnes[op.target][0] + op.location![0], solvedOnes[op.target][1] + op.location![1]]
        } else if (
          op.op === 'between' &&
          solvedOnes[op.target] !== undefined &&
          solvedOnes[op.target2!] !== undefined
        ) {
          result = [
            (solvedOnes[op.target][0] + solvedOnes[op.target2!][0]) / 2,
            (solvedOnes[op.target][1] + solvedOnes[op.target2!][1]) / 2
          ] as Location
        } else if (
          op.op.startsWith('double') &&
          solvedOnes[op.target] !== undefined &&
          solvedOnes[op.target2!] !== undefined
        ) {
          result = [
            2 * solvedOnes[op.target][0] - solvedOnes[op.target2!][0],
            2 * solvedOnes[op.target][1] - solvedOnes[op.target2!][1]
          ]
        } else {
          result = findIt(op.target, operations, solvedOnes)
        }
        log.debug('result', result)
        if (result !== null) {
          solvedOnes[op.target] = result
          changed = true
          break
        }
      }

      if (!changed) return null
    }
    return solvedOnes[source]
  }

  if (!params.skipPart1) part1 = solveFor('SHOVEL', operations, [], solvedOnes)?.join(',')
  if (!params.skipPart2) part2 = findIt('X', operations, solvedOnes)?.join(',')

  return { part1, part2 }
}
