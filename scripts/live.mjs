import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const site = new URL('https://kesavanblack.github.io/demo-site-sk/')
const home = await readFile('dist/index.html', 'utf8')
const files = [...home.matchAll(/(?:src|href)="(\/demo-site-sk\/assets\/[^"]+)"/g)].map((m) => m[1])
assert(files.some((f) => f.endsWith('.js')) && files.some((f) => f.endsWith('.css')))
for (let attempt = 0; ; attempt++) {
  try {
    for (const file of ['', ...files, 'logo.svg', 'services/website-development/', 'careers/']) {
      const response = await fetch(new URL(file, site), {
        signal: AbortSignal.timeout(12000),
        cache: 'no-store',
      })
      assert(response.ok, file + ' HTTP ' + response.status)
      const type = response.headers.get('content-type') || ''
      if (file.endsWith('.js')) assert(type.includes('javascript'))
      else if (file.endsWith('.css')) assert(type.includes('text/css'))
      else if (file.endsWith('.svg')) assert(type.includes('image/svg'))
      else {
        const html = await response.text()
        assert(
          html.includes('<h1') && files.every((f) => html.includes(f)),
          'New release not visible yet',
        )
      }
    }
    console.log('Published build verified at', site.href)
    break
  } catch (error) {
    if (attempt >= 8) throw error
    console.log(error.message)
    await new Promise((resolve) => setTimeout(resolve, 10000))
  }
}
