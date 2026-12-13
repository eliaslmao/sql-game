import { skipTalk } from './path-test.mjs'
import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
mkdirSync('.test', { recursive: true })
const ff = process.argv.includes('--firefox')
const browser = ff
  ? await firefox.launch()
  : await chromium.launch({ channel: 'chrome' })
const p = await browser.newPage({
  viewport: { width: 967, height: 909 },
  reducedMotion: 'reduce',
})
p.setDefaultTimeout(10500)
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
const shot = (name, sel = 'main') =>
  p
    .locator(sel)
    .screenshot({ path: '.test/' + name + (ff ? '-ff' : '') + '.png' })
const act = (a) =>
  p
    .locator('[data-a="' + a + '"]:visible')
    .last()
    .click()
const point = async (x, y) => {
  const b = await p.locator('canvas').boundingBox()
  await p.mouse.click(b.x + (x * b.width) / 480, b.y + (y * b.height) / 288)
}
const talk = async (name) => {
  await p.waitForSelector('#talk:not([hidden])')
  assert.equal(await p.innerText('#talk .who b'), name)
  await p.keyboard.press('Escape')
}
try {
  await p.goto(pathToFileURL('dist/index.html').href)
  await p.waitForSelector('#quest button')
  await p.evaluate(() => document.fonts.ready)
  await shot('studio11')
  await act('menu')
  assert.deepEqual(await p.locator('dialog .pad button').allTextContents(), [
    'Ton & Musik',
    'Vollbild',
    'Falljournal',
    'SQL-Lexikon',
    'Karte',
    'Pause',
    'Fundbüro',
    'Spielhilfe',
  ])
  await shot('schicht', 'dialog')
  await act('close')
  await act('wallet')
  assert.equal(await p.locator('.skillinfo').isVisible(), false)
  assert.equal(await p.locator('[data-node=juna]').count(), 0)
  await p.locator('[data-node=time1]').focus()
  await p.keyboard.press('Enter')
  await p.keyboard.press('Tab')
  assert.ok(await p.locator('.skillinfo button[data-look]:focus').count())
  await p.keyboard.press('Escape')
  assert.ok(!(await p.isVisible('.skillinfo')))
  await p.hover('[data-node=time1]')
  await p.waitForSelector('.skillinfo:visible')
  await shot('skills-neu', 'dialog')
  await p.hover('.skytabs')
  assert.ok(!(await p.isVisible('.skillinfo')))
  await act('upgrades')
  await shot('orte', 'dialog')
  await act('team')
  await shot('crew', 'dialog')
  await act('tree')
  await p.setViewportSize({ width: 390, height: 844 })
  await p.click('[data-node=think]')
  await shot('skill-klein', 'dialog')
  await act('close')
  await p.setViewportSize({ width: 967, height: 909 })
  await point(150, 207)
  await talk('Pausensofa')
  await p.keyboard.press('e')
  await talk('Pausensofa')
  for (const x of [353, 435]) {
    await point(x, 87)
    await talk('Serverschrank')
  }
  await point(55, 58)
  await p.waitForSelector('[data-a=trail-0]')
  await act('close')
  await point(31, 122)
  await p.waitForSelector('canvas[aria-label="Studio 11 · Fundbüro"]')
  await p.waitForTimeout(3200)
  await shot('fundbuero')
  await point(141, 102)
  await p.waitForSelector('[data-a=trail-0]')
  await act('close')
  await p.keyboard.press('e')
  await p.waitForSelector('[data-a=trail-0]')
  await act('trail-0')
  await act('close')
  await point(241, 122)
  await p.waitForSelector('canvas[aria-label="Studio 11"]')
  await p.waitForTimeout(2400)
  await shot('zurueck')
  await point(150, 205)
  await p.waitForSelector('dialog[open]')
  assert.match(await p.innerText('dialog'), /Reißnagel|Polster/)
  await act('close')
  await point(53, 58)
  await p.waitForSelector('dialog[open]')
  assert.match(await p.innerText('dialog'), /Reißnagel/)
  await act('close')
  await point(263, 144)
  await p.waitForSelector('dialog[open]')
  assert.match(await p.innerText('dialog'), /Juna knotet/)
  await act('close')
  await act('next')
  assert.equal(await p.innerText('#talk .who b'), 'Kapitel 1')
  await skipTalk(p)
  await talk('Juna')
  assert.deepEqual(errors, [])
  console.log(
    'Tabs, tooltip, menu, furniture, west wing, hunt, return to mission OK',
  )
} catch (e) {
  await shot('studio-err', 'body')
  console.log(errors)
  throw e
} finally {
  await browser.close()
}
