import { Params } from 'aoc.d'
import { Location } from 'declarations'
import { lineIntersect } from 'util/geometry'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  let tiles: Location[] = []
  for await (const line of lineReader) tiles.push(line.split(',').map(Number))

  const area = (corner1: Location, corner2: Location) =>
    (Math.abs(corner2[0] - corner1[0]) + 1) * (Math.abs(corner2[1] - corner1[1]) + 1)

  const approvedForPart2 = (corner1: Location, corner2: Location): boolean => {
    for (let i = 0; i < tiles.length - 1; i++) {
      console.log(tiles[i], tiles[i + 1], corner1, corner2, lineIntersect([tiles[i], tiles[i + 1]], [corner1, corner2]))
      if (lineIntersect([tiles[i], tiles[i + 1]], [corner1, corner2])) return false
    }
    return true
  }

  for (let i = 0; i < tiles.length - 1; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      let candidate = area(tiles[i], tiles[j])
      if (candidate <= part1 && candidate <= part2) continue
      if (candidate > part1) part1 = candidate
      if (candidate > part2 && approvedForPart2(tiles[i], tiles[j])) part2 = candidate
    }
  }

  return { part1, part2 }
}
