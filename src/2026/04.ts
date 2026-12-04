import { Params } from 'aoc.d'

export default async (lineReader: any, params: Params) => {
  const log = require('console-log-level')({ level: params.logLevel ?? 'info' })

  let part1: number = 0
  let part2: number = 0

  let barcodes: string[] = []
  for await (const line of lineReader) barcodes.push(line)

  const solveFor = (acc: number, barcode: string): number => {
    let barcodeLength = 1
    main: while (barcodeLength <= barcode.length) {
      let barcodeCursor: number = 0
      let seenLetters: string[] = new Array(barcodeLength)
      for (const letter of barcode) {
        let moddedCursor = barcodeCursor % barcodeLength
        if (letter !== '?') {
          if (seenLetters[moddedCursor] === undefined) {
            seenLetters[moddedCursor] = letter
          } else if (seenLetters[moddedCursor] !== letter) {
            barcodeLength++
            continue main // conflict, increase barcodeLength
          }
        }
        barcodeCursor++
      }
      log.debug(
        'seen',
        seenLetters,
        'non-empty',
        seenLetters.filter((s) => s !== undefined).length,
        'length',
        barcodeLength
      )
      // cases where I have holes in seen array, it's fine as it can be any letter
      if (seenLetters.filter((s) => s !== undefined).length <= barcodeLength) break
      barcodeLength++
    }
    return acc + barcodeLength
  }

  if (!params.skipPart1) part1 = barcodes.reduce((acc, barcode) => solveFor(acc, barcode), 0)
  if (!params.skipPart2) part2 = solveFor(0, barcodes.join(''))

  return { part1, part2 }
}
