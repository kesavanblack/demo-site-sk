import { readFile, writeFile, mkdir } from 'node:fs/promises'

// Serve only the ten selected logos from our own Pages site.
const output = new URL('../public/brands/', import.meta.url)
await mkdir(output, { recursive: true })
const icons = ['react', 'nodejs', 'python', 'java', 'flutter', 'aws', 'mysql', 'postgresql', 'mongodb', 'powerbi']

async function getLogo(name) {
  if (name === 'powerbi') {
    const response = await fetch('https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg', {
      signal: AbortSignal.timeout(6000),
      headers: { 'User-Agent': 'SkyVaultsBuild/1.0 (https://github.com/kesavanblack/demo-site-sk)' },
    })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    return response.text()
  }
  const icon = name === 'aws' ? 'amazonwebservices/amazonwebservices-original-wordmark' : name + '/' + name + '-original'
  return readFile(new URL('../node_modules/devicon/icons/' + icon + '.svg', import.meta.url), 'utf8')
}

await Promise.all(icons.map(async name => {
  let svg
  try {
    svg = await getLogo(name)
    if (!/<svg\b/i.test(svg) || /<script\b|<foreignObject\b|\son\w+\s*=|javascript:/i.test(svg)) {
      throw new Error('Unexpected logo content')
    }
  } catch (error) {
    console.warn('Using local logo for ' + name + ' (' + (error.code || error.message) + ')')
    svg = await readFile(new URL('../src/' + name + '.svg', import.meta.url), 'utf8')
  }
  await writeFile(new URL(name + '.svg', output), svg)
}))
