import { countLandlockedSlots, newlyLandlockedSlots } from './12'

describe('2025/12 packing heuristic', () => {
  test('counts empty cells enclosed by occupied cells', () => {
    expect(
      countLandlockedSlots([
        ['#', '#', '#'],
        ['#', '.', '#'],
        ['#', '#', '#']
      ])
    ).toBe(1)
  })

  test('does not count empty cells still connected to the board edge', () => {
    expect(
      countLandlockedSlots([
        ['#', '#', '#'],
        ['#', '.', '#'],
        ['.', '.', '.']
      ])
    ).toBe(0)
  })

  test('scores a placement by the number of newly trapped cells', () => {
    const before = [
      ['#', '#', '#'],
      ['#', '.', '#'],
      ['.', '.', '.']
    ]
    const after = [
      ['#', '#', '#'],
      ['#', '.', '#'],
      ['.', '#', '.']
    ]

    expect(newlyLandlockedSlots(before, after)).toBe(1)
  })
})
