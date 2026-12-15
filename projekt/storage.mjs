import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { skipTalk } from './path-test.mjs'
const browser = await chromium.launch({
  args: ['--mute-audio'],
  channel: 'chrome',
})
try {
  for (const mode of ['broken', 'blocked', 'full']) {
    const page = await browser.newPage()
    await page.addInitScript((mode) => {
      if (mode === 'blocked')
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw new Error('blocked')
          },
        })
      if (mode === 'broken') localStorage.setItem('nachtschicht-1', '{')
      if (mode === 'full')
        Storage.prototype.setItem = () => {
          throw new Error('full')
        }
    }, mode)
    await page.goto(pathToFileURL('../dist/index.html').href)
    assert.ok(await page.locator('#quest button').count(), mode + ' startup')
    await page.click('[data-a=next]')
    await skipTalk(page)
    await page.click('[data-a=accept]')
    await page.waitForSelector('#sql', { timeout: 2000 })
    assert.ok(await page.locator('#storage-warning').isVisible())
    if (mode === 'broken')
      assert.equal(
        await page.evaluate(() => localStorage.getItem('nachtschicht-1')),
        '{',
      )
    console.log(mode, 'ok')
    await page.close()
  }
} finally {
  await browser.close()
}
