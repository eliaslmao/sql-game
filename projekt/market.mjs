import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { acceptSide, arrive, skipTalk } from './path-test.mjs'
import { need } from './levels.js'
import { missions } from './campaign.js'
import { drill } from './loop.js'
import { sideTasks } from './errands.js'
mkdirSync('.test', { recursive: true })
const ff = process.argv.includes('--firefox')
const browser = ff
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
const p = await browser.newPage({
  viewport: { width: 967, height: 909 },
  reducedMotion: 'reduce',
})
p.setDefaultTimeout(15500)
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
const point = async (x, y) => {
  const b = await p.locator('canvas').boundingBox()
  await p.mouse.click(b.x + (x * b.width) / 480, b.y + (y * b.height) / 288)
}
const act = (a) =>
  p
    .locator('[data-a="' + a + '"]:visible')
    .last()
    .click()
const shot = async (name, sel = 'main') =>
  p
    .locator(sel)
    .screenshot({ path: '.test/' + name + (ff ? '-ff' : '') + '.png' })
const talk = async () => {
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  assert.equal(await p.locator('#sql').count(), 0)
}
const scene = (name) => p.waitForSelector('canvas[aria-label="' + name + '"]')
const setCase = async (n, scene, ready) => {
  await p.evaluate(
    ([n, scene, totalXP, ready]) => {
      const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
      for (let i = 1; i <= n; i++) s.done[i] = 'Selbstständig'
      Object.assign(s.world, {
        scene,
        arrival: 'center',
        practiced: ready,
        totalXP,
        energy: 90,
      })
      s.accepted = false
      localStorage.setItem('nachtschicht-1', JSON.stringify(s))
    },
    [n, scene, need(n), ready],
  )
  await p.reload()
  await p.waitForSelector('#quest button')
}
try {
  await p.goto(pathToFileURL('../dist/index.html').href)
  await act('local')
  await shot('legende', 'dialog')
  assert.equal(await p.locator('.questkey section').count(), 5)
  await act('close')
  await act('next')
  await p.waitForSelector('#talk:not([hidden])')
  await p.click('#talk .talkbox', { position: { x: 42, y: 40 } })
  await shot('prolog')
  await p.keyboard.press('Escape')
  await setCase(11, 1, true)
  await scene('Kinoplatz')
  await shot('ziel-markt')
  await act('map')
  assert.equal(await p.locator('.townmap .mainmark').count(), 1)
  assert.match(await p.innerText('.townmap .mainmark >> ..'), /Markt/)
  await act('close')
  await point(88, 246)
  await scene('Markt')
  await shot('markthalle')
  assert.equal(await p.isVisible('dialog'), false)
  await point(238, 108)
  await p.waitForSelector('#talk:not([hidden])')
  assert.match(await p.innerText('#talk .who b'), /Kapitel/)
  await skipTalk(p)
  await act('accept')
  await p.fill('#sql', missions[11].steps[0].answer)
  await act('close')
  await point(394, 110)
  await talk()
  await shot('markt-anfrage')
  await p.click('#talk [data-a=close]')
  await p.keyboard.press('e')
  await talk()
  await acceptSide(p)
  await p.fill('#sql', drill(0).answer)
  await act('submit')
  await p.waitForSelector('#sql', { state: 'detached' })
  await point(248, 242)
  await scene('Kinoplatz')
  await shot('markt-ausgang')
  await p.keyboard.press('e')
  await scene('Markt')
  await act('next')
  assert.equal(await p.inputValue('#sql'), missions[11].steps[0].answer)
  await act('close')
  await setCase(12, 4, false)
  await scene('Markt')
  await point(238, 110)
  await talk()
  await p.click('#talk [data-choice="1"]')
  assert.equal(
    await p.locator('dialog [data-a^=place-], dialog [data-a=next]').count(),
    0,
  )
  await act('topic-12')
  await act('side-12-0')
  await acceptSide(p)
  await p.fill('#sql', 'select 1')
  await act('close')
  await point(238, 110)
  await talk()
  assert.match(await p.innerText('#talk .choices'), /Fortsetzen/)
  await acceptSide(p)
  assert.equal(await p.inputValue('#sql'), 'select 1')
  await p.fill('#sql', sideTasks(12)[0].answer)
  await act('submit')
  await p.waitForSelector('#sql', { state: 'detached' })
  assert.match(await p.locator('#gain').textContent(), /XP.*Münzen/)
  assert.equal(await p.locator('dialog[open]').count(), 0)
  await act('menu')
  await act('journal')
  await act('page-1')
  await shot('schichtbuch', 'dialog')
  assert.match(await p.innerText('.storypage'), /Mira/)
  await act('page-2')
  assert.match(await p.innerText('.storypage h1'), /Ein Buchstabe/)
  await act('close')
  await arrive(p, 2)
  await scene('Zuhause')
  await point(78, 112)
  await talk()
  assert.equal(await p.locator('dialog[open]').count(), 0)
  assert.deepEqual(errors, [])
  console.log(
    'Story, Legende, Markthalle, Ausstieg, Tastatur, Gespräche, Training, Entwürfe und Schichtbuch OK',
  )
} catch (err) {
  console.error(errors)
  await shot('market-error', 'body')
  throw err
} finally {
  await browser.close()
}
