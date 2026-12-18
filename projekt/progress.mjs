import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { missions } from './campaign.js'
import { sideTasks } from './errands.js'
import { contract } from './loop.js'
import { need } from './levels.js'
import { theme } from './errands.js'
import { arrive, skipTalk, acceptSide, solved } from './path-test.mjs'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
mkdirSync('.test', { recursive: true })
const browser = process.argv.includes('--firefox')
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
const p = await browser.newPage({ viewport: { width: 1366, height: 768 } })
p.setDefaultTimeout(5000)
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
const click = async (a) => {
  await skipTalk(p)
  await p
    .locator('[data-a="' + a + '"]:visible')
    .last()
    .click()
}
const snap = async (n) => {
  await p.waitForTimeout(180)
  await p.screenshot({ path: '.test/' + n + '.png' })
}
const read = () =>
  p.evaluate(() => JSON.parse(localStorage.getItem('nachtschicht-1')).world)
const patch = (fn) =>
  p.evaluate((fn) => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    new Function('s', fn)(s)
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  }, fn)
// Jump the save to a later level: cases 1..n solved, enough XP for n + 1.
const skipTo = (n) =>
  patch(
    'for (let i = 1; i <= ' +
      n +
      '; i++) s.done[i] = "Selbstständig";' +
      's.world.totalXP = ' +
      need(n) +
      '; s.world.practiced = true;' +
      's.accepted = false; s.world.energy = 90',
  )
