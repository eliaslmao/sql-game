import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import { skipTalk } from './path-test.mjs'
import assert from 'node:assert/strict'
mkdirSync('.test', { recursive: true })
const browser = process.argv.includes('--firefox')
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
const p = await browser.newPage({
  viewport: { width: 1366, height: 768 },
  reducedMotion: 'reduce',
})
p.setDefaultTimeout(13000)
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
const shot = (name) => p.screenshot({ path: '.test/' + name + '.png' })
const act = (a) =>
  p
    .locator('[data-a="' + a + '"]:visible')
    .last()
    .click()
const point = async (x, y) => {
  const b = await p.locator('canvas').boundingBox()
  await p.mouse.click(b.x + (x * b.width) / 480, b.y + (y * b.height) / 288)
}
const patch = async (scene, count) => {
  await p.evaluate(
    ([scene, count]) => {
      const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
      s.world.scene = scene
      s.world.energy = 10
      s.world.skills.stride = true
      s.accepted = false
      for (let n = 1; n <= count; n++) s.done[n] = 'Selbstständig'
      localStorage.setItem('nachtschicht-1', JSON.stringify(s))
    },
    [scene, count],
  )
  await p.reload()
  await p.waitForTimeout(300)
}
try {
  await p.goto(pathToFileURL('../Nachtschicht starten.html').href)
  // Wait until the office is drawn; a blank canvas is no reference.
  await p.waitForFunction(
    () =>
      document
        .querySelector('canvas')
        ?.getContext('2d')
        .getImageData(212 * 3, 165 * 3, 1, 1).data[3] > 0,
  )
  await p.waitForTimeout(400)
  const pos = () =>
    p.evaluate(() =>
      [
        ...document
          .querySelector('canvas')
          .getContext('2d')
          .getImageData(204 * 3, 153 * 3, 48, 63).data,
      ].join(','),
    )
  const before = await pos()
  await point(307, 175)
  await p.keyboard.press('e')
  await p.waitForTimeout(600)
  assert.equal(await pos(), before)
  assert.equal(await p.locator('dialog[open],#talk:not([hidden])').count(), 0)
  await p.hover('#energy')
  await p.waitForSelector('#energyInfo')
  await shot('power')
  await act('wallet')
  const center = async () =>
    p.evaluate(() => {
      const a = document
          .querySelector('[data-node=start]')
          .getBoundingClientRect(),
        b = document.querySelector('.skywrap').getBoundingClientRect()
      return [
        a.x + a.width / 2 - b.x - b.width / 2,
        a.y + a.height / 2 - b.y - b.height / 2,
      ].map((v) => Math.round(v) || 0)
    })
  assert.deepEqual(await center(), [0, 0])
  const pane = await p.locator('.skywrap').boundingBox()
  await p.mouse.move(pane.x + 42, pane.y + 60)
  await p.mouse.down()
  await p.mouse.move(pane.x + 153, pane.y + 139, { steps: 10 })
  await p.mouse.up()
  assert.ok((await center())[0] > 90)
  await p.mouse.wheel(0, -195)
  await p.waitForTimeout(350)
  assert.notEqual(await p.innerText('[data-zoom=fit]'), '78%')
  await p.click('[data-zoom=fit]')
  await shot('allskills')
  await p.click('[data-zoom=home]')
  assert.deepEqual(await center(), [0, 0])
  await p.click('[data-node=time1]')
  await p.click('[data-look=time2]')
  assert.match(await p.innerText('.skillinfo'), /Zeitpolster II/)
  await act('close')
  await point(304, 100)
  await p.waitForSelector('#talk:not([hidden])')
  for (let j = 0; j < 3; j++) {
    if (j) {
      await p.keyboard.press('e')
      await p.waitForSelector('#talk:not([hidden])')
    }
    if (j === 2) assert.equal(await p.innerText('#talk .who b'), 'Sir Blatt')
    await p.keyboard.press('Escape')
  }
  await act('next')
  await skipTalk(p)
  await act('accept')
  await p.fill('#sql', 'select nr from buchung')
  await p.click('.dataset summary')
  assert.equal(await p.locator('.dataset summary code:visible').count(), 7)
  await shot('columns')
  await act('ref')
  await shot('lexikon')
  assert.equal(await p.locator('.wiki h1').innerText(), 'Gäste filtern')
  await act('book')
  await p.fill('#lookup', 'INNER JOIN')
  await act('goal-21')
  assert.match(await p.innerText('.wiki'), /INNER JOIN/)
  await act('close')
  assert.equal(await p.inputValue('#sql'), 'select nr from buchung')
  await act('close')
  await patch(0, 1)
  await shot('assistance')
  await point(161, 174)
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.click('[data-choice="0"]')
  assert.match(await p.inputValue('#sql'), /= NULL/)
  await act('close')
  await patch(2, 4)
  await point(420, 172)
  // One E or click lies down, any key gets up.
  await p.waitForSelector('#rest time')
  await p.waitForTimeout(1000)
  await shot('asleep')
  await p.reload()
  await p.waitForSelector('#rest time')
  await act('wake')
  assert.ok(!(await p.isVisible('#rest time')))
  await point(432, 172)
  await p.waitForSelector('#rest time')
  await p.keyboard.press('e')
  await p.waitForSelector('#rest', { state: 'hidden' })
  await p.keyboard.press('e')
  await p.waitForSelector('#rest time')
  await p.keyboard.press('w')
  await p.waitForSelector('#rest', { state: 'hidden' })
  // Esc with nothing open pauses: no energy is lost in the settings.
  await p.keyboard.press('Escape')
  await p.waitForSelector('#sound-settings')
  const energy = () =>
    p.evaluate(() =>
      document.querySelector('#energy').style.getPropertyValue('--fill'),
    )
  await p.waitForTimeout(1100)
  const level = await energy()
  await p.waitForTimeout(2500)
  assert.equal(await energy(), level)
  await p.keyboard.press('Escape')
  assert.equal(await p.locator('dialog[open]').count(), 0)
  for (const [scene, n, x, y] of [
    [2, 4, 277, 137],
    [4, 16, 305, 188],
    [3, 21, 290, 185],
  ]) {
    await patch(scene, n)
    await shot('colleague' + scene)
    await point(x, y)
    await p.waitForSelector('#talk:not([hidden])')
    await skipTalk(p)
    await p.click('[data-choice="0"]')
    assert.match(await p.innerText('dialog .bar'), /Kollegen helfen/)
    assert.ok((await p.inputValue('#sql')).length > 10)
    await act('close')
    await act('local')
    assert.match(await p.innerText('dialog'), /Fundbüro/)
    assert.equal(await p.locator('dialog .errand').count(), 0)
    await act('close')
    await act('map')
    await act('place-' + (scene === 4 ? 1 : scene))
    const ids = await p
      .locator('.cards button')
      .evaluateAll((cards) => cards.map((b) => Number(b.dataset.a.slice(6))))
    assert.ok(ids.includes(n))
    assert.deepEqual(
      ids,
      [...ids].sort((a, b) => a - b),
    )
    await act('close')
  }
  await p.setViewportSize({ width: 390, height: 844 })
  await act('wallet')
  await shot('touchskills')
  await p.click('[data-zoom=in]')
  await p.click('[data-zoom=fit]')
  assert.deepEqual(errors, [])
  console.log('Interaction, camera, plants, handbook, assistance and sleep OK')
} catch (e) {
  console.log(errors)
  await shot('change-error')
  throw e
} finally {
  await browser.close()
}
