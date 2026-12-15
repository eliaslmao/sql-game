import { skipTalk } from './path-test.mjs'
import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
mkdirSync('.test', { recursive: true })
const ff = process.argv.includes('--firefox')
const browser = ff
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
const p = await browser.newPage({ reducedMotion: 'reduce' })
p.setDefaultTimeout(5000)
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
const shot = (name) =>
  p
    .locator('main')
    .screenshot({ path: '.test/' + name + (ff ? '-ff' : '') + '.png' })
try {
  await p.setViewportSize({ width: 613, height: 909 })
  await p.goto(pathToFileURL('../dist/index.html').href)
  await p.waitForSelector('#quest [data-a=next]')
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(300)
  await shot('main613')
  assert.equal(await p.locator('#energy').innerText(), '')
  assert.equal(await p.locator('#wallet svg.coin').count(), 1)
  assert.equal(await p.locator('#quest button').count(), 1)
  assert.equal(await p.innerText('#quest small'), 'Mission 1')
  assert.equal(await p.innerText('#quest span'), 'Ein Ticket im Regen')
  for (const [width, height] of [
    [613, 909],
    [390, 844],
    [844, 390],
    [1366, 768],
    [1920, 1080],
    [320, 640],
  ]) {
    await p.setViewportSize({ width, height })
    if (width !== 613) await shot('main' + width)
    const problems = await p.evaluate(() => {
      const rect = (sel) => document.querySelector(sel).getBoundingClientRect()
      const c = rect('canvas'),
        out = []
      // Show the errand tracker with its longest goal while measuring.
      const errand = document.querySelector('#errand')
      errand.hidden = false
      errand.innerHTML =
        '<b>✉ Funkstille</b><span>Bring die Gästeliste zu Tarek in Studio 12.</span>'
      const buttons = [...document.querySelectorAll('#dock button, #level')]
      for (const [i, el] of buttons.entries()) {
        const a = el.getBoundingClientRect()
        const label = el.id || el.dataset.a
        if (
          a.top < c.top - 1 ||
          a.bottom > c.bottom + 1 ||
          a.left < c.left - 1 ||
          a.right > c.right + 1
        )
          out.push(label + ' outside')
        for (const other of buttons.slice(i + 1)) {
          const b = other.getBoundingClientRect()
          if (
            Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
          )
            out.push(label + ' overlaps ' + (other.id || other.dataset.a))
        }
      }
      for (const [x, y] of [
        [248, 242],
        [262, 139],
        [168, 156],
      ]) {
        const el = document.elementFromPoint(
          c.x + (x * c.width) / 480,
          c.y + (y * c.height) / 288,
        )
        if (el?.tagName !== 'CANVAS')
          out.push([x, y, el?.outerHTML.slice(0, 40)])
      }
      errand.hidden = true
      return out
    })
    assert.deepEqual(problems, [], width + 'px ' + JSON.stringify(problems))
  }
  // Stress the header with late-game balances without modifying the save.
  for (const width of [320, 390, 431, 561, 613, 931, 1024, 1366]) {
    await p.setViewportSize({ width, height: 909 })
    const overflow = await p.evaluate(() => {
      const level = document.querySelector('#level'),
        wallet = document.querySelector('#wallet'),
        title = document.querySelector('#quest span'),
        label = document.querySelector('#quest small')
      const nodes = [
        level.firstChild,
        level.lastChild,
        wallet.querySelector('#wp'),
        wallet.querySelector('#coins'),
        title.firstChild,
        label.firstChild,
      ]
      const prev = nodes.map((n) => n.textContent)
      const values = [
        'Level 86',
        '99999 XP',
        '250 WP',
        '23500',
        'Die verschobene Premiere',
        'Mission 85',
      ]
      nodes.forEach((n, i) => (n.textContent = values[i]))
      const bounds = (sel) =>
        document.querySelector(sel).getBoundingClientRect()
      const out =
        bounds('nav').right > bounds('canvas').right ||
        bounds('#quest').right > bounds('#crew').left ||
        bounds('#quest').left < bounds('#mini').right ||
        bounds('#quest').left < bounds('#bag').right ||
        bounds('#energy').width < 20
      nodes.forEach((n, i) => (n.textContent = prev[i]))
      return out
    })
    assert.equal(overflow, false, 'Late-game totals at ' + width)
  }
  await p.setViewportSize({ width: 613, height: 909 })
  await p.hover('#energy')
  await p.waitForSelector('#energyInfo')
  await p.click('#wallet')
  await p.waitForSelector('dialog .cosmos')
  await p.click('dialog [data-a=close]')
  await p.click('#quest span')
  await p.waitForSelector('#talk:not([hidden])')
  assert.equal(await p.innerText('#talk .who b'), 'Kapitel 1')
  await skipTalk(p)
  assert.equal(await p.innerText('#talk .who b'), 'Juna')
  await p.waitForFunction(
    () => document.querySelector('#talk .shown').textContent.trim().length > 0,
  )
  await shot('ticket-talk')
  assert.deepEqual(errors, [])
  console.log('HUD, energy, wallet, office, mission and Juna OK')
} finally {
  await browser.close()
}