const speak = async () => {
  await p.locator('.speaker').first().click()
  await p.waitForFunction(() => window.played?.currentTime > 0.15)
  assert.ok(await p.locator('.speaker.playing').count())
  await p.locator('.speaker').first().click()
  assert.ok(await p.evaluate(() => window.played.paused))
}
try {
  await p.addInitScript(() => {
    const Base = window.Audio
    window.Audio = class extends Base {
      constructor(...a) {
        super(...a)
        window.played = this
      }
    }
  })
  await p.goto(pathToFileURL('../dist/index.html').href)
  await snap('hud')
  assert.equal(await p.locator('#crew button').count(), 4)
  assert.equal(
    await p
      .locator('#crew button')
      .allTextContents()
      .then((x) => x.filter((s) => s === '?').length),
    3,
  )
  await click('map')
  await snap('newmap')
  assert.equal(await p.locator('dialog [data-a^="go-"]').count(), 0)
  await click('close')
  await arrive(p, 1, true)
  await snap('town')
  const x = () =>
    p.evaluate(() =>
      getComputedStyle(document.body).getPropertyValue('--pin-x'),
    )
  const before = await x()
  await p.keyboard.down('d')
  await p.waitForTimeout(760)
  await p.keyboard.up('d')
  assert.notEqual(before, await x())
  await p.reload()
  await p.waitForSelector('canvas[aria-label="Kinoplatz"]')
  const point = async (x, y) => {
    const b = await p.locator('canvas').boundingBox()
    await p.mouse.click(b.x + (x * b.width) / 480, b.y + (y * b.height) / 288)
  }
  await point(88, 246)
  await p.waitForSelector('canvas[aria-label=Markt]', { timeout: 12000 })
  await snap('market')
  await point(87, 120)
  await p.waitForSelector('#talk:not([hidden])')
  await acceptSide(p)
  await p.waitForSelector('#sql')
  await click('close')
  await arrive(p, 0)
  await click('next')
  await p.waitForFunction(
    () =>
      window.played?.src.includes('/auftakt-1-') &&
      window.played.currentTime > 0.1,
  )
  while ((await p.innerText('#talk .who b')).startsWith('Kapitel'))
    await p.click('#talk .talkbox', { position: { x: 40, y: 40 } })
  // The dialogue box speaks and types in step with the recording.
  await p.waitForFunction(
    () =>
      window.played?.src.endsWith('1-line.mp3') &&
      window.played.currentTime > 0.15,
  )
  await snap('speech')
  const typed = await p.evaluate(
    () => document.querySelector('#talk .shown').textContent.length,
  )
  assert.ok(typed > 0 && typed < missions[0].line.length)
  await click('accept')
  await speak()
  for (const [j, t] of missions[0].steps.entries()) {
    await p.fill('#sql', t.answer)
    await click('submit')
    await solved(p, missions[0], j)
  }
  await p.waitForFunction(() => window.played?.src.endsWith('1-aftermath.mp3'))
  assert.ok(await p.locator('#talk .talkbox').isVisible())
  let w = await read()
  assert.equal(w.cash, 1)
  assert.equal(w.coins, 3 * (50 + 10))
  assert.equal(
    await p.locator('#gain').textContent(),
    '+100 XP, +60 Münzen, +1 WP',
  )
  await snap('reward')
  // The story goes on in the dialogue box, without a window in between.
  while ((await p.innerText('#talk .who b')) !== 'Erzählung')
    await p.click('#talk .talkbox', { position: { x: 40, y: 40 } })
  await p.waitForFunction(
    () =>
      window.played?.src.includes('/ausblick-1-') &&
      window.played.currentTime > 0.1,
  )
  await skipTalk(p)
  assert.equal(await p.locator('dialog[open]').count(), 0)
  await click('board')
  await click('topic-1')
  await snap('tasks')
  for (let i = 0; i < 2; i++) {
    if (i) {
      // The next case is open now, so the topics are on the map.
      await click('map')
      await click('place-0')
      await click('topic-1')
    }
    await click('side-1-' + i)
    await p.waitForFunction(
      () =>
        window.played?.src.includes('/bitte-1-') &&
        window.played.currentTime > 0.1,
    )
    await acceptSide(p)
    await p.click('h1 .speaker')
    await p.waitForFunction(
      () =>
        window.played?.src.includes('/sql-1-') &&
        window.played.currentTime > 0.1,
    )
    await p.click('h1 .speaker')
    assert.ok(await p.evaluate(() => window.played.paused))
    await p.fill('#sql', sideTasks(1)[i].answer)
    await click('submit')
    await p.waitForSelector('#sql', { state: 'detached' })
  }
  w = await read()
  assert.ok(w.cash >= 1)
  assert.equal(w.coins, 180 + 2 * (30 + 10))
  await click('wallet')
  await p.hover('[data-node=time1]')
  assert.match(await p.innerText('.skillinfo'), /Zeitpolster/)
  await snap('tree')
  await p.click('[data-node=time1]')
  const spot = await p.locator('[data-node=time1]').boundingBox()
  await click('skill-time1')
  assert.equal((await read()).coins, w.coins - 50)
  // Buying keeps the view where it was.
  const after = await p.locator('[data-node=time1].lit').boundingBox()
  assert.ok(Math.abs(spot.x - after.x) < 3 && Math.abs(spot.y - after.y) < 3)
  await p.click('[data-zoom=fit]')
  await p.hover('[data-node=kon1]')
  assert.match(await p.innerText('.skillinfo'), /Freigeschaltet ab Level 4/)
  await click('close')
  await arrive(p, 1)
  for (let n = 0; n < 3; n++) {
    await click('map')
    await click('place-1')
    await click('job')
    await acceptSide(p)
    await p.fill('#sql', contract(1, n, 0).answer)
    await click('submit')
    await p.waitForSelector('#sql', { state: 'detached' })
    await skipTalk(p)
  }
  // Juna needs level 13.
  await skipTo(12)
  await patch('s.world.cash = 100; s.world.coins = 3000')
  await p.reload()
  await click('locked-1')
  // The cover is gone at level 13, the next colleague stays locked.
  assert.equal(await p.locator('.skillcard.sealed').count(), 2)
  await click('skill-juna')
  await click('hero-1')
  assert.equal((await read()).hero, 1)
  await p.reload()
  await click('pick-0')
  await click('pick-1')
  await click('map')
  await click('place-1')
  await click('job')
  await acceptSide(p)
  assert.match(await p.locator('dialog').innerText(), /Bon/)
  await click('close')
  for (let n = 3; n < 6; n++) {
    await click('map')
    await click('place-1')
    await click('job')
    await acceptSide(p)
    await p.fill('#sql', contract(1, n, 1).answer)
    await click('submit')
    await p.waitForSelector('#sql', { state: 'detached' })
    await skipTalk(p)
  }
  await skipTo(20)
  await p.reload()
  await click('wallet')
  await click('team')
  await click('skill-nika')
  await click('hero-2')
  assert.equal((await read()).hero, 2)
  await patch('s.world.cash = 1000; s.world.coins = 9000')
  await p.reload()
  for (const k of ['tab1', 'tab2', 'shoes']) {
    await click('wallet')
    await p.click('[data-zoom=fit]')
    await p.click('[data-node=' + k + ']')
    await click('skill-' + k)
    await click('close')
  }
  await arrive(p, theme(21).site)
  await click('next')
  await click('accept')
  const table = missions[20].steps[0].tables[0]
  await p.fill('#sql', 'SELECT * FROM ' + table.slice(0, 3))
  await p.press('#sql', 'End')
  await p.press('#sql', 'Tab')
  assert.equal(await p.inputValue('#sql'), 'SELECT * FROM ' + table)
  await p.reload()
  await click('next')
  assert.equal(await p.inputValue('#sql'), 'SELECT * FROM ' + table)
  await click('close')
  await p.setViewportSize({ width: 390, height: 844 })
  await snap('smallhud')
  await click('wallet')
  await snap('smalltree')
  await click('close')
  await click('map')
  await snap('smallmap')
  assert.deepEqual(errors, [])
  console.log('HUD, map, camera, voice, rewards, skills, roles and Tab OK')
} catch (err) {
  await snap('progress-error')
  console.log(
    errors,
    (await p.locator('dialog').first().innerText()).slice(0, 320),
  )
  throw err
} finally {
  await browser.close()
}
