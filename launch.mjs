import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { skipTalk } from './path-test.mjs'
const browser = process.argv.includes('--firefox')
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
try {
  for (const path of process.argv.slice(2).filter((s) => !s.startsWith('--'))) {
    const page = await browser.newPage({
      viewport: { width: 1910, height: 928 },
    })
    page.setDefaultTimeout(5000)
    await page.goto(pathToFileURL(path).href)
    await page.waitForLoadState('load')
    await page
      .waitForFunction(
        () => document.querySelector('#quest button') !== null,
        null,
        { timeout: 2500 },
      )
      .catch(() => {})
    // The first frame can land a moment after the mission button appears.
    await page
      .waitForFunction(
        () =>
          document
            .querySelector('canvas')
            ?.getContext('2d')
            .getImageData(210, 160, 1, 1).data[3] > 0,
        null,
        { timeout: 2500 },
      )
      .catch(() => {})
    const office = await page.evaluate(() => ({
      bg: getComputedStyle(document.body).backgroundColor,
      ticket: document.querySelector('#quest')?.innerText,
      drawn: document
        .querySelector('canvas')
        ?.getContext('2d')
        .getImageData(210, 160, 1, 1).data[3],
    }))
    console.log(path, office)
    assert.ok(office.drawn && office.ticket && office.bg !== 'rgba(0, 0, 0, 0)')
    await page.click('[data-a=next]')
    await skipTalk(page)
    await page.click('[data-a=accept]')
    await page.fill(
      '#sql',
      'select gast, termin, raum from buchung where nr=417',
    )
    await page.click('[data-a=submit]')
    await page.waitForSelector('[data-a=continue]')
    await page.close()
  }
} finally {
  await browser.close()
}
