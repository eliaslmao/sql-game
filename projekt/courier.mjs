// Plays the Funkstille errand in the browser: Nika, query, printer, Tarek,
// the fruit stand and back. Travel between sites goes through the save.
import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { arrive, skipTalk } from './path-test.mjs'
import { chains } from './chains.js'
mkdirSync('.test', { recursive: true })
const ff = process.argv.includes('--firefox')
const browser = ff
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({ args: ['--mute-audio'], channel: 'chrome' })
const p = await browser.newPage({
  viewport: { width: 967, height: 909 },
  reducedMotion: 'reduce',
})
p.setDefaultTimeout(15500)
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
const point = async (x, y) => {
  const b = await p.locator('canvas').boundingBox()
  await p.mouse.click(b.x + (x * b.width) / 480, b.y + (y * b.height) / 288)
}
const shot = (name, sel = 'main') =>
  p
    .locator(sel)
    .screenshot({ path: '.test/' + name + (ff ? '-ff' : '') + '.png' })
const saved = () =>
  p.evaluate(() => JSON.parse(localStorage.getItem('nachtschicht-1')))
const goal = () => p.innerText('#errand')
// The office sets up the scene on its first frame and drops any earlier click.
const ready = () =>
  p.evaluate(
    () =>
      new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
  )
