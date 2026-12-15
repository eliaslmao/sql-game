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
  await p.goto(pathToFileURL('../dist/index.html').href)
  await p.waitForSelector('#quest button')
  await p.evaluate(() => document.fonts.ready)
  await shot('studio11')
  await act('menu')
  // Settings: sound controls inline, then fullscreen and the shift pages.
  assert.ok(await p.locator('dialog .mixer.inline [name=music]').isVisible())
  assert.deepEqual(
    await p.locator('dialog .pad button[data-a]').allTextContents(),
    ['Vollbild', 'Falljournal', 'SQL-Lexikon', 'Karte', 'Spielhilfe'],
  )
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
  // Above the own level only the name and the level are visible.
  await p.hover('[data-node=kon1]')
  assert.equal(
    (await p.innerText('.skillinfo')).replace(/\s+/g, ' ').trim(),
    'Kondition I Freigeschaltet ab Level 4',
  )
  // The smallest zoom shows the whole tree, with stars beyond every edge.
  for (let i = 0; i < 9; i++) await p.click('[data-zoom=out]')
  const gap = await p.evaluate(() => {
    const a = document.querySelector('.sky').getBoundingClientRect(),
      b = document.querySelector('.skywrap').getBoundingClientRect()
    const inside = [...document.querySelectorAll('.sky .star, .region')].every(
      (el) => {
        const r = el.getBoundingClientRect()
        return (
          r.left >= b.left &&
          r.right <= b.right &&
          r.top >= b.top &&
          r.bottom <= b.bottom
        )
      },
    )
    return {
      inside,
      spare: Math.min(
        b.left - a.left,
        a.right - b.right,
        b.top - a.top,
        a.bottom - b.bottom,
      ),
    }
  })
  assert.ok(gap.spare > 40 && gap.inside, JSON.stringify(gap))
  // It can still be dragged from there.
  const start = async () =>
    (await p.locator('[data-node=start]').boundingBox()).x
  const x0 = await start(),
    sky = await p.locator('.skywrap').boundingBox()
  await p.mouse.move(sky.x + 40, sky.y + 40)
  await p.mouse.down()
  await p.mouse.move(sky.x + 90, sky.y + 60, { steps: 6 })
  await p.mouse.up()
  assert.ok((await start()) - x0 > 30)
  await act('upgrades')
  await shot('orte', 'dialog')
  await act('team')
  assert.deepEqual(await p.locator('.lockcover b').allInnerTexts(), [
    'Freigeschaltet ab Level 13',
    'Freigeschaltet ab Level 21',
    'Freigeschaltet ab Level 33',
  ])
  await shot('crew', 'dialog')
  await act('tree')
  await p.setViewportSize({ width: 390, height: 844 })
  await p.click('[data-node=think]')
  await shot('skill-klein', 'dialog')
  await act('close')
  await p.setViewportSize({ width: 967, height: 909 })
  await point(251, 100)
  await talk('Pausensofa')
  await p.keyboard.press('e')
  await talk('Pausensofa')
  for (const x of [352, 379]) {
    await point(x, 87)
    await talk('Serverschrank')
  }
  await p.click('#bag')
  assert.equal(await p.locator('dialog .slot').count(), 12)
  assert.equal((await p.innerText('dialog .pad')).trim(), '')
  await act('close')
  await point(46, 100)
  await talk('Wasserspender')
  // The notice board has its own notes; the search starts in the Fundbüro.
  await point(92, 58)
  await p.waitForSelector('.pinboard')
  assert.equal(await p.locator('[data-a^=trail]').count(), 0)
  const notes = await p.locator('.note.fresh').count()
  assert.ok(notes >= 12)
  await p.click('[data-note=nachhilfe]')
  await p.locator('[data-strip]').last().click()
  assert.equal(await p.locator('[data-strip]').count(), 5)
  await shot('pinnwand', 'dialog')
  await p.keyboard.press('Escape')
  assert.ok(!(await p.locator('.noteview').isVisible()))
  assert.equal(await p.locator('.note.fresh').count(), notes - 1)
  await act('close')
  await point(43, 58)
  await p.waitForSelector('canvas[aria-label="Studio 11 · Fundbüro"]')
  await p.waitForTimeout(3200)
  await shot('fundbuero')
  // The wing is 225 units further left: crate, parcels, then the search.
  await point(53, 210)
  await p.waitForSelector('#talk .choices button')
  await p.click('#talk .choices button')
  await p.waitForSelector('#talk .who small:has-text("1 von 12")')
  await p.keyboard.press('Escape')
  await point(62, 70)
  await talk('Paketregal A bis M')
  await point(141, 102)
  await p.waitForSelector('[data-a=trail-0]')
  await act('close')
  await p.keyboard.press('e')
  await p.waitForSelector('[data-a=trail-0]')
  await act('trail-0')
  await act('close')
  await point(240, 58)
  await p.waitForSelector('canvas[aria-label="Studio 11"]')
  await p.waitForTimeout(2400)
  await shot('zurueck')
  await point(251, 104)
  await p.waitForSelector('dialog[open]')
  assert.match(await p.innerText('dialog'), /Reißnagel|Polster/)
  await act('close')
  await point(92, 58)
  await p.waitForSelector('dialog[open]')
  assert.match(await p.innerText('dialog'), /Reißnagel/)
  await act('close')
  await point(161, 174)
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
