import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { sideTasks, theme } from './errands.js'
import { need } from './levels.js'
import { arrive, skipTalk, acceptSide } from './path-test.mjs'
const base = need(21) - 30
mkdirSync('.test', { recursive: true })
const browser = process.argv.includes('--firefox')
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
const p = await browser.newPage({ viewport: { width: 1366, height: 768 } })
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
p.setDefaultTimeout(7500)
const click = async (a) => {
  await skipTalk(p)
  await p
    .locator(':is(dialog[open], #talk:not([hidden])) [data-a="' + a + '"]')
    .first()
    .click()
}
const saved = () =>
  p.evaluate(() => JSON.parse(localStorage.getItem('nachtschicht-1')))
const snap = (name) => p.screenshot({ path: '.test/' + name + '.png' })
try {
  await p.goto(pathToFileURL('../Nachtschicht starten.html').href)
  await p.click('#quest [data-a=next]')
  await click('accept')
  await p.evaluate((base) => {
    const save = JSON.parse(localStorage.getItem('nachtschicht-1'))
    save.accepted = false
    for (let id = 1; id <= 21; id++) save.done[id] = 'Selbstständig'
    Object.assign(save.world, {
      scene: 3,
      totalXP: base,
      practiced: false,
      cash: 0,
      coins: 0,
      energy: 90,
    })
    localStorage.setItem('nachtschicht-1', JSON.stringify(save))
  }, base)
  await p.reload()
  await p.click('#quest [data-a=board]')
  await snap('topics')
  const local = Array.from({ length: 21 }, (_, i) => i + 1).filter(
    (id) => theme(id).site === 3,
  )
  assert.equal(await p.locator('.errand').count(), local.length)
  assert.equal(await p.locator('dialog [data-a^=place-]').count(), 0)
  await click('close')
  await p.click('#mini')
  await click('place-0')
  await p.fill('.findtopic', 'LIKE')
  assert.ok(await p.isVisible('[data-a=topic-2]'))
  await p.fill('.findtopic', '')
  assert.equal(await p.locator('[data-a=topic-3]').count(), 0)
  await click('topic-1')
  // No fast travel: away from Studio 11 the mission cannot start.
  assert.ok(await p.locator('dialog [data-a="side-1-1"]').isDisabled())
  await arrive(p, 0)
  await p.click('#mini')
  await click('place-0')
  await click('topic-1')
  await click('side-1-1')
  await acceptSide(p)
  await p.fill('#sql', 'SELECT nr FROM buchung')
  await click('submit')
  await p.waitForSelector('.error')
  assert.equal((await saved()).world.totalXP, base)
  await p.reload()
  await p.click('#mini')
  await click('place-0')
  await click('topic-1')
  await click('side-1-1')
  await acceptSide(p)
  assert.equal(await p.inputValue('#sql'), 'SELECT nr FROM buchung')
  for (let i = 1; i <= 2; i++) {
    if (i === 2) {
      await p.click('#quest [data-a=board]')
      await click('topic-1')
      // What is done cannot be started a second time here.
      assert.equal(await p.locator('dialog [data-a="side-1-1"]').count(), 0)
      await click('side-1-0')
      await acceptSide(p)
    }
    await p.fill('#sql', sideTasks(1)[2 - i].answer)
    await click('submit')
    await p.waitForSelector('#sql', { state: 'detached' })
    const save = await saved()
    assert.equal(save.world.totalXP, base + i * 22)
    assert.equal(save.world.coins, i * 40)
    assert.equal(save.world.runs.side1_1, 1)
    assert.equal(save.world.runs.side1_0, i === 2 ? 1 : undefined)
    assert.equal(Object.keys(save.done).length, 21)
    assert.equal(await p.locator('dialog[open]').count(), 0)
    assert.equal(await p.locator('#quest [data-a=next]').count(), i - 1)
  }
  await p.click('#quest [data-a=next]')
  assert.equal((await saved()).world.scene, 0)
  assert.match(await p.innerText('dialog'), /Kinoplatz|Markt/)
  await click('close')
  await arrive(p, theme(22).site)
  await p.click('#quest [data-a=next]')
  await click('accept')
  await p.fill('#sql', 'SELECT a')
  await click('close')
  await p.click('#mini')
  await snap('places')
  await click('close')
  await arrive(p, 0)
  await p.click('#mini')
  await click('place-0')
  await click('topic-1')
  await click('side-1-2')
  await acceptSide(p)
  await p.fill('#sql', 'select nr')
  await click('close')
  await arrive(p, theme(22).site)
  await p.click('#quest [data-a=next]')
  assert.equal(await p.inputValue('#sql'), 'SELECT a')
  assert.deepEqual(errors, [])
  console.log(
    'Level 21 → 22 über zwei Nebenmissionen von Level 1, Anwesenheit, Entwürfe und Suche OK',
  )
} finally {
  await browser.close()
}
