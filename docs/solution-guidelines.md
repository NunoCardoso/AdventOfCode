# Solution guidelines

## Puzzle configuration

Each day has a `{day}.config.ts` file that describes the puzzle and the runner inputs.

- `config.title`, `year`, and `day` identify the puzzle.
- `result`, `status`, `speed`, and `code` record progress and cleanup state.
- `difficulty` is a personal 1–5 estimate; `tags` describe algorithms or techniques used.
- `test` may be one test or an array of tests. Each test has an `id` matching `{day}.{id}.txt` and optional expected answers.
- `prod` describes the private input run. Omit an expected answer for a part to skip that part.
- `params`, `ui`, `logLevel`, and `mode` pass optional behavior to the solution.

## Coding conventions

- Write TypeScript and favor readable, declarative functions.
- Aim for under one second for both parts where practical; MD5 brute force is an expected exception.
- Keep the final input-reading and solving flow easy to scan. Share parsing or computation when both parts need it.
- Avoid `any`; reuse helpers and types from `src/util` where they clarify the code.
- Prefer native JavaScript over Lodash. `spark-md5` is available for MD5 puzzles.
- Prefer `for...of` when iteration needs `break`, `continue`, or lazy values.
- Use `Location` for grid coordinates. Rows increase downward and columns increase to the right; for x/y, x is horizontal and y is vertical.
- For pathfinding, use `queue` for pending work, `visited` for explored states, and distinguish a step (state plus cost) from a path (sequence of steps).

## Useful scripts

- `npm run check` runs Biome, TypeScript, and Jest.
- `npm run fix` applies Biome fixes and then runs TypeScript.
- `npm run day -- {year} {day}` runs one puzzle, including its configured tests.
- `npm run year -- {year}` runs production inputs in day order and writes reports.
