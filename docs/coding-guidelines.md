# Coding guidelines v1.0

- Typescript
- Aim for less than 1 second to solve both day puzzles
- Focus on readability. Code should be easy to follow with declarative functions
- Move away from structures like [number, number, number, string], they are fast but not easy to follow in code.
- after solution is done, I can remove the partial part codes. Solutions should run both parts in one go.
- start the code with variable declarations, them gather all auxiliary functions (properly named).
  On the final part of the file, we should then read the input, and do a simple readable procedure to get puzzle answers.

## Typing

- Do not use `any` type.
- avoid global.structureClone, it is very slow.
- Reuse types such as `Location`, `Dimension`, `World`, and auxiliary functions such as `getManhattanDistance`.
  They are there to help unclutter code.
- use [] instead of `Array`.
- If possible, avoid `Record` and use `Map`. `Set` are also useful sometimes instead of `Array`.
** for increments, try map.set("a", (map.get("a") ?? 0) + 1)
** prefer reduce for sums
- Prefer `Location` to `Point`. `Location` implies coordinates, `Point` is something that can have location or not.
- Prefer `for...of` and `for...in` than `forEach`:
** `for... of` loops over the **values**
** `for...in` loops over the **keys**.
** We can use break and continue (forEach we can't)
** we do not need to have the array ready for iteration (permutations and stuff)

## Coding names

- Be as declarative as possible, use function names to describe the steps
  Some functions names: `solveFor`, `deepFirst`, `breadthFirst`, `doDijkstra`

## Coding style

- try to separate part1 and part2, while avoiding unnecessary array walks for each part.

## Dependencies

- **Avoid** lodash, use native JS
- libraries allowed:
  \*\* spark-mp5 (md5 generation)

## Regex

- Prefer match with /g than matchAll, as in

      "abcabfgabsefd".match(/ab/) => ['ab', index: 0, input: 'abcabfgabsefd', groups: undefined]
      "abcabfgabsefd".match(/ab/g) => ['ab', 'ab', 'ab']
      "123123123".match(/ab/) => null

- find duplicate characters: line.match(/(.)\1/g)

## Path finding

- use pop() instead of splice(-1)[0]
- terminology:
** step: a node with extra info (location, distance/score, etc)
** path: list of steps.
** head: latest step from a path
** queue instead of opened
** visited

## X or Y?  Rows and Columns?

- Row goes vertical (↓), col goes horizontal (→)
- X goes horizontal (→), Y goes vertical (↓) like the HTML pages

| []()                   |                        |                        |                        |
| ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| row 0, col 0, x 0, y 0 | row 0, col 1, x 1, y 0 | row 0, col 2, x 2, y 0 | row 0, col 3, x 3, y 0 |
| row 1, col 0, x 0, y 1 | row 1, col 1, x 1, y 1 | row 1, col 2, x 2, y 1 | row 1, col 3, x 3, y 1 |
| row 2, col 0, x 0, y 2 | row 2, col 1, x 1, y 2 | row 2, col 2, x 2, y 2 | row 2, col 3, x 3, y 2 |
| row 3, col 0, x 0, y 3 | row 3, col 1, x 1, y 3 | row 3, col 2, x 2, y 3 | row 3, col 3, x 3, y 3 |

If it is confusing, use PointObj, where {row: number, col: number}

unless it is specified otherwise in the instructions.
Note that when printing worlds, world matrix are seen as rows and columns, so make sure locations
use same system. If they use x/y, they may refer to col/row instead of row/col

# Appendixes

For box drawing (https://en.wikipedia.org/wiki/Box-drawing_characters):

| 0      | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   | 9   | A   | B   | C   | D   | E   | F   |
| ------ | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| U+250x | ─   | ━   | │   | ┃   | ┄   | ┅   | ┆   | ┇   | ┈   | ┉   | ┊   | ┋   | ┌   | ┍   | ┎   | ┏   |
| U+251x | ┐   | ┑   | ┒   | ┓   | └   | ┕   | ┖   | ┗   | ┘   | ┙   | ┚   | ┛   | ├   | ┝   | ┞   | ┟   |
| U+252x | ┠   | ┡   | ┢   | ┣   | ┤   | ┥   | ┦   | ┧   | ┨   | ┩   | ┪   | ┫   | ┬   | ┭   | ┮   | ┯   |
| U+253x | ┰   | ┱   | ┲   | ┳   | ┴   | ┵   | ┶   | ┷   | ┸   | ┹   | ┺   | ┻   | ┼   | ┽   | ┾   | ┿   |
| U+254x | ╀   | ╁   | ╂   | ╃   | ╄   | ╅   | ╆   | ╇   | ╈   | ╉   | ╊   | ╋   | ╌   | ╍   | ╎   | ╏   |
| U+255x | ═   | ║   | ╒   | ╓   | ╔   | ╕   | ╖   | ╗   | ╘   | ╙   | ╚   | ╛   | ╜   | ╝   | ╞   | ╟   |
| U+256x | ╠   | ╡   | ╢   | ╣   | ╤   | ╥   | ╦   | ╧   | ╨   | ╩   | ╪   | ╫   | ╬   | ╭   | ╮   | ╯   |
| U+257x | ╰   | ╱   | ╲   | ╳   | ╴   | ╵   | ╶   | ╷   | ╸   | ╹   | ╺   | ╻   | ╼   | ╽   | ╾   | ╿   |
