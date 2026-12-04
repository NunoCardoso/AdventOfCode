import { PuzzleConfig } from 'aoc.d'

let config: PuzzleConfig = {
  config: {
    title: 'Foggy Forest',
    year: 2026,
    day: 3,
    result: 'finished',
    status: 'solved',
    speed: 'fast',
    code: 'clean',
    difficulty: 3
  },
  logLevel: 'info',
  test: [
    {
      id: 'test',
      answers: {
        part1: 1,
        part2: 5
      }
    },
    {
      id: 'test2',
      answers: {
        part1: 5
      }
    },
    {
      id: 'test3',
      answers: {
        part1: 30
      }
    },
    {
      id: 'test4',
      answers: {
        part2: 196
      }
    },
    {
      id: 'test5',
      answers: {
        part2: 6
      }
    }
  ],
  prod: {
    answers: {
      part1: 382,
      part2: 1865
    }
  }
}

export default config
