import aoc from 'aoc'
import { PuzzleConfig } from 'aoc.d'
import * as path from 'path'

const [year, dayArgument] = process.argv.slice(2)
const day = Number(dayArgument)

if (!/^\d{4}$/.test(year ?? '') || !Number.isInteger(day) || day < 1 || day > 25) {
  console.error('usage: npm run day -- {year} {day} (year: four digits, day: 1-25)')
  process.exitCode = 1
} else {
  const puzzleConfigPath = path.join(__dirname, 'src', year, String(day).padStart(2, '0') + '.config')
  try {
    const rawPuzzleConfig: PuzzleConfig = require(puzzleConfigPath).default
    void aoc(rawPuzzleConfig).catch((error: unknown) => {
      console.error(error)
      process.exitCode = 1
    })
  } catch (error) {
    console.error(`Unable to load puzzle config for ${year} day ${day}:`, error)
    process.exitCode = 1
  }
}
