import { PuzzleConfig } from 'aoc.d'

let config: PuzzleConfig = {
  config: {
    title: 'Rhythmic Factory',
    year: 2026,
    day: 5,
    result: 'finished',
    status: 'solved',
    speed: 'fast',
    code: 'clean',
    difficulty: 2,
    tags: ['Depth-first']
  },
  logLevel: 'info',
  test: {
    id: 'test',
    answers: {
      part1: 4268,
      part2: 35332647
    }
  },
  prod: {
    answers: {
      part1: 14502,
      part2: 41934935
    }
  }
}

export default config
