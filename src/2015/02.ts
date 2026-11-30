export default async (lineReader: AsyncIterable<string>) => {
  let part1: number = 0
  let part2: number = 0

  for await (const line of lineReader) {
    const [shortest, middle, longest] = line
      .match(/\d+/g)
      .map(Number)
      .sort((a: number, b: number) => a - b)
    const width = shortest * middle
    const height = shortest * longest
    const depth = middle * longest
    part1 += 2 * width + 2 * height + 2 * depth + Math.min(width, height, depth)
    part2 += 2 * shortest + 2 * middle + shortest * middle * longest
  }

  return { part1, part2 }
}
