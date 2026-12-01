import * as fs from 'node:fs'
import * as https from 'node:https'
import * as path from 'node:path'

const [year, dayArgument, ...titleParts] = process.argv.slice(2)
const day = Number(dayArgument)
const title = titleParts.join(' ').trim() || `Day ${day}`

if (!/^\d{4}$/.test(year ?? '') || !Number.isInteger(day) || day < 1 || day > 25) {
  console.error('usage: npm run makeDay -- {year} {day} [title] (year: four digits, day: 1-25)')
  process.exitCode = 1
} else {
  const root = __dirname
  const yearDirectory = path.join(root, 'src', year)
  const inputDirectory = path.join(root, 'input', year)
  const dayName = String(day).padStart(2, '0')
  const configPath = path.join(yearDirectory, `${dayName}.config.ts`)
  const sessionPath = path.join(root, '.aocrc')

  const createDay = async () => {
    if (fs.existsSync(configPath)) throw new Error(`${configPath} already exists`)
    if (!fs.existsSync(sessionPath)) throw new Error('Missing .aocrc; add your Advent of Code session token first')

    const session = fs.readFileSync(sessionPath, 'utf8').trim()
    if (!session) throw new Error('.aocrc is empty')

    // Fetch before creating files, so a failed request cannot leave a partial day scaffold.
    const input = await new Promise<string>((resolve, reject) => {
      const request = https.get(
        `https://adventofcode.com/${year}/day/${day}/input`,
        { headers: { Cookie: `session=${session}` } },
        (response) => {
          const chunks: Buffer[] = []
          response.on('data', (chunk: Buffer) => chunks.push(chunk))
          response.on('end', () => {
            if (response.statusCode !== 200) {
              reject(new Error(`Advent of Code returned HTTP ${response.statusCode}, ${Buffer.concat(chunks).toString('utf8').trim()}`))
              return
            }
            resolve(Buffer.concat(chunks).toString('utf8'))
          })
        }
      )
      request.on('error', reject)
    })

    fs.mkdirSync(yearDirectory, { recursive: true })
    fs.mkdirSync(inputDirectory, { recursive: true })
    fs.writeFileSync(path.join(inputDirectory, `${dayName}.input.txt`), input)
    fs.writeFileSync(path.join(inputDirectory, `${dayName}.test.txt`), '')
    fs.copyFileSync(path.join(root, 'src', 'template', 'index.ts'), path.join(yearDirectory, `${dayName}.ts`))

    const configTemplate = fs.readFileSync(path.join(root, 'src', 'template', 'config.ts.template'), 'utf8')
    const config = configTemplate
      .replace(/\{\{year}}/g, year)
      .replace(/\{\{day}}/g, String(day))
      .replace(/\{\{title}}/g, JSON.stringify(title))
    fs.writeFileSync(configPath, config)

    const readmeTemplate = fs.readFileSync(path.join(root, 'src', 'template', 'day.readme.md'), 'utf8')
    const readme = readmeTemplate.replace(/\{\{day}}/g, String(day)).replace(/\{\{title}}/g, title)
    fs.writeFileSync(path.join(yearDirectory, `${dayName}.readme.md`), readme)
    console.log(`Created ${year} day ${day}`)
  }

  void createDay().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
