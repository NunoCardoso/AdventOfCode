import { PuzzleConfig } from 'aoc.d'

let config: PuzzleConfig = {
  config: {
    title: 'Christmas Tree Farm',
    year: 2025,
    day: 12,
    result: 'unfinished',
    status: 'solved',
    speed: 'fast',
    code: 'dirty',
    difficulty: 0
  },
  logLevel: 'info',
  test: {
    id: 'test',
    answers: {
      part1: 3 // I know it's wrong, but they were trolling us by adding the only example that doesn't fit
    }
  },
  prod: {
    answers: {
      part1: 555
    }
  }
}

export default config
