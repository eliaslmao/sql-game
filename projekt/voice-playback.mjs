import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { skipTalk, press } from './path-test.mjs'
const browser = process.argv.includes('--firefox')
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
const p = await browser.newPage({ viewport: { width: 967, height: 909 } })
p.setDefaultTimeout(10500)
const errors = []
p.on('pageerror', (err) => errors.push(err.message))
await p.addInitScript(() => {
  const Base = window.Audio
  window.Audio = class extends Base {
    constructor(...args) {
      super(...args)
      if (String(args[0]).includes('voices/')) window.clip = this
    }
  }
})
const click = (a) =>
  p
    .locator('[data-a="' + a + '"]:visible')
    .last()
    .click()
const verify = async (prefix) => {
  await p.waitForFunction(
    (prefix) =>
      window.clip?.src.includes('/' + prefix + '-') &&
      !window.clip.paused &&
      window.clip.currentTime > 0.08,
    prefix,
  )
}
const listen = async (prefix) => {
  await p
    .locator('[data-voice^="' + prefix + '-"]:visible')
    .last()
    .click()
  await verify(prefix)
}
const silent = () => p.waitForFunction(() => window.clip.paused)
try {
  await p.goto(pathToFileURL('../dist/index.html').href)
  await p.waitForSelector('#quest button')
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    s.side['board0-0'] = true
    s.world.skills.phone = true
    s.world.skills.mem5 = true
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  })
  await p.reload()
  await press(p, 'arcade')
  await click('fun-film')
  await click('fun-scene-0')
  await listen('film')
  await click('fun-pick-0-1')
  await silent()
  await listen('antwort')
  await listen('filmende')
  await click('close')
  await silent()
  await press(p, 'hunt')
  await click('trail-0')
  await listen('fund')
  await click('stoptrail')
  await silent()
  await click('close')
  await click('next')
  await verify('auftakt')
  await skipTalk(p)
  await click('accept')
  await click('teacher')
  await listen('lerntipp')
  await click('ask-0')
  await silent()
  await listen('kern')
  await p.fill('form input', 'Was heißt WHERE?')
  await p.press('form input', 'Enter')
  await silent()
  await listen('kern')
  await click('ask-2')
  assert.equal(await p.locator('#chat .mine .speaker').count(), 0)
  assert.equal(await p.locator('#chat .speaker').count(), 4)
  assert.ok((await p.locator('#chat .material').count()) >= 2)
  await listen('kern')
  await click('close')
  await silent()
  await click('close')
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    for (let id = 1; id <= 86; id++) s.done[id] = 'Selbstständig'
    s.accepted = false
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  })
  await p.reload()
  await click('menu')
  await click('journal')
  await click('page-86')
  await listen('auftakt-86')
  await listen('ausblick-86')
  await click('close')
  await silent()
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    for (let id = 87; id <= 133; id++) s.done[id] = 'Selbstständig'
    s.world.errands = { stick: { done: true, step: 3 } }
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  })
  await p.reload()
  await click('menu')
  await click('journal')
  await click('page-133')
  await listen('ausblick-133')
  for (let id = 132; id >= 130; id--) await click('page-' + id)
  await listen('130')
  await click('journal')
  await p.locator('details:has([data-a="page-87"]) summary').click()
  await click('page-87')
  await listen('87')
  await click('close')
  await silent()
  await p.click('#bag')
  await p.locator('dialog details summary', { hasText: 'Stick' }).click()
  await listen('erinnerung-stick')
  await click('close')
  await silent()
  assert.deepEqual(errors, [])
  console.log(
    'Film, Antwort, Ausblick, Fundbüro, Handy, Kapitel 10, Festivalwoche und Idas Erinnerung OK',
  )
} finally {
  await browser.close()
}
