import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { arrive, skipTalk, press } from './path-test.mjs'
mkdirSync('.test', { recursive: true })
const browser = process.argv.includes('--firefox')
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
const p = await browser.newPage({
  viewport: { width: 1366, height: 768 },
  reducedMotion: 'no-preference',
})
const errors = []
p.on('pageerror', (err) => errors.push(err.message))
p.setDefaultTimeout(6000)
const click = async (a) => {
  await skipTalk(p)
  await p.click('[data-a="' + a + '"]:visible')
}
const level = () => p.evaluate(() => window.rms())
const wait = (ms) => p.waitForTimeout(ms)
const slider = (key, value) =>
  p.locator('input[name="' + key + '"]').evaluate((el, n) => {
    el.value = n
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }, value)
try {
  // Measure the actual Web Audio output before the system audio device.
  await p.addInitScript(() => {
    window.samples = []
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      window.samples.push({
        duration: this.buffer.duration,
        offset: args[1],
        time: args[0],
        rate: this.playbackRate.value,
      })
      return start.apply(this, args)
    }
    const connect = AudioNode.prototype.connect
    AudioNode.prototype.connect = function (node, ...args) {
      if (node === this.context.destination) {
        const tap = this.context.createAnalyser()
        tap.fftSize = 8192
        connect.call(this, tap)
        const buf = new Float32Array(tap.fftSize)
        window.rms = () => {
          tap.getFloatTimeDomainData(buf)
          return Math.sqrt(buf.reduce((s, x) => s + x * x, 0) / buf.length)
        }
      }
      return connect.call(this, node, ...args)
    }
  })
  await p.goto(pathToFileURL('../dist/index.html').href)
  await click('menu')
  await p.waitForFunction(() => window.rms?.() > 0.0001)
  await p.screenshot({ path: '.test/mixer.png' })
  // Rain only: music and effects down in the settings.
  await slider('music', 0)
  await slider('effects', 0)
  await p.waitForFunction(() =>
    window.samples.some((s) => s.duration > 140 && s.offset === 4),
  )
  await wait(1450)
  const indoor = await level()
  assert.ok(indoor > 0.0001)
  await p.keyboard.press('Escape')
  // Walk out of the studio door; there is no fast travel.
  {
    const b = await p.locator('canvas').boundingBox()
    await p.mouse.click(
      b.x + (248 * b.width) / 480,
      b.y + (236 * b.height) / 288,
    )
    await p.waitForFunction(
      () =>
        JSON.parse(localStorage.getItem('nachtschicht-1')).world.scene === 1,
      null,
      { timeout: 15000 },
    )
  }
  await wait(1400)
  const outdoor = await level()
  assert.ok(outdoor > indoor * 1.25)
  const sky = () =>
    p.evaluate(() =>
      document
        .querySelector('canvas')
        .getContext('2d')
        .getImageData(0, 0, 1440, 160)
        .data.reduce((s, x) => s + x, 0),
    )
  const before = await sky()
  await wait(150)
  assert.notEqual(before, await sky())
  await p.screenshot({ path: '.test/rain.png' })
  await click('menu')
  await p.click('#mute')
  await wait(600)
  assert.ok((await level()) < 0.00001)
  await p.reload()
  await click('menu')
  assert.equal(await p.inputValue('[name=music]'), '0')
  assert.match(await p.getAttribute('#mute', 'aria-label'), /einschalten/)
  assert.equal(await p.getAttribute('#mute', 'aria-pressed'), 'true')
  await slider('rain', 0)
  await slider('music', 40)
  await p.click('#mute')
  await p.waitForFunction(() => window.rms?.() > 0.001)
  const music = await level()
  // Music styles live in the workbench sound window, not in the settings.
  await p.keyboard.press('Escape')
  await press(p, 'audio')
  await p.click('[data-style=beats]')
  await wait(1400)
  assert.ok((await level()) > 0.0001)
  assert.ok(
    await p.evaluate(() => window.samples.some((s) => s.duration === 0.5)),
  )
  await p.reload()
  await press(p, 'audio')
  assert.equal(
    await p.getAttribute('[data-style=beats]', 'aria-pressed'),
    'true',
  )
  await p.click('.mixer summary')
  assert.equal(
    await p
      .locator('.mixer a[href^="https://open.spotify.com/playlist/"]')
      .count(),
    2,
  )
  await p
    .locator('.mixer a')
    .first()
    .evaluate((a) => {
      a.addEventListener('click', (e) => e.preventDefault(), { once: true })
      a.click()
    })
  assert.equal(await p.inputValue('[name=music]'), '0')
  await p.click('[data-style=calm]')
  assert.equal(await p.inputValue('[name=music]'), '22')
  await slider('music', 0)
  await slider('effects', 50)
  await p.keyboard.press('Escape')
  await wait(2450)
  assert.ok((await level()) < 0.00001)
  await p.evaluate(() => (window.samples = []))
  await p.keyboard.down('d')
  await p.waitForFunction(() => window.rms() > 0.0001)
  const step = await level()
  await p.waitForFunction(() => window.samples.length >= 4)
  await p.keyboard.up('d')
  const steps = await p.evaluate(() => window.samples)
  assert.ok(new Set(steps.map((s) => s.rate)).size >= 3)
  assert.ok(new Set(steps.map((s) => s.offset)).size >= 3)
  await wait(600)
  assert.ok((await level()) < 0.00001)
  await arrive(p, 0)
  await click('next')
  await click('accept')
  await p.fill('#sql', 'select nr from buchung')
  await click('audio')
  await p.click('#default')
  await p.keyboard.press('Escape')
  assert.equal(await p.inputValue('#sql'), 'select nr from buchung')
  assert.deepEqual(errors, [])
  console.log({ indoor, outdoor, music, step })
} finally {
  await browser.close()
}
