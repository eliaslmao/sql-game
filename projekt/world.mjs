import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { contract } from './loop.js'
import { arrive, skipTalk, acceptSide } from './path-test.mjs'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
mkdirSync('.test', { recursive: true })
const browser = process.argv.includes('--firefox')
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
const p = await browser.newPage({ viewport: { width: 1366, height: 768 } })
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
p.setDefaultTimeout(5000)
const click = async (a) => {
  await skipTalk(p)
  await p
    .locator('[data-a="' + a + '"]:visible')
    .first()
    .click()
}
const snap = (n) => p.screenshot({ path: '.test/' + n + '.png' })
const read = () =>
  p.evaluate(() => JSON.parse(localStorage.getItem('nachtschicht-1')))
const patch = (fn, arg) =>
  p.evaluate(
    ([fn, arg]) => {
      const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
      new Function('s', 'arg', fn)(s, arg)
      localStorage.setItem('nachtschicht-1', JSON.stringify(s))
    },
    [fn, arg],
  )
// A click walks there; wait until the dialog or the next scene appears.
async function point(x, y) {
  await p.waitForTimeout(140)
  const b = await p.locator('canvas').boundingBox()
  await p.mouse.click(b.x + (x * b.width) / 480, b.y + (y * b.height) / 288)
}
try {
  await p.goto(pathToFileURL('../Nachtschicht starten.html').href)
  await click('menu')
  await click('full')
  await p.waitForFunction(() => !!document.fullscreenElement)
  await click('menu')
  await click('full')
  await p.waitForFunction(() => !document.fullscreenElement)
  await click('wallet')
  await click('team')
  assert.ok(await p.isDisabled('[data-a=skill-juna]'))
  await click('close')
  // Phone and the energy bar
  assert.match(await p.getAttribute('#energy', 'aria-label'), /Ausgeruht/)
  await click('next')
  await click('accept')
  assert.ok(await p.isDisabled('dialog button:has-text("Handy")'))
  await p.fill('#sql', 'select nr from buchung where platz = null')
  await click('close')
  await patch('Object.assign(s.world.skills, { phone: true, mem3: true })')
  await p.reload()
  await click('next')
  await click('teacher')
  await click('ask-3')
  assert.match(await p.innerText('#chat'), /IS NULL/)
  await p.fill('form input', 'Was heißt WHERE?')
  await p.press('form input', 'Enter')
  assert.match(await p.innerText('#chat'), /Sieb/)
  assert.match(await p.innerText('#quota'), /1 von 3/)
  await click('ask-0')
  assert.ok(await p.isDisabled('[data-a=ask-1]'))
  await click('close')
  assert.match(await p.inputValue('#sql'), /platz/)
  await click('close')
  // Walk out of the door: no teleport, the hero moves step by step.
  await point(248, 236)
  await p.waitForFunction(
    () => JSON.parse(localStorage.getItem('nachtschicht-1')).world.scene === 1,
    null,
    { timeout: 15000 },
  )
  await snap('street')
  await click('map')
  assert.equal(await p.locator('dialog [data-a^="go-"]').count(), 0)
  await click('close')
  // Home: bed, wardrobe and the homework desk
  await arrive(p, 2)
  await snap('home')
  await point(420, 172)
  await p.waitForSelector('#rest time', { timeout: 15000 })
  await p.waitForTimeout(1000)
  await snap('sleeping')
  await patch(
    's.world.sleepUntil = Date.now() - 1; s.world.sleepStart = Date.now() - 300001',
  )
  await p.reload()
  await p.waitForFunction(() =>
    /Ausgeruht/.test(document.querySelector('#energy').ariaLabel),
  )
  await patch('s.world.coins = 500')
  await p.reload()
  await point(56, 200)
  await p.waitForSelector('[data-a=wear-muetze]', { timeout: 15000 })
  await click('wear-muetze')
  let s = await read()
  assert.equal(s.world.coins, 300)
  assert.equal(s.world.outfit.hat, 'muetze')
  await click('close')
  await point(78, 112)
  await p.waitForSelector('#talk:not([hidden])', { timeout: 15000 })
  await acceptSide(p)
  await p.fill('#sql', 'select nr from buchung')
  await click('submit')
  await p.waitForSelector('#result .error')
  assert.equal((await read()).world.jobs, 0)
  await click('close')
  // Coffee in Studio 11
  await patch('s.world.skills.coffee = true; s.world.energy = 5')
  await arrive(p, 0)
  await patch('s.world.energy = 5')
  await p.reload()
  await point(436, 196)
  await p.waitForSelector('[data-a=drink]', { timeout: 20000 })
  await click('drink')
  s = await read()
  assert.ok(s.world.energy >= 14 && s.world.energy <= 15)
  assert.equal(s.world.cups, 1)
  await click('close')
  // Fresh world with 62 solved cases: buy the roles and work in their places
  await patch(
    'delete s.world; for (let i = 1; i <= 62; i++) s.done[i] = "Selbstständig"',
  )
  await p.reload()
  await p.waitForFunction(
    () => !!JSON.parse(localStorage.getItem('nachtschicht-1')).world,
    null,
    { timeout: 15000 },
  )
  s = await read()
  assert.equal(s.world.cash, 62)
  assert.equal(s.world.coins, 3100)
  // Saves from before the skilltree keep Juna (32 cases) and Nika (62).
  assert.ok(s.world.skills.juna && s.world.skills.nika)
  await p.click('#crew [data-a="locked-3"]')
  assert.ok(
    await p
      .locator('.skillcard.chosen')
      .getByText('Milo', { exact: true })
      .isVisible(),
  )
  await click('skill-milo')
  await click('close')
  s = await read()
  assert.equal(s.world.cash, 62 - 14)
  assert.equal(s.world.coins, 3100 - 500)
  for (let b = 0; b < 3; b++) {
    await click('wallet')
    await click('team')
    await click('hero-' + b)
    await arrive(p, [2, 1, 3][b])
    for (let n = 0; n < 3; n++) {
      await click('map')
      await click('place-' + [2, 1, 3][b])
      await click('job')
      await acceptSide(p)
      await p.fill('#sql', contract(b, n, b).answer)
      await click('submit')
      await p.waitForSelector('#sql', { state: 'detached' })
      await click('wallet')
      await click('upgrades')
      await click('buy-' + b)
      assert.equal((await read()).world.ranks[b], n + 1)
      await click('close')
    }
  }
  await snap('skills')
  s = await read()
  assert.equal(s.world.hero, 2)
  assert.equal(Object.keys(s.done).length, 62)
  assert.deepEqual(errors, [])
  console.log('World, phone quota, walking, sleep, coffee, wardrobe, roles OK')
} catch (e) {
  await snap('world-error')
  console.log(errors, await p.locator('dialog').innerText())
  throw e
} finally {
  await browser.close()
}
