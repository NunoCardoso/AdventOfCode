import type { Direction, World } from 'declarations'

export const rotate = <T extends any[][]>(present: T, direction: Direction): T => {
  if (direction === '^') return present
  let newPresent = present.map((p) => p.slice()) as T
  if (direction === '>') {
    for (var row = 0; row < present.length; row++)
      for (var col = 0; col < present[0].length; col++) newPresent[col][present.length - 1 - row] = present[row][col]
  }
  if (direction === '<') {
    for (var row = 0; row < present.length; row++)
      for (var col = 0; col < present[0].length; col++) newPresent[present[0].length - 1 - col][row] = present[row][col]
  }
  if (direction === 'v') {
    for (var row = 0; row < present.length; row++)
      for (var col = 0; col < present[0].length; col++)
        newPresent[present.length - 1 - row][present[0].length - 1 - col] = present[row][col]
  }
  return newPresent
}