// Travel through the save, then wait until the scene is drawn.
const go = async (scene) => {
  await arrive(p, scene, true)
  await ready()
}
// Talk until the box asks, then pick the choice with this label.
const choose = async (label) => {
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.locator('#talk .choices button', { hasText: label }).click()
}
// Talk until the box closes.
const listen = async () => {
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.waitForSelector('#talk', { state: 'hidden' })
}
const submit = async (sql) => {
  await p.fill('#sql', sql)
  await p.click('dialog [data-a="errand-turn"]')
}
try {
  await p.goto(pathToFileURL('../dist/index.html').href)
  await p.waitForSelector('#quest button')
  assert.equal(await p.isVisible('#errand'), false, 'locked before case 1')
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    s.done[1] = 'Selbstständig'
    Object.assign(s.world, { scene: 0, energy: 90 })
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  })
  await p.reload()
  await p.waitForSelector('#errand:not([hidden])')
  await ready()
  assert.match(await goal(), /Funkstille[\s\S]*Nika/)
  const before = await saved()

  await point(408, 136)
  await choose('Mach ich')
  await p.waitForSelector('dialog #sql')
  await shot('botengang-abfrage', 'dialog')
  await submit('SELECT nr, gast FROM buchung')
  await p.waitForSelector('dialog #result .error')
  assert.match(await p.innerText('dialog #result'), /Noch nicht gelöst/)
  await submit(chains[0].steps[1].task.answer)
  await listen()
  assert.match(await goal(), /Drucker/)

  await point(441, 92)
  await listen()
  assert.match(await goal(), /Tarek/)
  assert.equal(await p.innerText('#bag i'), '1')
  await p.click('#bag')
  assert.equal(await p.locator('dialog .printout tbody tr').count(), 3)
  assert.match(await p.innerText('dialog .printout'), /Ada Mailer/)
  await shot('tasche', 'dialog')
  await p.click('dialog [data-a="close"]')

  await go(3)
  await shot('studio12-tarek')
  await point(104, 178)
  await listen()
  assert.match(await goal(), /Obststand/)
  assert.equal(await p.locator('#bag i').count(), 0)

  await go(4)
  await point(87, 128)
  await choose('Abfrage schreiben')
  await submit('SELECT name, preis FROM produkt WHERE preis <= 5')
  await p.waitForSelector('dialog #result .error')
  await submit(chains[0].steps[4].task.answer)
  await listen()
  assert.deepEqual(
    (await saved()).world.bag.map((x) => x.item),
    ['aepfel'],
  )

  await go(3)
  await point(104, 178)
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.waitForFunction(() =>
    /WP/.test(document.querySelector('#gain').textContent),
  )
  await skipTalk(p)
  await p.evaluate(() => (document.querySelector('#gain').textContent = ''))
  const after = await saved()
  assert.equal(after.world.coins - before.world.coins, chains[0].reward.coins)
  assert.equal(after.world.cash - before.world.cash, chains[0].reward.wp)
  assert.equal(after.world.errands.funkstille.done, true)
  assert.equal(await p.isVisible('#errand'), false)
  await point(104, 178)
  await p.waitForSelector('#talk:not([hidden])')
  // The line types itself out; wait for Tarek's memory of the errand.
  await p.waitForFunction(() =>
    document.querySelector('#talk .say').textContent.includes('Liste hängt'),
  )
  assert.deepEqual(errors, [])
  console.log('Botengang Funkstille: Nika, Drucker, Tarek, Markt, Rückweg OK')

  // Chapter XIII: the first festival pass, from the terminal to Mira.
  const pass = chains.find((c) => c.id === 'pass')
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    for (let i = 1; i <= 110; i++) s.done[i] = 'Selbstständig'
    s.world.errands = Object.fromEntries(
      ['funkstille', 'tafel', 'kreide'].map((id) => [
        id,
        { step: 9, done: true },
      ]),
    )
    Object.assign(s.world, { scene: 0, energy: 90, bag: [] })
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  })
  await p.reload()
  await p.waitForSelector('#errand:not([hidden])')
  await ready()
  assert.match(await goal(), /Festivalpass[\s\S]*Juna/)
  const start = await saved()
  await point(161, 183)
  await choose('Mach ich')
  assert.match(await goal(), /Buchungsterminal/)

  await go(3)
  await shot('studio12-terminal')
  await point(354, 214)
  await choose('Abfrage schreiben')
  await p.waitForSelector('dialog #sql')
  await submit(
    pass.steps[1].task.answer.replace(/ORDER BY .*/, 'ORDER BY f.titel'),
  )
  await p.waitForSelector('dialog #result .error')
  await submit(pass.steps[1].task.answer)
  await listen()
  assert.match(await goal(), /Drucker/)

  await go(0)
  await point(441, 92)
  await listen()
  assert.match(await goal(), /Mira/)
  assert.deepEqual(
    (await saved()).world.bag.map((x) => x.item),
    ['pass'],
  )
  await shot('studio11-mira')
  await point(214, 212)
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.waitForFunction(() =>
    /WP/.test(document.querySelector('#gain').textContent),
  )
  await skipTalk(p)
  await p.evaluate(() => (document.querySelector('#gain').textContent = ''))
  const end = await saved()
  assert.equal(end.world.coins - start.world.coins, pass.reward.coins)
  assert.equal(end.world.errands.pass.done, true)
  assert.equal(end.world.bag.length, 0)
  assert.deepEqual(errors, [])
  console.log('Botengang Festivalpass: Juna, Terminal, Drucker, Mira OK')

  // The archive opens behind lost property. Walk in both directions.
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    for (let i = 111; i <= 119; i++) s.done[i] = 'Selbstständig'
    s.world.skills.stride = true
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  })
  await p.reload()
  await p.waitForSelector('#errand:not([hidden])')
  await ready()
  // A click on the little wooden signs walks to the next room.
  const walkTo = async (x, y, area) => {
    await point(x, y)
    await p.waitForSelector(
      'canvas[aria-label="' + area + '"][aria-busy="false"]',
    )
  }
  const archive = async () => {
    await walkTo(43, 58, 'Studio 11 · Fundbüro')
    await walkTo(60, 45, 'Studio 11 · Archiv')
    await point(136, 142)
  }
  assert.match(await goal(), /Der Stick[\s\S]*Ida/)
  await archive()
  await choose('Mach ich')
  await shot('archiv-ida')
  assert.match(await goal(), /Nika/)
  await walkTo(204, 45, 'Studio 11 · Fundbüro')
  await walkTo(241, 58, 'Studio 11')
  await point(408, 136)
  await listen()
  assert.match(await goal(), /Ida/)
  assert.equal((await saved()).world.bag[0].item, 'stick')
  await p.click('#bag')
  assert.match(await p.innerText('dialog'), /premiere.xml/)
  await p.click('dialog [data-a="close"]')
  await p.reload()
  await p.waitForSelector('#errand:not([hidden])')
  await ready()
  await archive()
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.waitForFunction(() =>
    /WP/.test(document.querySelector('#gain').textContent),
  )
  await skipTalk(p)
  await p.evaluate(() => (document.querySelector('#gain').textContent = ''))
  const delivery = await saved()
  assert.ok(delivery.world.errands.stick.done)
  assert.equal(delivery.world.bag.length, 0)
  assert.equal(
    delivery.world.coins - end.world.coins,
    chains.find((c) => c.id === 'stick').reward.coins,
  )
  assert.deepEqual(errors, [])
  console.log(
    'Botengang Der Stick: Archiv, Nika, Neuladen und Rückweg zu Ida OK',
  )

  // Chapter XV: a ticket for Sam, from home to Juna and back.
  const sam = chains.find((c) => c.id === 'sam')
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    for (let i = 1; i <= 125; i++) s.done[i] = 'Selbstständig'
    s.world.errands = Object.fromEntries(
      ['funkstille', 'tafel', 'kreide', 'pass', 'stick'].map((id) => [
        id,
        { step: 9, done: true },
      ]),
    )
    Object.assign(s.world, { scene: 2, energy: 90, bag: [] })
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  })
  await p.reload()
  await p.waitForSelector('#errand:not([hidden])')
  await ready()
  assert.match(await goal(), /Ticket für Sam[\s\S]*Sam/)
  const home = await saved()
  await shot('zuhause-sam')
  await point(338, 200)
  await choose('Ich frage Juna')
  assert.match(await goal(), /Juna/)

  await go(0)
  await point(161, 183)
  await choose('Abfrage schreiben')
  await p.waitForSelector('dialog #sql')
  await submit(sam.steps[1].task.answer.replace('s.plaetze - ', 's.plaetze, '))
  await p.waitForSelector('dialog #result .error')
  await submit(sam.steps[1].task.answer)
  await listen()
  assert.deepEqual(
    (await saved()).world.bag.map((x) => x.item),
    ['ticket'],
  )

  await go(2)
  await point(338, 200)
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.waitForFunction(() =>
    /WP/.test(document.querySelector('#gain').textContent),
  )
  await skipTalk(p)
  await p.evaluate(() => (document.querySelector('#gain').textContent = ''))
  const back = await saved()
  assert.equal(back.world.coins - home.world.coins, sam.reward.coins)
  assert.equal(back.world.errands.sam.done, true)
  assert.deepEqual(errors, [])
  console.log('Botengang Ticket für Sam: Sam, Juna, Rückweg OK')

  // Chapter XVI: sign the actual query result, then deliver it in Studio 12.
  const press = chains.find((c) => c.id === 'presse')
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    for (let i = 126; i <= 131; i++) s.done[i] = 'Selbstständig'
    Object.assign(s.world, { scene: 0, energy: 90 })
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  })
  await p.reload()
  await p.waitForSelector('#errand:not([hidden])')
  await ready()
  assert.match(await goal(), /Pressemappe[\s\S]*Juna/)
  await point(161, 183)
  await choose('Liste erstellen')
  await submit(
    'SELECT ausweis,name FROM presse,gast WHERE fk_gast=id ORDER BY name',
  )
  await p.waitForSelector('dialog #result .error')
  await submit(
    'SELECT ausweis,name FROM presse,gast WHERE fk_gast=id ORDER BY 1',
  )
  await listen()
  assert.match(await goal(), /Drucker/)
  await point(441, 92)
  await listen()
  const printed = (await saved()).world.bag[0]
  assert.equal(printed.item, 'presseliste')
  assert.deepEqual(printed.result.values, [
    ['P-104', 'Sami Kurz'],
    ['P-117', 'Lale Kern'],
  ])
  await point(161, 183)
  await listen()
  assert.match(await goal(), /Tarek/)
  await go(3)
  await p.click('#bag')
  assert.match(await p.innerText('dialog'), /unterschrieben/)
  assert.match(await p.innerText('dialog .printout'), /P-117/)
  await p.click('dialog [data-a="close"]')
  await point(104, 178)
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.waitForFunction(() =>
    /WP/.test(document.querySelector('#gain').textContent),
  )
  await skipTalk(p)
  await p.evaluate(() => (document.querySelector('#gain').textContent = ''))
  const signed = await saved()
  assert.ok(signed.world.errands.presse.done)
  assert.equal(signed.world.bag.length, 0)
  assert.equal(signed.world.coins - back.world.coins, press.reward.coins)
  await shot('studio12-presse')
  assert.deepEqual(errors, [])
  console.log('Botengang Pressemappe mit Ausdruck und Unterschrift OK')

  // Chapter XVII: the second server cabinet, signed by Ari, connected by Tarek.
  const cabinet = chains.find((c) => c.id === 'schrank')
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    for (let i = 1; i <= 139; i++) s.done[i] = 'Selbstständig'
    s.world.errands = Object.fromEntries(
      ['funkstille', 'tafel', 'kreide', 'pass', 'stick', 'sam', 'presse'].map(
        (id) => [id, { step: 9, done: true }],
      ),
    )
    Object.assign(s.world, { scene: 0, energy: 90, bag: [] })
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  })
  await p.reload()
  await p.waitForSelector('#errand:not([hidden])')
  await ready()
  assert.match(await goal(), /Zweiter Schrank[\s\S]*Nika/)
  const ordered = await saved()
  await point(408, 126)
  await choose('Ich prüfe die Lieferung')
  await go(3)
  await point(354, 214)
  await choose('Abfrage schreiben')
  await p.waitForSelector('dialog #sql')
  await submit(
    'SELECT teil, menge FROM geliefert MINUS SELECT teil, menge FROM bestellt',
  )
  await p.waitForSelector('dialog #result .error')
  await submit(cabinet.steps[1].task.answer)
  await listen()
  const cabinetBag = async () => (await saved()).world.bag.map((x) => x.item)
  assert.deepEqual(await cabinetBag(), ['lieferschein'])
  await go(0)
  await point(361, 207)
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.waitForFunction(() =>
    JSON.parse(localStorage.getItem('nachtschicht-1')).world.bag.some(
      (x) => x.item === 'unterschrift',
    ),
  )
  assert.deepEqual(await cabinetBag(), ['unterschrift'])
  await go(3)
  await point(104, 178)
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.waitForFunction(() =>
    /WP/.test(document.querySelector('#gain').textContent),
  )
  await skipTalk(p)
  await p.evaluate(() => (document.querySelector('#gain').textContent = ''))
  const connected = await saved()
  assert.equal(
    connected.world.coins - ordered.world.coins,
    cabinet.reward.coins,
  )
  assert.equal(connected.world.errands.schrank.done, true)
  assert.deepEqual(connected.world.bag, [])
  await shot('studio12-spiegel')
  assert.deepEqual(errors, [])
  console.log('Botengang Zweiter Schrank: Nika, Terminal, Ari, Tarek OK')

  // Chapter XVIII: the sensor from Nika to Hanne, the query at the new
  // monitor in the tech room, the printed curve back to the market.
  const sensor = chains.find((c) => c.id === 'sensor')
  await p.evaluate((after) => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1'))
    for (let i = 1; i <= after; i++) s.done[i] = 'Selbstständig'
    s.world.errands = Object.fromEntries(
      [
        'funkstille',
        'tafel',
        'kreide',
        'pass',
        'stick',
        'sam',
        'presse',
        'schrank',
      ].map((id) => [id, { step: 9, done: true }]),
    )
    Object.assign(s.world, { scene: 0, energy: 90, bag: [] })
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
  }, sensor.after)
  await p.reload()
  await p.waitForSelector('#errand:not([hidden])')
  await ready()
  assert.match(await goal(), /Der Sensor[\s\S]*Nika/)
  const lab = await saved()
  await point(408, 136)
  await listen()
  assert.deepEqual(
    (await saved()).world.bag.map((x) => x.item),
    ['sensor'],
  )
  assert.match(await goal(), /Obststand/)

  await go(4)
  await point(87, 128)
  await listen()
  assert.match(await goal(), /Monitor/)
  assert.equal((await saved()).world.bag.length, 0)

  await go(0)
  await shot('studio11-monitor')
  await point(372, 150)
  await choose('Abfrage schreiben')
  await p.waitForSelector('dialog #sql')
  assert.match(await p.innerText('dialog'), /InfluxDB-Konsole/)
  await shot('botengang-monitor', 'dialog')
  await submit('SELECT max(wert) FROM temperatur WHERE raum = "kuehlraum"')
  await p.waitForSelector('dialog #result .error')
  assert.match(await p.innerText('dialog #result'), /Konsole.*einfachen/)
  await submit(
    "SELECT max(wert) FROM temperatur WHERE time >= '2026-03-14T00:00:00Z'",
  )
  await p.waitForSelector('dialog #result .error')
  assert.match(await p.innerText('dialog #result'), /Noch nicht gelöst/)
  await submit(sensor.steps[2].task.answer)
  await listen()
  assert.match(await goal(), /Drucker/)

  await point(441, 92)
  await listen()
  assert.deepEqual(
    (await saved()).world.bag.map((x) => x.item),
    ['kurve'],
  )
  await p.click('#bag')
  assert.match(await p.innerText('dialog .printout'), /9\.1/)
  await p.click('dialog [data-a="close"]')

  await go(4)
  await point(87, 128)
  await p.waitForSelector('#talk:not([hidden])')
  await skipTalk(p)
  await p.waitForFunction(() =>
    /WP/.test(document.querySelector('#gain').textContent),
  )
  await skipTalk(p)
  await p.evaluate(() => (document.querySelector('#gain').textContent = ''))
  const done = await saved()
  assert.equal(done.world.coins - lab.world.coins, sensor.reward.coins)
  assert.equal(done.world.errands.sensor.done, true)
  assert.equal(done.world.bag.length, 0)
  await go(0)
  await shot('studio11-kurven')
  assert.deepEqual(errors, [])
  console.log('Botengang Der Sensor: Nika, Markt, Monitor, Drucker, Markt OK')
} finally {
  await browser.close()
}
