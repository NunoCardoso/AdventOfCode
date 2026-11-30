import { PuzzleConfig } from 'aoc.d'

let config: PuzzleConfig = {
  config: {
    title: 'Reactor',
    year: 2025,
    day: 11,
    result: 'finished',
    status: 'solved',
    speed: 'fast',
    code: 'clean',
    difficulty: 4
  },
  logLevel: 'debug',
  test: [
    {
      id: 'test',
      answers: {
        part1: 5
      }
    },
    {
      id: 'test2',
      answers: {
        part2: 2
      }
    }
  ],
  prod: {
    answers: {
      part1: 772,
      part2: 423227545768872
    }
  }
}

export default config
