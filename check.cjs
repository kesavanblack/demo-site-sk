const { JSDOM } = require('jsdom')
const fs = require('fs'),
  assert = require('assert')
const { window: w } = new JSDOM('<div id="root"></div>', {
  pretendToBeVisual: true,
  url: 'http://localhost/demo-site-sk/',
})
for (let k of [
  'MutationObserver',
  'document',
  'location',
  'history',
  'HTMLElement',
  'Element',
  'Node',
  'SVGElement',
  'requestAnimationFrame',
  'cancelAnimationFrame',
  'getComputedStyle',
])
  global[k] = w[k]
let draft = ''
global.FormData = w.FormData
global.window = Object.create(w)
for (const k of ['dispatchEvent', 'addEventListener', 'removeEventListener'])
  global.window[k] = w[k].bind(w)
Object.defineProperty(global.window, 'location', {
  value: {
    get pathname() {
      return w.location.pathname
    },
    get href() {
      return w.location.href
    },
    get origin() {
      return w.location.origin
    },
    get hash() {
      return w.location.hash
    },
    get search() {
      return w.location.search
    },
    assign(url) {
      draft = url
    },
  },
})
global.window.scrollTo = w.scrollTo = () => {}
w.Element.prototype.scrollIntoView = () => {}
w.matchMedia = () => ({
  matches: false,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  addEventListener() {},
})
const observers = []
global.IntersectionObserver = w.IntersectionObserver = class {
  targets = new Set()
  constructor(callback) {
    this.callback = callback
    observers.push(this)
  }
  observe(node) {
    this.targets.add(node)
  }
  unobserve(node) {
    this.targets.delete(node)
  }
  disconnect() {
    this.targets.clear()
  }
}
const tick = () => new Promise((r) => setTimeout(r, 350))
;(async () => {
  await import(
    './dist/assets/' +
      fs.readdirSync('dist/assets').find((x) => x.startsWith('index') && x.endsWith('.js'))
  )
  await tick()
  console.log(document.querySelector('h1')?.textContent)
  assert.equal(document.querySelectorAll('.hero .device').length, 3)
  assert(document.querySelector('.hero .device-finance .device-chart'))
  assert(document.querySelector('.device-primary').textContent.includes('Explore places'))
  assert(document.querySelector('.device-store').textContent.includes('Add to bag'))
  assert.equal(document.querySelectorAll('#about .architecture-slab').length, 3)
  assert.equal(document.querySelectorAll('.split .storyboard').length, 3)
  assert(!document.querySelector('main img[src*="unsplash"]'))
  assert.equal(document.querySelectorAll('.device .device-foot').length, 3)
  assert.equal(document.querySelectorAll('#about .architecture-slab text').length, 3)
  assert.equal(document.querySelectorAll('.split .story-detail').length, 9)
  assert.equal(document.querySelectorAll('.layerStack svg').length, 3)
  const group = [...document.querySelectorAll('.bento a')].slice(0, 3)
  const observer = observers.find((o) => o.targets.has(group[0]))
  assert(observer)
  observer.callback(
    group.map((target, i) => ({
      target,
      isIntersecting: true,
      boundingClientRect: { top: i < 2 ? 300 : 540 },
    })),
  )
  assert.deepEqual(
    group.map((n) => n.style.getPropertyValue('--wait')),
    ['0ms', '55ms', '0ms'],
  )
  assert(group.every((n) => n.classList.contains('entered') && !observer.targets.has(n)))
  console.log('Scroll entry, row timing and one-time reveal passed')
  const card = document.querySelector('.bento a')
  card.dispatchEvent(new w.MouseEvent('pointermove', { bubbles: true, clientX: 40, clientY: 100 }))
  await tick()
  assert(!card.style.getPropertyValue('--rx') && !card.style.getPropertyValue('--ry'))
  console.log('Layered hero, architecture, steady hover and section visuals passed')
  assert(document.querySelectorAll('.projects a').length === 6)
  const form = document.querySelector('#contact form')
  for (const [name, val] of Object.entries({
    name: 'Test & Co',
    company: 'A+B',
    phone: '+91 9345134420',
    email: 'test+web@example.org',
    requirements: '\u0ba4\u0bae\u0bbf\u0bb4\u0bcd #1 & 50% + custom website?',
  }))
    form.elements[name].value = val
  for (const el of form.querySelectorAll('select')) el.selectedIndex = 1
  form.querySelector('button[value=whatsapp]').click()
  await tick()
  const link = new URL(draft)
  assert.equal(link.origin + link.pathname, 'https://wa.me/919345134420')
  const message = link.searchParams.get('text')
  for (const [k, v] of new w.FormData(form)) assert(message.includes(v), k)
  assert.equal(message.split('\n').length, 9)
  form.querySelector('button[value=email]').click()
  assert(draft.startsWith('mailto:skyvaultsdevelopments@gmail.com?'))
  assert(decodeURIComponent(draft).includes('A+B'))
  console.log('WhatsApp and callback drafts passed')
  document.querySelector('.tech button').click()
  await tick()
  assert(document.querySelector('.tech p').textContent.includes('React'))
  document.querySelector('.timeline button:nth-child(2)').click()
  await tick()
  assert(document.querySelector('.stagePanel').textContent.includes('Delivery roadmap'))
  document.querySelector('.filters button:last-child').click()
  await tick()
  assert(document.querySelectorAll('.projects a').length === 1)
  document.querySelector('.industry button:nth-child(2)').click()
  await tick()
  assert(document.querySelector('.industry h3').textContent === 'Healthcare')
  document.querySelector('.Services button').click()
  await tick()
  assert(document.querySelectorAll('.Services a').length === 14)
  document.querySelector('.Services a').click()
  await tick()
  await tick()
  console.log(document.querySelector('h1')?.textContent)
  assert.equal(observer.targets.size, 0)
  assert(document.querySelector('.workbench .example[data-arrival="panel"]'))
  assert(document.querySelectorAll('details').length === 2)
  document.querySelector('button[aria-label="Mobile preview"]').click()
  await tick()
  assert(document.querySelector('.narrow'))
  for (const path of Object.keys((await import('./src/data.js')).pages).filter((x) =>
    x.startsWith('/services/'),
  )) {
    w.history.pushState({}, '', '/demo-site-sk' + path + '/')
    w.dispatchEvent(new w.PopStateEvent('popstate'))
    await tick()
    assert(document.querySelector('.studio h1'), path)
    assert.equal(document.querySelectorAll('.studio .story-detail').length, 3, path)
    document.querySelector('.stepper button:last-child').click()
    await tick()
    assert(document.querySelector('.stepper button:last-child[aria-pressed=true]'), path)
  }
  document.querySelector('footer a[href="/demo-site-sk/careers"]').click()
  await tick()
  await tick()
  assert(document.querySelector('.jobsHero'))
  document.querySelector('.roleList article:nth-of-type(2) button').click()
  await tick()
  document.querySelector('.roleInfo button').click()
  await tick()
  assert.equal(document.querySelector('[name=track]').value, 'Freelance')
  const application = document.querySelector('#apply form')
  for (const [name, value] of Object.entries({
    name: 'Test',
    phone: '1234567890',
    email: 'test@example.org',
    note: 'Test availability',
    resume: 'https://example.org/test.pdf',
  }))
    application.elements[name].value = value
  application.elements.consent.checked = true
  application.querySelector('button').click()
  assert(draft.startsWith('mailto:skyvaultsdevelopments@gmail.com?'))
  assert(decodeURIComponent(draft).includes('https://example.org/test.pdf'))
  console.log('UI passed')
  process.exit(0)
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
