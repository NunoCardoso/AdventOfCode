import { describe, expect, test } from '@jest/globals'
import { rotate } from './grid'

describe('util/grid', () => {
  test('rotate north', () => {
    let grid = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ]
    expect(rotate(grid, '^')).toEqual(grid)
  })

  test('rotate 90', () => {
    let grid = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ]
    let expected = [
      [7, 4, 1],
      [8, 5, 2],
      [9, 6, 3]
    ]
    console.log('90', rotate(grid, '>'), expected)
    expect(rotate(grid, '>')).toEqual(expected)
  })

  test('rotate 180', () => {
    let grid = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ]
    let expected = [
      [9, 8, 7],
      [6, 5, 4],
      [3, 2, 1]
    ]
    expect(rotate(grid, 'v')).toEqual(expected)
  })

  test('rotate 270', () => {
    let grid = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ]
    let expected = [
      [3, 6, 9],
      [2, 5, 8],
      [1, 4, 7]
    ]
    expect(rotate(grid, '<')).toEqual(expected)
  })
})
