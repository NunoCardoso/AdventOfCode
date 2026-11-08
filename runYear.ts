const path = require('path')
const fs = require('fs')

import aoc from 'aoc'
import { PuzzleConfig, PuzzleOutput, PuzzleOutputAnswer } from 'aoc.d'
import clc from 'cli-color'

var readline = require('readline')

if (!/^\d{4}$/.test(process.argv[2] ?? '')) {
  console.error('usage: npm run year -- {year} (year: four digits)')
  process.exitCode = 1
} else if (!fs.existsSync(path.join('src', process.argv[2]))) {
  console.error(`Puzzle year ${process.argv[2]} was not found under src`)
  process.exitCode = 1
} else {
  const year = process.argv[2]
  void runYear(year)
}

async function runYear(year: string) {
  const puzzles = fs
    .readdirSync(path.join('src', year))
    .filter((file: string) => /^\d{2}\.config\.ts$/.test(file))
    .sort()

  const resultFileMD = path.join('reports', year + '.md')
  const resultFileTXT = path.join('reports', year + '.txt')

  const getPuzzle = (p: string): PuzzleConfig => {
    const puzzle = require(path.join(__dirname, 'src', year, p))
    const config = { ...puzzle.default, logLevel: 'error', ui: { show: false } }
    delete config.test
    return config
  }

  const getDisplayWidth = (value: string): number => {
    let width = 0
    for (const character of value) {
      const codePoint = character.codePointAt(0)!
      if (
        codePoint === 0x200d ||
        (codePoint >= 0xfe00 && codePoint <= 0xfe0f) ||
        (codePoint >= 0x1f3fb && codePoint <= 0x1f3ff) ||
        /\p{Mark}/u.test(character)
      ) {
        continue
      }

      const isWide =
        (codePoint >= 0x1100 && codePoint <= 0x115f) ||
        (codePoint >= 0x2329 && codePoint <= 0x232a) ||
        (codePoint >= 0x2e80 && codePoint <= 0xa4cf && codePoint !== 0x303f) ||
        (codePoint >= 0xac00 && codePoint <= 0xd7a3) ||
        (codePoint >= 0xf900 && codePoint <= 0xfaff) ||
        (codePoint >= 0xfe10 && codePoint <= 0xfe19) ||
        (codePoint >= 0xfe30 && codePoint <= 0xfe6f) ||
        (codePoint >= 0xff00 && codePoint <= 0xff60) ||
        (codePoint >= 0xffe0 && codePoint <= 0xffe6) ||
        (codePoint >= 0x2600 && codePoint <= 0x27bf) ||
        (codePoint >= 0x1f000 && codePoint <= 0x1faff) ||
        (codePoint >= 0x20000 && codePoint <= 0x3fffd)

      width += isWide ? 2 : 1
    }
    return width
  }

  const padEndDisplay = (value: string, width: number): string =>
    value + ' '.repeat(Math.max(0, width - getDisplayWidth(value)))

  const padCenter = (s: string, len: number) => {
    const padding = Math.max(0, len - getDisplayWidth(s))
    const leftPadding = Math.floor(padding / 2)
    return ' '.repeat(leftPadding) + s + ' '.repeat(padding - leftPadding)
  }

  const renderTime = (time: number): string => {
    const seconds = time / 1000
    const badge = seconds < 1 ? '🟢' : seconds < 2 ? '🟡' : '🔴'
    const duration = time < 1000 ? `${time.toFixed(1)}ms` : `${seconds.toFixed(2)}s`
    return `${badge} ${duration}`
  }

  const renderTags = (tags: string[]): string => tags.join(', ')

  const difficultyList: string[] = ['', '🐣 Very easy', '🕺 Easy', '🔨 Medium', '😡 Hard', '💀 Very hard']
  const renderDifficulty = (d: number): string => difficultyList[d]

  const renderAnswer = (part: PuzzleOutputAnswer) => {
    if (!part || part.skip) return '⚪'
    const answer = String(part.answer)
    const renderedPart = answer.includes('\n') ? `${answer.substring(0, answer.indexOf('\n'))} …` : answer

    const badge = part.answer === part.expected ? '✅' : '❌'
    return `${badge} ${renderedPart}`
  }

  const getConsoleOutput = (results: PuzzleOutput[], useColors = false): string[] => {
    let output: string[] = []
    let partialWidth = {
      day: 'day'.length,
      title: 'title'.length,
      difficulty: 'Difficulty'.length,
      part1: 'Part 1'.length,
      part2: 'Part 2'.length,
      time: 'time'.length,
      tags: 'tags'.length
    }
    results.forEach((res) => {
      if (res.config.day.toString().length > partialWidth.day) partialWidth.day = res.config.day.toString().length
      if (getDisplayWidth(res.config.title) > partialWidth.title) partialWidth.title = getDisplayWidth(res.config.title)
      if (getDisplayWidth(renderDifficulty(res.config.difficulty)) > partialWidth.difficulty)
        partialWidth.difficulty = getDisplayWidth(renderDifficulty(res.config.difficulty))
      if (getDisplayWidth(renderAnswer(res.part1)) > partialWidth.part1)
        partialWidth.part1 = getDisplayWidth(renderAnswer(res.part1))
      if (getDisplayWidth(renderAnswer(res.part2)) > partialWidth.part2)
        partialWidth.part2 = getDisplayWidth(renderAnswer(res.part2))
      if (res.time && getDisplayWidth(renderTime(res.time)) > partialWidth.time)
        partialWidth.time = getDisplayWidth(renderTime(res.time))
      if (getDisplayWidth(renderTags(res.config.tags ?? [])) > partialWidth.tags)
        partialWidth.tags = getDisplayWidth(renderTags(res.config.tags ?? []))
    })
    let totalWidth =
      1 +
      partialWidth.day +
      3 +
      partialWidth.title +
      3 +
      partialWidth.difficulty +
      3 +
      partialWidth.part1 +
      3 +
      partialWidth.part2 +
      3 +
      partialWidth.time +
      3 +
      partialWidth.tags +
      1

    const frame = (line: string) => (useColors ? clc.cyan(line) : line)
    const cell = (value: string, width: number, color?: (value: string) => string) => {
      const paddedValue = padEndDisplay(value, width)
      return useColors && color ? color(paddedValue) : paddedValue
    }

    let string = ` 🎅 Advent of Code ${year} 🎅 `

    output.push(frame('╔' + '═'.repeat(totalWidth) + '╗'))
    output.push(
      frame('║') + (useColors ? clc.bold(padCenter(string, totalWidth)) : padCenter(string, totalWidth)) + frame('║')
    )

    output.push(
      frame(
        '╠' +
          '═'.repeat(partialWidth.day + 2) +
          '╦' +
          '═'.repeat(partialWidth.title + 2) +
          '╦' +
          '═'.repeat(partialWidth.difficulty + 2) +
          '╦' +
          '═'.repeat(partialWidth.part1 + 2) +
          '╦' +
          '═'.repeat(partialWidth.part2 + 2) +
          '╦' +
          '═'.repeat(partialWidth.time + 2) +
          '╦' +
          '═'.repeat(partialWidth.tags + 2) +
          '╣'
      )
    )

    const headerCell = (value: string, width: number) => {
      const paddedValue = padEndDisplay(value, width)
      return useColors ? clc.bold(clc.whiteBright(paddedValue)) : paddedValue
    }
    const separator = ' ║ '
    const headerRow =
      frame('║ ') +
      headerCell('Day', partialWidth.day) +
      frame(separator) +
      headerCell('Title', partialWidth.title) +
      frame(separator) +
      headerCell('Difficulty', partialWidth.difficulty) +
      frame(separator) +
      headerCell('Part 1', partialWidth.part1) +
      frame(separator) +
      headerCell('Part 2', partialWidth.part2) +
      frame(separator) +
      headerCell('Time', partialWidth.time) +
      frame(separator) +
      headerCell('Tags', partialWidth.tags) +
      frame(' ║')
    output.push(headerRow)

    output.push(
      frame(
        '╠' +
          '═'.repeat(partialWidth.day + 2) +
          '╬' +
          '═'.repeat(partialWidth.title + 2) +
          '╬' +
          '═'.repeat(partialWidth.difficulty + 2) +
          '╬' +
          '═'.repeat(partialWidth.part1 + 2) +
          '╬' +
          '═'.repeat(partialWidth.part2 + 2) +
          '╬' +
          '═'.repeat(partialWidth.time + 2) +
          '╬' +
          '═'.repeat(partialWidth.tags + 2) +
          '╣'
      )
    )

    results.forEach((res) => {
      let s = frame('║ ')
      s += cell(res.config.day.toString(), partialWidth.day, clc.cyan)
      s += frame(separator)
      s += cell(res.config.title, partialWidth.title, clc.whiteBright)
      s += frame(separator)
      s += cell(renderDifficulty(res.config.difficulty), partialWidth.difficulty, clc.magenta)
      s += frame(separator)
      const part1Color = res.part1.skip
        ? clc.blackBright
        : res.part1.answer === res.part1.expected
          ? clc.green
          : clc.red
      s += cell(renderAnswer(res.part1), partialWidth.part1, part1Color)
      s += frame(separator)
      const part2Color = res.part2.skip
        ? clc.blackBright
        : res.part2.answer === res.part2.expected
          ? clc.green
          : clc.red
      s += cell(renderAnswer(res.part2), partialWidth.part2, part2Color)
      s += frame(separator)
      const timeColor = res.time < 1000 ? clc.green : res.time < 2000 ? clc.yellow : clc.red
      s += cell(renderTime(res.time ?? 0), partialWidth.time, timeColor)
      s += frame(separator)
      s += cell(renderTags(res.config.tags ?? []), partialWidth.tags, clc.blue)
      s += frame(' ║')
      output.push(s)
    })

    output.push(
      frame(
        '╚' +
          '═'.repeat(partialWidth.day + 2) +
          '╩' +
          '═'.repeat(partialWidth.title + 2) +
          '╩' +
          '═'.repeat(partialWidth.difficulty + 2) +
          '╩' +
          '═'.repeat(partialWidth.part1 + 2) +
          '╩' +
          '═'.repeat(partialWidth.part2 + 2) +
          '╩' +
          '═'.repeat(partialWidth.time + 2) +
          '╩' +
          '═'.repeat(partialWidth.tags + 2) +
          '╝'
      )
    )
    return output
  }

  const getYearDebrief = (
    results: PuzzleOutput[],
    puzzleCount: number,
    totalTime: number,
    useColors = false
  ): string[] => {
    const completedResults = results.filter((result) => !result.skipped)
    const answers = completedResults.flatMap((result) => [result.part1, result.part2]).filter((part) => !part.skip)
    const verifiedAnswers = answers.filter((part) => part.answer !== undefined && part.expected !== undefined)
    const passedAnswers = verifiedAnswers.filter((part) => part.answer === part.expected).length
    const failedAnswers = verifiedAnswers.length - passedAnswers
    const fastest = [...completedResults].sort((a, b) => a.time - b.time)[0]
    const slowest = [...completedResults].sort((a, b) => b.time - a.time)[0]
    const md5Count = completedResults.filter((result) => result.config.tags?.includes('MD5')).length
    const formatDuration = (time: number) => (time < 1000 ? `${time.toFixed(1)}ms` : `${(time / 1000).toFixed(2)}s`)
    const answerRate = verifiedAnswers.length ? Math.round((passedAnswers / verifiedAnswers.length) * 100) : 0
    const details = [
      `PUZZLES COMPLETE  ${completedResults.length}/${puzzleCount}`,
      `ANSWER CHECKS     ${passedAnswers}/${verifiedAnswers.length} verified (${answerRate}%)`,
      `SOLVER TIME       ${formatDuration(totalTime)}`,
      `FASTEST DAY       ${fastest ? `Day ${fastest.config.day} · ${formatDuration(fastest.time)}` : 'n/a'}`,
      `SLOWEST DAY       ${slowest ? `Day ${slowest.config.day} · ${formatDuration(slowest.time)}` : 'n/a'}`,
      `MD5 PUZZLES       ${md5Count}`
    ]
    const width = Math.max(...details.map((line) => line.length))
    const color = (line: string) => (useColors ? clc.cyan(line) : line)
    const output = [`🏁 YEAR ${year} DEBRIEF`, color(`╭${'─'.repeat(width + 2)}╮`)]

    for (const line of details) output.push(`${color('│ ')}${line.padEnd(width)}${color(' │')}`)
    output.push(color(`╰${'─'.repeat(width + 2)}╯`))

    const status =
      verifiedAnswers.length === 0
        ? '🫥 NO ANSWERS TO VERIFY'
        : failedAnswers === 0
          ? '🏆 ALL ANSWERS VERIFIED'
          : `🚧 ${failedAnswers} ANSWER(S) NEED ATTENTION`
    const statusLine = failedAnswers === 0 ? clc.green(status) : clc.red(status)
    output.push(useColors ? clc.bold(statusLine) : status)
    return output
  }

  const getMdOutput = (results: PuzzleOutput[], puzzleCount: number, totalTime: number): string => {
    const completedResults = results.filter((result) => !result.skipped)
    const answers = completedResults.flatMap((result) => [result.part1, result.part2]).filter((part) => !part.skip)
    const verifiedAnswers = answers.filter((part) => part.answer !== undefined && part.expected !== undefined)
    const passedAnswers = verifiedAnswers.filter((part) => part.answer === part.expected).length
    const fastest = [...completedResults].sort((a, b) => a.time - b.time)[0]
    const slowest = [...completedResults].sort((a, b) => b.time - a.time)[0]
    const md5Count = completedResults.filter((result) => result.config.tags?.includes('MD5')).length
    const formatDuration = (time: number) => (time < 1000 ? `${time.toFixed(1)}ms` : `${(time / 1000).toFixed(2)}s`)
    let s = `# Advent of Code ${year} — Year Report\n\n`
    s += `| 🧩 Puzzles | ✅ Verified answers | ⏱️ Solver time | ⚡ Fastest | 🐢 Slowest | 🔐 MD5 puzzles |\n`
    s += '|---:|---:|---:|---|---|---:|\n'
    s += `| ${completedResults.length}/${puzzleCount} | ${passedAnswers}/${verifiedAnswers.length} | ${formatDuration(totalTime)} | `
    s += `${fastest ? `Day ${fastest.config.day} (${formatDuration(fastest.time)})` : 'n/a'} | `
    s += `${slowest ? `Day ${slowest.config.day} (${formatDuration(slowest.time)})` : 'n/a'} | ${md5Count} |\n\n`
    s += '## Puzzle notes\n\n'
    results.forEach((res) => {
      let md = path.join(__dirname, 'src', year, res.config.day.toString().padStart(2, '0') + '.readme.md')
      let mdS = fs.existsSync(md) ? fs.readFileSync(md, 'utf8') : `# Day ${res.config.day}: ${res.config.title}\n`
      if (mdS) s += mdS + '\n'
      s += 'Status: ' + res.config.status + '\n\n'
      if (res.config?.tags) s += 'Tags: ' + res.config?.tags.join(', ') + '\n\n'
    })
    s += 'Total time: ' + totalTime / 1000.0 + 's' + '\n\n'
    return s
  }
  const proceed = async (writeReport: boolean) => {
    let totalTime = 0
    let currentPuzzle: PuzzleConfig | undefined
    try {
      const loadedPuzzles = puzzles.map(getPuzzle)
      // console.log('Puzzles ', puzzles)
      let results: PuzzleOutput[] = []
      for (let puzzle of loadedPuzzles) {
        currentPuzzle = puzzle
        let res = (await aoc(puzzle!, { updateConfig: writeReport })) as PuzzleOutput
        if (!res) throw new Error(`Puzzle ${puzzle.config.day} did not produce a result`)
        results.push(res)
        console.clear()
        getConsoleOutput(results, true).map((c) => console.log(c))
        totalTime += res.time
      }
      const debrief = getYearDebrief(results, puzzles.length, totalTime, true)
      debrief.forEach((line) => console.log(line))
      if (writeReport) {
        fs.mkdirSync('reports', { recursive: true })
        const mdOutput = getMdOutput(results, puzzles.length, totalTime)
        const tempMD = `${resultFileMD}.tmp`
        const tempTXT = `${resultFileTXT}.tmp`
        fs.writeFileSync(tempMD, mdOutput)
        const textReport = [...getConsoleOutput(results), ...getYearDebrief(results, puzzles.length, totalTime)]
        fs.writeFileSync(tempTXT, textReport.join('\n'))
        fs.renameSync(tempMD, resultFileMD)
        fs.renameSync(tempTXT, resultFileTXT)
      } else {
        console.info('Skipped writing report files.')
      }
    } catch (e) {
      if (currentPuzzle) {
        console.error(`Failed running ${year} day ${currentPuzzle.config.day}: ${currentPuzzle.config.title}`)
      } else console.error(`Failed while loading puzzle configs for ${year}`)
      console.error(e)
      process.exitCode = 1
    } finally {
      console.log('done')
    }
  }

  if (fs.existsSync(resultFileMD) || fs.existsSync(resultFileTXT)) {
    const rl = readline.createInterface(process.stdin, process.stdout)
    rl.question('Report exists. Overwrite? [yes]/no: ', (answer: string) => {
      if (answer.toLowerCase() !== 'y' && answer.toLowerCase() !== 'yes' && answer !== '') {
        rl.close()
        proceed(false)
      } else {
        rl.close()
        proceed(true)
      }
    })
  } else {
    proceed(true)
  }
}
