import { openTopic, arrive, skipTalk, solved } from './path-test.mjs'
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import { missions } from './campaign.js'

import assert from 'node:assert/strict'
mkdirSync('.test', { recursive: true })
const browser = await chromium.launch({
  args: ['--mute-audio'],
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
})
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  page.setDefaultTimeout(4500)
  page.on('pageerror', console.error)
  const click = async (a) => {
    await skipTalk(page)
    await page.click('[data-a="' + a + '"]:visible')
  }
  const snap = (name) => page.screenshot({ path: '.test/' + name + '.png' })
  await page.goto(pathToFileURL('../dist/index.html').href)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(140)
  await snap('office')
  await click('next')
  await click('accept')
  await snap('desk')
  await page.fill('#sql', 'select falsch from buchung')
  await click('run')
  await page.waitForSelector('.error')
  // Hints are locked until the skilltree opens them.
  assert.ok(await page.locator('[data-a=help]').isDisabled())
  assert.match(await page.innerText('#timer'), /\d:\d\d/)
  await page.reload()
  await click('next')
  assert.equal(await page.inputValue('#sql'), 'select falsch from buchung')
  await page.fill('#sql', 'select * from buchung')
  await click('submit')
  await page.waitForSelector('.error')
  const xp = async () =>
    (
      await page.evaluate(() =>
        JSON.parse(localStorage.getItem('nachtschicht-1')),
      )
    ).world.totalXP
  let before = 0
  for (let i of [1, 2, 3, 1]) {
    const m = missions[i - 1]
    if (i === 1 && !(await page.locator('#sql').count())) {
      before = await xp()
      await arrive(page, 0)
      await click('menu')
      await click('journal')
      await page.locator('summary').last().click()
      await click('replay-1')
    } else if (i !== 1) {
      await openTopic(page, i)
      await click('next')
      await click('accept')
    }
    for (let j = 0; j < m.steps.length; j++) {
      await page.fill('#sql', m.steps[j].answer)
      await click('submit')
      await solved(page, m, j)
    }
    await skipTalk(page)
    assert.equal(await page.locator('dialog[open]').count(), 0)
  }
  assert.equal(await xp(), before)
  assert.ok(before >= 300)
  assert.match(await page.innerText('#level'), new RegExp(before + ' XP'))
  console.log('Browser ok')
} finally {
  await browser.close()
}
