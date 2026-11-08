import clc from 'cli-color'
import fs from 'fs'
import path from 'path'
import { Prod, PuzzleConfig, PuzzleOutput, PuzzleOutputAnswer, Result, Speed, Status, Test } from './aoc.d'

const readline = require('readline')

const padCenter = (s: string, len: number) => {
  const padding = Math.max(0, len - s.length)
  const leftPadding = Math.floor(padding / 2)
  const rightPadding = padding - leftPadding
  return ' '.repeat(leftPadding) + s + ' '.repeat(rightPadding)
}

export default async (puzzle: PuzzleConfig, options: { updateConfig?: boolean } = {}) => {
  const log = require('console-log-level')({ level: puzzle.logLevel })

  const year = puzzle.config.year.toString()
  const day = puzzle.config.day.toString().padStart(2, '0')
  const app = require(`./${year}/${day}${puzzle.mode ? '.' + puzzle.mode : ''}`).default

  const doRun = async (run: Test | Prod, isTest: boolean) => {
    const result: PuzzleOutput = {
      config: puzzle.config,
      mode: puzzle?.mode ?? '',
      time: 0,
      part1: {},
      part2: {},
      skipped: false,
      id: isTest ? (run as Test)?.id : 'Prod'
    }

    const runParams = {
      ...(puzzle.params ?? {}),
      ...(run.params ?? {}),
      logLevel: puzzle.logLevel,
      ui: puzzle.ui,
      isTest: isTest,
      skipPart1: run.answers.part1 === undefined,
      skipPart2: run.answers.part2 === undefined
    }

    if (runParams.skipPart1 && runParams.skipPart2) {
      result.skipped = true
      return result
    }

    let lineReader: any
    if (run.input !== false) {
      const targetFile = isTest ? (run as Test).id : 'input'
      const file = path.join(__dirname, '../input/', year, '/', `${day}.${targetFile}.txt`)
      if (!fs.existsSync(file)) {
        throw new Error(`Input file not found: ${file}`)
      }
      lineReader = readline.createInterface({ input: fs.createReadStream(file) })
    }

    if (puzzle.config.tags?.includes('MD5')) {
      log.warn('This will take some time, MD5 puzzle')
    }

    const startedAt = process.hrtime.bigint()
    const answer = await app(lineReader, runParams)
    result.time = Number(process.hrtime.bigint() - startedAt) / 1_000_000

    if (!runParams.skipPart1) {
      result.part1.skip = false
      result.part1.answer = answer.part1
      result.part1.expected = run.answers?.part1
    } else {
      result.part1.skip = true
    }

    if (!runParams.skipPart2) {
      result.part2.skip = false
      result.part2.answer = answer.part2
      result.part2.expected = run.answers?.part2
    } else {
      result.part2.skip = true
    }
    return result
  }

  const formatTime = (time: number): string => (time < 1000 ? `${time.toFixed(2)} ms` : `${(time / 1000).toFixed(2)} s`)

  const renderPart = (part: PuzzleOutputAnswer): string => {
    if (part.skip) return clc.yellow('⏭️  SKIPPED')

    const answer = String(part.answer)
    const shortAnswer = answer.includes('\n') ? `${answer.split('\n')[0]} …` : answer
    const passed = part.answer === part.expected
    const status = passed ? clc.green('✅') : clc.red('❌')
    const value = passed ? clc.green(shortAnswer) : clc.red(shortAnswer)
    const expected = passed ? '' : clc.yellow(` (expected ${part.expected})`)
    return `${status} ${value}${expected}`
  }

  const printResult = (output: PuzzleOutput, isTest: boolean) => {
    const icon = isTest ? '🧪' : '🎁'
    const label = isTest ? clc.cyan(output.id) : clc.magenta('PRODUCTION')
    console.info(`${icon} ${clc.bold(label)}  ${clc.blackBright('⏱ ' + formatTime(output.time))}`)

    if (!output?.part1?.skip) {
      console.info(`   ${clc.bold('PART 1')}  ${renderPart(output.part1)}`)
    }
    if (!output?.part2?.skip) {
      console.info(`   ${clc.bold('PART 2')}  ${renderPart(output.part2)}`)
    }
  }

  const printDebrief = (runs: { output: PuzzleOutput; isTest: boolean }[]) => {
    const completed = runs.filter(({ output }) => !output.skipped)
    const answers = completed.flatMap(({ output }) => [output.part1, output.part2]).filter((part) => !part.skip)
    const passedAnswers = answers.filter((part) => part.answer === part.expected).length
    const failedAnswers = answers.length - passedAnswers
    const tests = completed.filter(({ isTest }) => isTest)
    const passedTests = tests.filter(({ output }) =>
      [output.part1, output.part2].filter((part) => !part.skip).every((part) => part.answer === part.expected)
    ).length
    const totalTime = completed.reduce((total, { output }) => total + output.time, 0)
    const runtimeBadge = puzzle.config.tags?.includes('MD5')
      ? 'HASH GRIND'
      : totalTime < 100
        ? 'LIGHTSPEED'
        : totalTime < 1000
          ? 'TURBO MODE'
          : 'DEEP SPACE RUN'
    const answerScore = answers.length ? `${passedAnswers}/${answers.length} verified` : 'no expected answers'
    const testScore = tests.length ? `${passedTests}/${tests.length} passed` : 'no test cases configured'
    const resultLine =
      answers.length === 0
        ? '🫥 NO ANSWERS TO VERIFY'
        : failedAnswers === 0
          ? '🏆 ALL CHECKS GREEN'
          : `🚧 ${failedAnswers} CHECK(S) NEED ATTENTION`
    const details = [
      `ANSWER CHECKS  ${answerScore}`,
      `TEST CASES     ${testScore}`,
      `SOLVER TIME    ${formatTime(totalTime)}`,
      `RUNTIME CLASS  ${runtimeBadge}`,
      `TAGS           ${puzzle.config.tags?.join(', ') || 'none'}`
    ]
    const heading = `DAY ${day} DEBRIEF`
    const width = Math.max(heading.length, ...details.map((line) => line.length))

    console.info('')
    console.info(clc.bold(clc.cyan(`🏁 ${heading}`)))
    console.info(clc.cyan(`╭${'─'.repeat(width + 2)}╮`))
    for (const line of details) console.info(clc.cyan('│ ') + line.padEnd(width) + clc.cyan(' │'))
    console.info(clc.cyan(`╰${'─'.repeat(width + 2)}╯`))
    const resultColor = answers.length === 0 ? clc.yellow : failedAnswers === 0 ? clc.green : clc.red
    console.info(clc.bold(resultColor(resultLine)))
  }

  const syncConfig = (output: PuzzleOutput, rawPuzzleConfig: PuzzleConfig) => {
    // sync config with results
    // note that day 25 only has one part
    if (output?.part1 && (output?.part2 || output.config.day === 25)) {
      let newStatus: Status =
        output.part1.answer === output.part1.expected &&
        (output.part2.answer === output.part2.expected || output.config.day === 25)
          ? 'solved'
          : 'unsolved'
      let newSpeed: Speed = rawPuzzleConfig!.config!.tags?.includes('MD5')
        ? 'md5'
        : output.time <= 1000
          ? 'fast'
          : output.time <= 3000
            ? 'medium'
            : 'slow'
      let newResult: Result =
        rawPuzzleConfig!.config!.code === 'clean' && newStatus === 'solved' && ['fast', 'md5'].includes(newSpeed)
          ? 'finished'
          : 'unfinished'
      let changed =
        newStatus !== rawPuzzleConfig.config.status ||
        newSpeed !== rawPuzzleConfig.config.speed ||
        newResult !== rawPuzzleConfig.config.result

      if (changed) {
        let puzzleConfigPath = path.join(__dirname, year, day + '.config')
        let content = fs.readFileSync(puzzleConfigPath + '.ts', 'utf8')
        console.log('Updating config...')
        content = content
          .replaceAll(/status: '(.+)'/g, `status: '${newStatus}'`)
          .replaceAll(/speed: '(.+)'/g, `speed: '${newSpeed}'`)
          .replaceAll(/result: '(.+)'/g, `result: '${newResult}'`)
        fs.writeFileSync(puzzleConfigPath + '.ts', content)
      }
    }
  }

  let string = ` 🎅 Advent of Code ${year} / ${day} 🎅 `
  let title = puzzle.config.title
  let biggestString = Math.max(string.length, title.length + 2)

  console.info(clc.cyan('╔' + '═'.repeat(biggestString) + '╗'))
  console.info(clc.cyan(`║${padCenter(string, biggestString)}║`))
  console.info(clc.cyan(`║${clc.bold(padCenter(title, biggestString))}║`))
  console.info(clc.cyan('╚' + '═'.repeat(biggestString) + '╝'))
  console.info('')

  const runs: { output: PuzzleOutput; isTest: boolean }[] = []
  if (Object.prototype.hasOwnProperty.call(puzzle, 'test')) {
    if (Array.isArray(puzzle.test)) {
      for (const t of puzzle.test) {
        let output = await doRun(t, true)
        if (!output.skipped) {
          runs.push({ output, isTest: true })
          printResult(output, true)
        }
      }
    } else {
      let output = await doRun(puzzle.test as Test, true)
      if (!output.skipped) {
        runs.push({ output, isTest: true })
        printResult(output, true)
      }
    }
  }

  let productionOutput: PuzzleOutput | undefined
  if (Object.prototype.hasOwnProperty.call(puzzle, 'prod')) {
    let output = await doRun(puzzle.prod!, false)
    if (!output.skipped) {
      runs.push({ output, isTest: false })
      printResult(output, false)
      if (options.updateConfig !== false) syncConfig(output, puzzle)
      productionOutput = output
    }
  }

  printDebrief(runs)
  return productionOutput
}
