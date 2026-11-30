export default async (lineReader: AsyncIterable<string>) => {
  let part1: number = 0
  let part2: number = 0
  let position = 0

  for await (const line of lineReader) {
    for (const it of line) {
      position++
      if (it === '(') part1++
      if (it === ')') part1--
      if (part1 === -1 && part2 === 0) part2 = position
    }
  }

  return { part1, part2 }
}
