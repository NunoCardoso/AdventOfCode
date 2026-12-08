import { Params } from 'aoc.d'
import { Direction, Location } from 'declarations'
import { flipHorizontal, flipVertical, rotate } from 'util/grid'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  let nodes: Record<string, string[]> = {}

  const addNode = (edge1: string, edge2: string) => {
    if (nodes[edge1] === undefined) nodes[edge1] = [edge2]
    else if (nodes[edge1].indexOf(edge2) < 0) nodes[edge1].push(edge2)
  }

  for await (const line of lineReader) {
    let values = line.split('-')
    values[1].split(',').forEach((n: string) => {
      addNode(values[0], n)
      addNode(n, values[0])
    })
  }

  let squareSide = Math.sqrt(Object.keys(nodes).length)

  let mySquare: string[][] = Array(squareSide)
    .fill(null)
    .map(() => new Array(squareSide).fill(''))

  const getCollectedItems = (square: string[][]): Record<string, Location> => {
    let res: Record<string, Location> = {}
    for (var row = 0; row < square.length; row++) {
      for (var col = 0; col < square[0].length; col++) {
        if (['1', '2', '3'].includes(square[row][col])) {
          res[square[row][col]] = [row, col]
        }
      }
    }
    return res
  }

  const compareDistances = (collectedItems: Record<string, Location>, coods: Record<string, Location>) => {
    const params2to1 = [params.coords['2'][0] - params.coords['1'][0], params.coords['2'][1] - params.coords['1'][1]]
    const collected2to1 = [
      collectedItems['2'][0] - collectedItems['1'][0],
      collectedItems['2'][1] - collectedItems['1'][1]
    ]
    if (params2to1[0] !== collected2to1[0] || params2to1[1] !== collected2to1[1]) return false

    const params3to1 = [params.coords['3'][0] - params.coords['1'][0], params.coords['3'][1] - params.coords['1'][1]]
    const collected3to1 = [
      collectedItems['3'][0] - collectedItems['1'][0],
      collectedItems['3'][1] - collectedItems['1'][1]
    ]
    if (params3to1[0] !== collected3to1[0] || params3to1[1] !== collected3to1[1]) return false

    const params3to2 = [params.coords['3'][0] - params.coords['2'][0], params.coords['3'][1] - params.coords['2'][1]]
    const collected3to2 = [
      collectedItems['3'][0] - collectedItems['2'][0],
      collectedItems['3'][1] - collectedItems['2'][1]
    ]
    if (params3to2[0] !== collected3to2[0] || params3to2[1] !== collected3to2[1]) return false
    return true
  }

  const flipSquare = (mySquare: string[][]): string => {
    const dirs: Direction[] = ['^', '>', 'v', '<']
    let tempSquare: string[][] = []
    let res: Location = [0, 0]
    main: for (const sit of ['.', '-', '|']) {
      if (sit === '.') tempSquare = mySquare.map((_) => _.slice())
      if (sit === '-') tempSquare = flipHorizontal(mySquare)
      if (sit === '|') tempSquare = flipVertical(mySquare)
      for (const dir of dirs) {
        tempSquare = rotate(mySquare, dir as Direction)
        let collectedItems: Record<string, Location> = getCollectedItems(tempSquare)
        if (compareDistances(collectedItems, params.coords)) {
          // found the correct orientation, now to get the coord.
          main2: for (var row = 0; row < tempSquare.length; row++) {
            for (var col = 0; col < tempSquare[0].length; col++) {
              if (tempSquare[row][col] === String(params.id)) {
                res = [row, col]
                break main2
              }
            }
          }
          // transpose
          res[0] += params.coords['1'][0] - collectedItems['1'][0]
          res[1] += params.coords['1'][1] - collectedItems['1'][1]
          break main
        }
      }
    }
    return res.join(',')
  }

  const fillSquare = (mySquare: string[][], pos: number[], thisCorners: string[], thisEdges: string[]) => {
    let directionIndex = 0 // ['>', 'v', '<', '^']
    let outerSquare = pos[0] === pos[1] && pos[0] === 0
    let corner: boolean = true
    let first: boolean = true
    let previousValue: string = ''
    while (thisCorners.length > 0 || thisEdges.length > 0) {
      if (corner) {
        if (first) {
          let cornerIndex
          if (outerSquare) cornerIndex = 0
          else {
            cornerIndex = thisCorners.findIndex(
              (c) => nodes[c].includes(mySquare[pos[0]][pos[1] - 1]) && nodes[c].includes(mySquare[pos[0] - 1][pos[1]])
            )
          }
          previousValue = thisCorners[cornerIndex]
          thisCorners.splice(cornerIndex, 1)
          mySquare[pos[0]][pos[1]] = previousValue
          log.debug('positioning corner first', corner, 'on pos', pos)
          pos[1]++
          first = false
        } else {
          let index = thisCorners.findIndex((i) => nodes[i].includes(previousValue))
          if (index >= 0) {
            previousValue = thisCorners[index]
            mySquare[pos[0]][pos[1]] = previousValue
            log.debug('positioning corner other', previousValue, 'on pos', pos)
            thisCorners.splice(index, 1)
            directionIndex++
            if (directionIndex === 0) pos[1]++
            if (directionIndex === 1) pos[0]++
            if (directionIndex === 2) pos[1]--
            if (directionIndex === 3) pos[0]--
          }
        }
        corner = false
        continue
      } else {
        let index: number = -1
        // this will be mostly 1, but for the initial corner, it will be 2.
        let edges = thisEdges.filter((i) => nodes[i].includes(previousValue))
        log.debug('got edges', edges)
        if (edges.length === 1) {
          index = thisEdges.findIndex((i) => nodes[i].includes(previousValue))
        } else {
          if (!outerSquare) {
            let checkPos: any
            if (directionIndex === 0) checkPos = [pos[0] - 1, pos[1]]
            if (directionIndex === 1) checkPos = [pos[0], pos[1] + 1]
            if (directionIndex === 2) checkPos = [pos[0] + 1, pos[1]]
            if (directionIndex === 3) checkPos = [pos[0], pos[1] - 1]
            let nodeToCheck = mySquare[checkPos[0]][checkPos[1]]
            index = thisEdges.findIndex((i) => nodes[i].includes(previousValue) && nodes[i].includes(nodeToCheck))
          } else {
            // whatever first of these two when we are in outer square
            index = thisEdges.findIndex((i) => nodes[i].includes(previousValue))
          }
        }
        if (index >= 0) {
          previousValue = thisEdges[index]
          thisEdges.splice(index, 1)
          mySquare[pos[0]][pos[1]] = previousValue
          log.debug('positioning edge outer', previousValue, 'on pos', pos)
          if (directionIndex === 0) pos[1]++
          if (directionIndex === 1) pos[0]++
          if (directionIndex === 2) pos[1]--
          if (directionIndex === 3) pos[0]--
        } else {
          corner = true
          continue
        }
      }
    }
  }

  const solveFor = (nodes: Record<string, string[]>, it: number) => {
    let keys = Object.keys(nodes)
    if (keys.length === 1) {
      mySquare[it][it] = keys[0]
      part1 = Number(mySquare[it][it])

      part2 = flipSquare(mySquare)
      return
    }
    let corners: string[] = []
    let edges: string[] = []

    Object.keys(nodes).forEach((n: string) => {
      if (nodes[n].length === 3) edges.push(n)
      else if (nodes[n].length === 2) corners.push(n)
    })
    let newNodes: Record<string, string[]> = {}
    fillSquare(mySquare, [it, it], corners.slice(), edges.slice())
    Object.keys(nodes).forEach((n) => {
      if (!corners.includes(n) && !edges.includes(n))
        newNodes[n] = nodes[n].filter((_) => !corners.includes(_) && !edges.includes(_))
    })
    return solveFor(newNodes, ++it)
  }

  solveFor(nodes, 0)

  return { part1, part2 }
}
