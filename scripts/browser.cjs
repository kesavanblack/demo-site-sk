// Automated smoke tests against an isolated local static server, with no SPA fallback.
const { chromium } = require('playwright-core')
const fs = require('node:fs'),
  path = require('node:path'),
  http = require('node:http'),
  assert = require('node:assert/strict')
const live = process.argv.includes('--live')
const base = '/demo-site-sk/'
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (!url.pathname.startsWith(base)) {
    res.writeHead(404)
    return res.end()
  }
  const name = path.join('dist', url.pathname.slice(base.length))
  if (fs.existsSync(name) && fs.statSync(name).isDirectory() && !url.pathname.endsWith('/')) {
    res.writeHead(301, { Location: url.pathname + '/' + url.search })
    return res.end()
  }
  let file = url.pathname.endsWith('/') ? path.join(name, 'index.html') : name
  if (!fs.existsSync(file)) {
    file = 'dist/404.html'
    res.statusCode = 404
  }
  res.setHeader(
    'Content-Type',
    { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.html': 'text/html' }[
      path.extname(file)
    ] || 'application/octet-stream',
  )
  fs.createReadStream(file).pipe(res)
})
async function test() {
  if (!live) await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const url = live ? 'https://kesavanblack.github.io'+base : 'http://127.0.0.1:' + server.address().port + base
  const { pages } = await import('../src/data.js')
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({
        viewport: { width, height: 860 },
        isMobile: width < 600,
        hasTouch: width < 600,
      })
      page.setDefaultTimeout(10000)
      const errors = []
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
      })
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
      })
      for (const route of Object.keys(pages)) {
        await page.goto(url + (route === '/' ? '' : route.slice(1) + '/'))
        await page.waitForFunction(
          () => document.querySelector('main [data-arrival]') || document.querySelector('main .crumb'),
          null,
          { timeout: 7000 },
        )
        const state = await page.evaluate(() => ({
          heading: document.querySelector('h1')?.innerText,
          extra: document.documentElement.scrollWidth - innerWidth,
          images: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src),
        }))
        assert(
          state.heading && state.extra <= 1 && !state.images.length,
          route + ' ' + JSON.stringify(state),
        )
        if (route.startsWith('/services/')) {
          await page.locator('.stepper button').last().click()
          await page.locator('.offerGrid button').last().click()
          await page.locator('summary').first().click()
        }
      }
      await page.goto(url)
      await page.locator('#about').scrollIntoViewIfNeeded()
      await page.waitForSelector('#about .architecture.entered')
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      if (width < 600) await page.locator('.hamburger').click()
      await page.locator('.Services button').click()
      await page.locator('.Services a').first().click()
      await page.waitForSelector('.studio h1')
      await page.reload()
      await page.waitForSelector('.studio h1')
      await page.locator('.studio .btn').click()
      await page.waitForSelector('#contact select[name=service]')
      assert.equal(await page.locator('[name=service]').inputValue(), 'Website Development')
      await page.goto(url)
      for (const section of await page.locator('main > section').all())
        await section.scrollIntoViewIfNeeded()
      await page.locator('.timeline button').nth(1).click()
      await page.getByText('Deliverable', { exact: false }).first().waitFor()
      await page.locator('.filters button').last().click()
      assert.equal(await page.locator('.projects>a').count(), 1)
      await page.locator('.industry button').nth(1).click()
      assert.equal(await page.locator('.industry h3').innerText(), 'Healthcare')
      const logos = page.locator('.techMark')
      assert.equal(await logos.count(), 10)
      await logos.evaluateAll(elements => Promise.all(elements.map(el => {
        const image = new Image()
        image.src = getComputedStyle(el).backgroundImage.slice(5, -2)
        return image.decode()
      })))
      await page.locator('.tech button').first().click()
      await page.waitForSelector('.tech p')
      await page.goto(url + 'careers/')
      await page.locator('.roleList article button[aria-expanded]').last().click()
      await page.locator('.roleInfo button').click()
      assert.equal(await page.locator('[name=track]').inputValue(), 'Freelance')
      assert.deepEqual([...new Set(errors)], [])
      console.log(width, 'px production checks passed')
      await page.close()
    }
  } finally {
    await browser.close()
  }
}
test()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => {if(server.listening) server.close()})
