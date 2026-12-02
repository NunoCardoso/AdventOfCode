import { Params } from 'aoc.d'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  let robotPath: string = ''
  let colors = 'roygbv'
  let colorMap: Record<string, number> = {}
  let i = 0
  for (const c of colors) colorMap[c] = i++

  for await (const line of lineReader) robotPath = line

  const getDistance = (r: string, index: number): number => {
    if (colorMap[r] > index) return colorMap[r] - index
    if (colorMap[r] < index) return colors.length - index + colorMap[r]
    return colors.length
  }

  const solveForPart1 = (path: string): number =>
    path.split('').reduce((acc, r, i) => acc + getDistance(r, acc % colors.length), 0)

  const solveForPart2 = (path: string): number => {
    let pathMap: Record<string, number> = {}
    let position = 0
    for (const r of path)
      if (pathMap[r] === undefined) pathMap[r] = 1
      else pathMap[r]++
    let current = 'r'
    let availableColors = Object.keys(pathMap)
    while (availableColors.length > 0) {
      let newAvailableColors = availableColors.sort(
        (a, b) => getDistance(a, colorMap[current]) - getDistance(b, colorMap[current])
      )
      let nextColor: string = newAvailableColors.pop()!
      position += getDistance(nextColor, colorMap[current]) + colors.length * (pathMap[nextColor] - 1)
      availableColors = newAvailableColors
      current = nextColor
    }
    return position
  }

  if (!params.skipPart1) part1 = solveForPart1(robotPath)
  if (!params.skipPart2) part2 = solveForPart2(robotPath)

  return { part1, part2 }
}
