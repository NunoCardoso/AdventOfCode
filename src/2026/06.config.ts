import { PuzzleConfig } from 'aoc.d'

let config: PuzzleConfig = {
  config: {
    title: 'Obscured Airfield',
    year: 2026,
    day: 6,
    result: 'unfinished',
    status: 'solved',
    speed: 'fast',
    code: 'dirty',
    difficulty: 0
  },
  logLevel: 'info',
  test: {
    id: 'test',
    params: {
      id: 7,
      coords: {
        '1': [11, 20],
        '2': [10, 22],
        '3': [12, 20]
      }
    },
    answers: {
      part1: 6,
      part2: '12,22'
    }
  },
  prod: {
    params: {
      id: 2026,
      coords: {
        '1': [47, 30],
        '2': [29, 59],
        '3': [56, 35]
      }
    },
    answers: {
      part1: 943,
      part2: '43,58'
    }
  }
}

export default config
