import { describe, expect, test } from '@jest/globals'
import { flipHorizontal, flipVertical, rotate } from './grid'

describe('util/grid', () => {
  test('rotate 0', () => {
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

  test('flip horizontal ', () => {
    let grid = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ]
    let expected = [
      [3, 2, 1],
      [6, 5, 4],
      [9, 8, 7]
    ]
    expect(flipHorizontal(grid)).toEqual(expected)
  })

  test('flip vertical', () => {
    let grid = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ]
    let expected = [
      [7, 8, 9],
      [4, 5, 6],
      [1, 2, 3]
    ]
    expect(flipVertical(grid)).toEqual(expected)
  })
})
