# Advent of Code - puzzle solutions

This is my repo with code solutions for the amazing [Advent of Code](https://adventofcode.com/) challenge.

All code is written in TypeScript.

Puzzle inputs are private to each Advent of Code account and are not committed. A fresh clone needs inputs before
solutions can run. You can download inputs yourself or use `makeDay` with a local `.aocrc` session token. Do not
commit your token or input files.

Put inputs in the `input` directory, like this:

    ./input/2015/01.input.txt
    ./input/2015/02.input.txt
    ./input/2015/02.test1.txt

# Setup/install/run

Clone this repo, then do:

    npm install

To make a puzzle scaffold and download its input (the title is optional):

    npm run makeDay -- {year} {day} [title]

To run a puzzle program, do:

    npm run day -- {year} {day}

To run the whole year of puzzles:

    npm run year -- {year}

Reports are written to the `reports` directory after all configured days finish successfully. Existing reports are
left intact when a run fails. `npm run check` runs Biome, the tooling typecheck, and Jest; `npm run fix` applies
Biome fixes and typechecks the tooling.

Additional, reorganized references are available in [solution guidelines](docs/solution-guidelines.md) and
[algorithm notes](docs/algorithms.md). The detailed original guidance and appendixes remain below.

# Puzzle status

| year | result        | status      | speed                         | code                  | comment                                                  | report          |
| ---- | ------------- | ----------- | ----------------------------- | --------------------- | -------------------------------------------------------- | --------------- |
| 2015 | ✅ FINISHED   | ✅ SOLVED   | all but MD5s under 1 second   | linted, cleaned       | all done                                                 | reports/2015.md |
| 2016 | ❌ UNFINISHED | ❌ UNSOLVED | all but 3 MD5s under 1 second | linted, cleaned       | stuck on 22 (hard disk move)                             | reports/2016.md |
| 2017 | ❌ UNFINISHED | ❌ UNSOLVED | all under 1 second            | linted, cleaned       | In progress, waiting on 20                               | reports/2017.md |
| 2018 | ❌ UNFINISHED | ❌ UNSOLVED | all under 1 second            | linted, cleaned       | In progress, waiting on 14                               | reports/2018.md |
| 2019 | ❌ UNFINISHED | ❌ UNSOLVED | all under 1 second            | linted, cleaned       | In progress, waiting on 7                                | reports/2019.md |
| 2020 | ❌ UNFINISHED | ❌ UNSOLVED |                               |                       | In progress                                              | reports/2020.md |
| 2021 | ❌ UNFINISHED | ❌ UNSOLVED | all except 15 under 1 second  | linted, cleaned       | In progress, waiting on 19                               | reports/2021.md |
| 2022 | ❌ UNFINISHED | ✅ SOLVED   | all but 16, 23 under 1 second | linted, cleaned       | all solved                                               | reports/2022.md |
| 2023 | ❌ UNFINISHED | ❌ UNSOLVED | redoing 16                    | linted, cleaned to 16 | 16 refactor, last puzzles unsolved                       | reports/2023.md |
| 2024 | ❌ UNFINISHED | ✅ SOLVED   | ?                             | to do                 | 24 solved manually, code still needs clean and optimized | reports/2024.md |

# Puzzle options

| key               | type                                      | description                                                                              |
| ----------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| config.title      | string, optional                          | puzzle title                                                                             |
| config.summary    | string, optional                          | puzzle summary, to follow up the story                                                   |
| config.comment    | string, optional                          | puzzle comments on how I did with it                                                     |
| config.result     | 'finished', 'unfinished'                  | puzzle result: finished means solved, fast AND clean                                     |
| config.status     | 'solved', 'unsolved'                      | puzzle status                                                                            |
| config.speed      | 'unknown', 'slow', 'medium', fast', 'md5' | puzzle speed  (md5 is brute force that can't go faster)                                  |
| config.code       | 'clean', 'dirty'                          | puzzle code: clean means linted and formatted                                            |
| config.difficulty | 1-5                                       | puzzle difficulty: 1 solves in minutes, 4 means at least 1 day, 5 means more than 2 days |
| config.tags       | string[]?,                                | puzzle tags (see below)                                                                  |
| config.year       | string, mandatory                         | puzzle year                                                                              |
| config.day        | string, mandatory                         | puzzle day                                                                               |
| logLevel          | info, debug, warn, error                  | default: info                                                                            |
| mode              | string?                                   | if there is another solution (fastest, easiest, etc) default: normal                     |
| ui                | object                                    | UI stuff default: { show: false }                                                        |
| ui.show           | boolean                                   | show or not the UI                                                                       |
| ui.end            | boolean?                                  | show the UI in the end                                                                   |
| ui.during         | boolean?                                  | show the UI during iterations                                                            |
| ui.wait           | number?                                   | wait for X milliseconds between iterations                                               |
| ui.keypress       | boolean?                                  | wait for keypress                                                                        |
| test              | Test?, Test[]?                            | runs tests                                                                               |
| test.id           | string                                    | tied to the test input file name                                                         |
| test.input        | boolean, optional                         | defaults to true; set false when this test does not read an input file                   |
| test.params       | any                                       | additional params: can be whatever                                                       |
| test.answers      | any                                       | object with part1 and/or part2 answers. It decides if parts should run or be skipped.    |
| prod              | Prod?                                     | runs final                                                                               |
| prod.input        | boolean, optional                         | defaults to true; set false when this puzzle does not read an input file                 |
| prod.params       | any                                       | additional params                                                                        |
| prod.answers      | any                                       | object with part1 and/or part2 answers. It decides if parts should run or be skipped.    |
| params            | any                                       | params                                                                                   |

List of tags used:

- Dijkstra
- Recursion
- A*
- Permutation
- MD5
- Combination
- Breadth-first
- Depth-first
- Path-finding
- Bron–Kerbosch
- Regex


## TODO 

- do a nicer output with emojis and box drawing chars
- make output on report like a book, optional solve
- title and summary to XX.readme.md
- FUNNY STORY BITS in XX.readme.md



