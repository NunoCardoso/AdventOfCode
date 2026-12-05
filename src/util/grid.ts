import type { Direction, World } from 'declarations'

export const rotate = <T extends any[][]>(grid: T, direction: Direction): T => {
  if (direction === '^') return grid
  let newGrid = grid.map((p) => p.slice()) as T
  if (direction === '>') {
    for (var row = 0; row < grid.length; row++)
      for (var col = 0; col < grid[0].length; col++) newGrid[col][grid.length - 1 - row] = grid[row][col]
  }
  if (direction === '<') {
    for (var row = 0; row < grid.length; row++)
      for (var col = 0; col < grid[0].length; col++) newGrid[grid[0].length - 1 - col][row] = grid[row][col]
  }
  if (direction === 'v') {
    for (var row = 0; row < grid.length; row++)
      for (var col = 0; col < grid[0].length; col++)
        newGrid[grid.length - 1 - row][grid[0].length - 1 - col] = grid[row][col]
  }
  return newGrid
}

export const flipHorizontal = <T extends any[][]>(grid: T) => {
  let newGrid = grid.map((p) => p.slice()) as T
  for (var row = 0; row < grid.length; row++)
    for (var col = 0; col < grid[0].length; col++) newGrid[row][grid[0].length - 1 - col] = grid[row][col]
  return newGrid
}

export const flipVertical = <T extends any[][]>(grid: T) => {
  let newGrid = grid.map((p) => p.slice()) as T
  for (var row = 0; row < grid.length; row++)
    for (var col = 0; col < grid[0].length; col++) newGrid[grid.length - 1 - row][col] = grid[row][col]
  return newGrid
}
