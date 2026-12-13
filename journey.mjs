import { openTopic, skipTalk } from './path-test.mjs'
import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import { missions } from './campaign.js'

import { board } from './breaks.js'
import assert from 'node:assert/strict'
mkdirSync('.test', { recursive: true })
const browser = process.argv.includes('--firefox')
  ? await firefox.launch()
  : await chromium.launch({
      executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    })
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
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
try {
  await page.goto(pathToFileURL('shell.html').href)
  await click('menu')
  await click('arcade')
  await click('fun-list-0')
  await click('fun-start-0')
  await snap('lights')
  for (const i of board(0, 0).solution)
    await page.click('[data-square="' + i + '"]')
  await click('fun-scene-0')
  await click('fun-pick-0-1')
  await click('close')
  assert.equal((await saved()).side.film0, 1)
  for (const m of missions) {
    console.log(m.id, m.title)
    await openTopic(page, m.id)
    await click('next')
    assert.equal(await page.innerText('#talk .who b'), 'Kapitel ' + m.chapter)
    await click('accept')
    if (m.id === 85) {
      await click('exam-start')
      await page.fill('#sql', m.steps[0].answer)
      await page.reload()
      assert.equal(await page.inputValue('#sql'), m.steps[0].answer)
      await snap('exam')
      await click('exam-confirm')
      await click('exam-submit')
      await page.waitForSelector('[data-a=exam-start]')
      assert.equal((await saved()).exam.results.filter((x) => !x).length, 1)
      await click('exam-start')
      for (const [j, t] of m.steps.entries()) {
        if (j) await click('exam-task-' + j)
        await page.fill('#sql', t.answer)
      }
      await click('exam-confirm')
      await click('exam-submit')
      await click('exam-finish')
    } else {
      for (const [j, t] of m.steps.entries()) {
        if (j) await click('continue')
        if (t.trace) {
          for (let k = 1; k < t.trace.length; k++) await click('sim-' + k)
          if (j === 6) await snap('terminals')
        }
        if (t.choices) await page.selectOption('#sql', t.answer)
        else await page.fill('#sql', t.answer)
        await click('submit')
        if (m.id === 84) await click('compare')
        await page.waitForSelector('#sql', { state: 'detached' })
      }
    }
    await skipTalk(page)
    if (m.id !== 85) assert.ok((await page.innerText('.handoff p')).length > 30)
    if (m.id === 86) await snap('end')
    await click('close')
    assert.equal(Object.keys((await saved()).done).length, m.id)
  }
  await page.reload()
  await page.waitForSelector('#quest [data-a="board"]')
  assert.equal(Object.keys((await saved()).done).length, 86)
  await page.setViewportSize({ width: 390, height: 844 })
  await snap('mobile')
  assert.deepEqual(errors, [])
  console.log('86/86 browser ok')
} catch (e) {
  console.error(errors, await page.locator('dialog').innerText())
  await snap('error')
  throw e
} finally {
  await browser.close()
}
