import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import { routes, places } from './hunt.js'
import { board } from './breaks.js'
import assert from 'node:assert/strict'
import { theme } from './errands.js'
import { arrive, skipTalk, press } from './path-test.mjs'
mkdirSync('.test', { recursive: true })
const browser = await chromium.launch({
  args: ['--mute-audio'],
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
})
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
page.setDefaultTimeout(7500)
const errors = []
page.on('pageerror', (err) => errors.push(err.message))
const click = async (a) => {
  await skipTalk(page)
  await page
    .locator('[data-a="' + a + '"]:visible')
    .first()
    .click()
}
const snap = (name) => page.screenshot({ path: '.test/' + name + '.png' })
const saved = () =>
  page.evaluate(() => JSON.parse(localStorage.getItem('nachtschicht-1')))
const setState = async (s) => {
  await page.evaluate(
    (s) => localStorage.setItem('nachtschicht-1', JSON.stringify(s)),
    s,
  )
  await page.reload()
}
async function map(x, y) {
  const b = await page.locator('canvas').boundingBox()
  await page.mouse.click(b.x + (x * b.width) / 480, b.y + (y * b.height) / 288)
}
try {
  await page.goto(pathToFileURL('../dist/index.html').href)
  await click('next')
  await click('accept')
  assert.ok(await page.locator('[data-a=help]').isDisabled())
  await click('close')
  const opened = await saved()
  Object.assign(opened.world.skills, {
    think: true,
    schema: true,
    example: true,
    solution: true,
  })
  opened.world.coins = 200
  await setState(opened)
  await click('next')
  await page.fill('#sql', 'select nr from buchung')
  await click('submit')
  await page.waitForSelector('.error')
  for (let i = 0; i < 3; i++) await click('help')
  await click('answer')
  assert.equal((await saved()).world.coins, 200 - 10 - 20 - 40 - 80)
  await page.waitForSelector('#hints pre:nth-of-type(1)')
  await click('ref')
  await click('close')
  assert.equal(await page.inputValue('#sql'), 'select nr from buchung')
  await click('close')
  const state = await saved()
  for (let n = 1; n < 85; n++) state.done[n] = 'Selbstständig'
  delete state.world.totalXP
  delete state.world.skills // migrate the simulated pre-skilltree save
  state.world.energy = 90
  await setState(state)
  // Clues are reached on foot now, so give the walk some time.
  page.setDefaultTimeout(20000)
  for (const [i, r] of routes.entries()) {
    await press(page, 'hunt')
    await click('trail-' + i)
    await click('close')
    for (const p of [
      places[r[2]],
      places[r[4]],
      [
        [263, 110],
        [84, 104],
        [408, 136],
        [361, 215],
      ][r[6]],
    ]) {
      await map(p[0], p[1])
      await click('close')
    }
    assert.equal((await saved()).side['star' + i], true)
  }
  console.log('10 routes OK')
  page.setDefaultTimeout(7500)
  for (let k = 0; k < 6; k++) {
    await press(page, 'arcade')
    if (!k) {
      // The cabinet lists all six games with their level count.
      assert.equal(await page.locator('.cabinet .cart').count(), 6)
      assert.match(await page.innerText('.cart >> nth=0'), /LEVEL \d+ \/ 20/)
      await snap('arcade')
    }
    await click('fun-list-' + k)
    await click('fun-start-0')
    await snap('puzzle' + k)
    const b = board(k, 0)
    if (k === 4) await page.waitForTimeout(2050)
    for (const i of b.solution) {
      if (k === 2) await click('fun-move-' + i)
      else await page.click('[data-square="' + i + '"]')
      const sig = b.play(i)
      if (k === 4 && sig === 'next' && !b.solved())
        await page.waitForTimeout(b.tone().length * 540 + 400)
      if (b.solved()) break
    }
    await page.waitForSelector('.crt .win')
    if (!k) await snap('arcade-win')
    await click('close')
    assert.equal((await saved()).side['board' + k + '-0'], true)
  }
  console.log('6 arcade games OK')
  await arrive(page, theme(85).site)
  await click('next')
  await click('exam-start')
  const running = await saved()
  assert.ok(running.exam.until > Date.now() + 2690000)
  await click('audio')
  await page.waitForSelector('dialog.mixer[open]')
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('.bar [data-a="close"]').count(), 0)
  assert.equal((await saved()).exam.until, running.exam.until)
  running.exam.until = Date.now() + 1500
  await setState(running)
  await page.keyboard.press('Escape')
  await page.waitForSelector('[data-a="exam-start"]')
  assert.equal((await saved()).exam.results.filter(Boolean).length, 8)
  console.log('timer OK')
  await click('close')
  await page.setViewportSize({ width: 390, height: 844 })
  await snap('phone')
  await click('menu')
  await click('book')
  await page.click('[data-a="goal-85"]')
  await snap('reference')
  assert.deepEqual(errors, [])
} catch (err) {
  console.error(errors, await page.locator('dialog').innerText())
  await snap('extras-error')
  throw err
} finally {
  await browser.close()
}
