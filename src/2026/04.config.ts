import { PuzzleConfig } from 'aoc.d'

let config: PuzzleConfig = {
  config: {
    title: 'Perilous Pier',
    year: 2026,
    day: 4,
    result: 'finished',
    status: 'solved',
    speed: 'fast',
    code: 'clean',
    difficulty: 2
  },
  logLevel: 'info',
  test: [
    {
      id: 'test',
      answers: {
        part1: 16
      }
    },
    {
      id: 'test2',
      answers: {
        part2: 16
      }
    }
  ],
  prod: {
    answers: {
      part1: 8139,
      part2: 1687
    }
  }
}

export default config
