import { PuzzleConfig } from 'aoc.d'

let config: PuzzleConfig = {
  config: {
    title: 'Fulminating Farmland',
    year: 2026,
    day: 2,
    result: 'unfinished',
    status: 'solved',
    speed: 'fast',
    code: 'dirty',
    difficulty: 0
  },
  logLevel: 'debug',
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
        part2: 32
      }
    }
  ],
  prod: {
    answers: {
      part1: 3856,
      part2: 6415
    }
  }
}

export default config
