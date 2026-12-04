import { Params } from 'aoc.d'
import type { Grid, Location } from 'declarations'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  type Forest = Grid<string>

  let forest: Forest = []
  let rowToColMap: Map<number, number[]> = new Map()
  let colToRowMap: Map<number, number[]> = new Map()

  let rowCount = 0

  for await (const line of lineReader) {
    forest.push(line.trim().split(''))
    for (const [colIndex, colValue] of forest[rowCount].entries()) {
      if (colValue === '#') {
        if (!rowToColMap.has(rowCount)) rowToColMap.set(rowCount, [colIndex])
        else rowToColMap.get(rowCount)!.push(colIndex)
        if (!colToRowMap.has(colIndex)) colToRowMap.set(colIndex, [rowCount])
        else colToRowMap.get(colIndex)!.push(rowCount)
      }
    }
    rowCount++
  }

  let forestSize = [forest.length, forest[0].length]

  const isSquare = (point1: Location, point2: Location): boolean => {
    let distanceInRows: number = point2[0] - point1[0]
    let distanceInCols: number = point2[1] - point1[1]
    if (distanceInRows === 0 && distanceInCols === 0) return false

    const rotatedRows = distanceInCols
    const rotatedCols = -distanceInRows
    const thirdPoint: Location = [point1[0] + rotatedRows, point1[1] + rotatedCols]
    const fourthPoint: Location = [point2[0] + rotatedRows, point2[1] + rotatedCols]

    log.debug(`isSquare: ${point1} - ${point2} - ${thirdPoint} - ${fourthPoint}`)
    if (
      thirdPoint[0] < 0 ||
      thirdPoint[1] < 0 ||
      fourthPoint[0] < 0 ||
      fourthPoint[1] < 0 ||
      thirdPoint[0] >= forestSize[0] ||
      thirdPoint[1] >= forestSize[1] ||
      fourthPoint[0] >= forestSize[0] ||
      fourthPoint[1] >= forestSize[1]
    )
      return false

    if (
      rowToColMap.has(thirdPoint[0]) &&
      rowToColMap.get(thirdPoint[0])!.includes(thirdPoint[1]) &&
      rowToColMap.has(fourthPoint[0]) &&
      rowToColMap.get(fourthPoint[0])!.includes(fourthPoint[1])
    ) {
      log.debug(`Found square: ${point1} - ${point2} - ${thirdPoint} - ${fourthPoint}`)
      return true
    }
    return false
  }

  const solveForPart1 = (): number => {
    let count = 0
    for (const [rowIndex, colIndexes] of rowToColMap.entries())
      if (colIndexes.length > 1)
        for (var leftmost = 0; leftmost < colIndexes.length - 1; leftmost++)
          for (var rightmost = leftmost + 1; rightmost < colIndexes.length; rightmost++)
            if (isSquare([rowIndex, colIndexes[leftmost]], [rowIndex, colIndexes[rightmost]])) count++
    return count
  }

  const solveForPart2 = (): number => {
    let count = 0
    for (const [rowIndex, colIndexes] of rowToColMap.entries()) {
      for (const leftmostCol of colIndexes) {
        // now with rowIndex and colIndex, find all points that are in the area right and down
        let topLeftmostPoint: Location = [rowIndex, leftmostCol]
        for (const [rowIndex2, colIndexes2] of rowToColMap.entries()) {
          if (rowIndex2 >= rowIndex) {
            for (const rightmostCol of colIndexes2) {
              // not >=, as it will get edges that are all down, and those are duplicates
              if (rightmostCol > leftmostCol) {
                let ropRightmostPoint: Location = [rowIndex2, rightmostCol]
                if (isSquare(topLeftmostPoint, ropRightmostPoint)) count++
              }
            }
          }
        }
      }
    }
    return count
  }

  if (!params.skipPart1) part1 = solveForPart1()
  if (!params.skipPart2) part2 = solveForPart2()

  return { part1, part2 }
}
