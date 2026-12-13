import { build } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import { company, pages, email, phone } from '../src/data.js'
import config from '../vite.config.js'
const site = 'https://kesavanblack.github.io' + config.base
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
await build({ logLevel: 'error' })
// Compile the static renderer for this build only. No server code is published.
await build({
  logLevel: 'error',
  build: {
    ssr: 'scripts/render.jsx',
    outDir: 'node_modules/.sky-render',
    rollupOptions: { output: { entryFileNames: 'render.mjs' } },
  },
})
const { render } = await import('../node_modules/.sky-render/render.mjs')
const template = await readFile('dist/index.html', 'utf8')
const urls = []
const org = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company,
  url: site,
  logo: site + 'logo.svg',
  email,
  telephone: phone,
}
for (const [path, info] of Object.entries({
  ...pages,
  '/404': { title: 'Page not found | SkyVaults', desc: 'Page not found' },
})) {
  const missing = path === '/404'
  const url = site + (path === '/' ? '' : path.slice(1) + '/')
  if (!missing) urls.push(url)
  const output = missing
    ? 'dist/404.html'
    : 'dist/' + path.slice(1) + (path === '/' ? '' : '/') + 'index.html'
  const title = escape(info.title),
    desc = escape(info.desc)
  const meta = [
    '<title>' + title + '</title>',
    '<meta name="description" content="' + desc + '">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + desc + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:image" content="' + site + 'logo.svg">',
    missing
      ? '<meta name="robots" content="noindex">'
      : '<link rel="canonical" href="' + url + '"><meta property="og:url" content="' + url + '">',
    '<script type="application/ld+json">' + JSON.stringify(org) + '</script>',
    path.startsWith('/services/')
      ? '<script id="service-schema" type="application/ld+json">' +
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: info.title.split(' | ')[0],
          description: info.desc,
          provider: org,
        }) +
        '</script>'
      : '',
  ].join('\n')
  const html = template
    .replace(/<title>.*?<\/title>/, () => meta)
    .replace('<div id="root"></div>', () => '<div id="root">' + render(path) + '</div>')
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, html)
}
await writeFile(
  'dist/sitemap.xml',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((url) => '<url><loc>' + url + '</loc></url>').join('') +
    '</urlset>',
)
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + site + 'sitemap.xml\n')
await writeFile('dist/.nojekyll', '')
console.log('Generated', urls.length, 'static pages and 404.html for', site)
