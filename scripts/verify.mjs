import { pages } from '../src/data.js'
import { readFile, stat } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { JSDOM } = createRequire(import.meta.url)('jsdom')
import config from '../vite.config.js'
const site = new URL(config.base, 'https://kesavanblack.github.io')
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const html = async (p) => new JSDOM(await readFile('dist/' + p, 'utf8')).window.document
const home = await html('index.html')
const links = new Set()
for (const route of Object.keys(pages)) {
  const rel = route === '/' ? '' : route.slice(1) + '/'
  const doc = await html(rel + 'index.html')
  const url = site.href + rel
  assert.equal(doc.title, pages[route].title)
  assert.equal(doc.querySelector('link[rel=canonical]').href, url)
  assert(sitemap.includes(url))
  assert(doc.querySelector('#root h1')?.textContent.trim(), route)
  assert(doc.querySelector('script[type=module]'))
  for (const el of doc.querySelectorAll('[src], link[rel=stylesheet],link[rel=icon]')) {
    const target = new URL(el.getAttribute('src') || el.getAttribute('href'), url)
    assert(target.href.startsWith(site.href), target.href)
    assert((await stat('dist/' + target.pathname.slice(config.base.length))).isFile())
    assert(!target.href.includes('.jsx'))
  }
  for (const el of doc.querySelectorAll('a[href]')) {
    const target = new URL(el.getAttribute('href'), url)
    if (target.origin !== site.origin) continue
    assert(target.href.startsWith(site.href) || target.pathname + '/' === site.pathname, target.href)
    const path = '/' + target.pathname.slice(config.base.length).replace(/\/$/, '')
    assert(pages[path], target.href)
    if (target.hash)
      assert((path === '/' ? home : doc).getElementById(target.hash.slice(1)), target.href)
    links.add(target.href)
  }
}
assert((await html('404.html')).querySelector('meta[name=robots]'))
console.log(Object.keys(pages).length, 'static routes and', links.size, 'internal links passed')
