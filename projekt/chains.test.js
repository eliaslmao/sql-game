import test from 'node:test'
import assert from 'node:assert/strict'
import {
  chains,
  places,
  items,
  active,
  stepAt,
  target,
  complete,
  carrying,
  bag,
  finished,
  memory,
} from './chains.js'
import { lexicon } from './courier.js'

const world = () => ({ coins: 0, cash: 0 })
const result = { columns: ['nr', 'gast'], values: [[419, 'Sami Kurz']] }

test('every errand step names a known place, item and complete task', () => {
  for (const chain of chains) {
    assert.ok(chain.steps.length > 1, chain.id)
    const held = new Set()
    for (const step of chain.steps) {
      assert.ok(places[step.at], step.at)
      assert.ok(step.goal.endsWith('.'), step.goal)
      if (step.takes) {
        assert.ok(held.has(step.takes), 'takes before gives: ' + step.takes)
        held.delete(step.takes)
      }
      if (step.gives) {
        assert.ok(items[step.gives], step.gives)
        held.add(step.gives)
      }
      if (step.kind === 'sql') {
        const t = step.task
        for (const k of ['prompt', 'answer', 'lesson', 'example', 'hint'])
          assert.ok(t[k], chain.id + ' ' + k)
        assert.ok(t.hint.includes('?'), 'hint has a question first')
        assert.ok(step.done, 'a reply after the query')
      }
    }
    assert.equal(held.size, 0, 'nothing is left in the bag at the end')
  }
})

test('Funkstille opens after the first case', () => {
  const w = world()
  assert.equal(active(w, 0), null)
  assert.equal(target(w, 0), null)
  assert.equal(active(w, 1).step.at, 'Nika')
  assert.deepEqual(target(w, 1), { place: 'Nika', scene: 0 })
})

test('a stop only reacts when its step is due', () => {
  const w = world()
  assert.equal(stepAt(w, 1, 'Tarek'), null)
  assert.equal(stepAt(w, 1, 'Nika').index, 0)
})

test('the printout carries the query result to Studio 12', () => {
  const w = world()
  complete(w, 1)
  complete(w, 1, { result })
  assert.equal(carrying(w, 'liste'), false)
  const printed = complete(w, 1)
  assert.equal(printed.gave, 'liste')
  assert.deepEqual(w.bag[0].result, result)
  assert.deepEqual(target(w, 1), { place: 'Tarek', scene: 3 })
})

test('a handover needs the item in the bag', () => {
  const w = world()
  complete(w, 1)
  complete(w, 1, { result })
  complete(w, 1)
  w.bag.length = 0
  assert.equal(complete(w, 1), null)
  assert.equal(active(w, 1).step.at, 'Tarek')
})

test('the whole chain pays once and is remembered', () => {
  const w = world()
  const chain = chains[0]
  let last
  for (let i = 0; i < chain.steps.length; i++) last = complete(w, 1, { result })
  assert.deepEqual(last.reward, chain.reward)
  assert.equal(w.coins, chain.reward.coins)
  assert.equal(w.cash, chain.reward.wp)
  assert.equal(w.bag.length, 0)
  assert.ok(finished(w, chain.id))
  assert.equal(active(w, 1), null)
  assert.equal(complete(w, 1), null)
  assert.equal(w.coins, chain.reward.coins)
  assert.equal(w.errands[chain.id].result, undefined)
  assert.match(memory(w, 'Tarek'), /Liste/)
  assert.equal(memory(w, 'Juna'), null)
})

// Each errand query: the answer, an equivalent variant and a plausible mistake.
const checks = {
  'SELECT p.ausweis,g.name FROM presse p JOIN gast g ON g.id=p.fk_gast ORDER BY p.ausweis':
    [
      'SELECT ausweis,name FROM gast,presse WHERE fk_gast=id ORDER BY 1',
      'SELECT ausweis,name FROM gast,presse WHERE fk_gast=id ORDER BY name',
    ],
  'SELECT nr, gast FROM buchung WHERE termin = 12': [
    'select NR, GAST from buchung where 12 = termin',
    'SELECT nr, gast FROM buchung',
  ],
  'SELECT name, preis FROM produkt WHERE preis < 5': [
    'SELECT name, preis FROM produkt WHERE NOT preis >= 5',
    'SELECT name, preis FROM produkt WHERE preis <= 5',
  ],
  'SELECT titel, preis FROM film ORDER BY titel': [
    'select f.titel, f.preis from film f order by 1',
    'SELECT titel, preis FROM film ORDER BY preis',
  ],
  "SELECT nr, ding, fach FROM fundsache WHERE ding LIKE 'Marker%' AND abgeholt IS NULL":
    [
      "select nr, ding, fach from fundsache where abgeholt is null and substr(ding, 1, 6) = 'Marker'",
      "SELECT nr, ding, fach FROM fundsache WHERE ding LIKE '%arker%' AND abgeholt IS NULL",
    ],
  "SELECT f.titel, f.fk_saal, v.beginn FROM gast g JOIN ticket t ON t.fk_gast = g.id JOIN vorstellung v ON v.nr = t.fk_vorstellung JOIN film f ON f.titel = v.fk_film WHERE g.name = 'Mira Maier' ORDER BY v.beginn":
    [
      "SELECT f.titel, f.fk_saal, v.beginn FROM film f, vorstellung v, ticket t WHERE f.titel = v.fk_film AND v.nr = t.fk_vorstellung AND t.fk_gast = (SELECT id FROM gast WHERE name = 'Mira Maier') ORDER BY 3",
      "SELECT f.titel, f.fk_saal, v.beginn FROM gast g JOIN ticket t ON t.fk_gast = g.id JOIN vorstellung v ON v.nr = t.fk_vorstellung JOIN film f ON f.titel = v.fk_film WHERE g.name = 'Mira Maier' ORDER BY f.titel",
    ],
  'SELECT s.plaetze - COUNT(t.fk_gast) FROM vorstellung v JOIN film f ON f.titel = v.fk_film JOIN saal s ON s.name = f.fk_saal LEFT JOIN ticket t ON t.fk_vorstellung = v.nr WHERE v.nr = 1 GROUP BY s.plaetze':
    [
      'SELECT (SELECT plaetze FROM saal WHERE name = (SELECT fk_saal FROM film WHERE titel = (SELECT fk_film FROM vorstellung WHERE nr = 1))) - (SELECT COUNT(*) FROM ticket WHERE fk_vorstellung = 1) FROM dual',
      'SELECT s.plaetze, COUNT(t.fk_gast) FROM vorstellung v JOIN film f ON f.titel = v.fk_film JOIN saal s ON s.name = f.fk_saal LEFT JOIN ticket t ON t.fk_vorstellung = v.nr WHERE v.nr = 1 GROUP BY s.plaetze',
    ],
  'SELECT teil, menge FROM bestellt MINUS SELECT teil, menge FROM geliefert': [
    'select b.teil, b.menge from bestellt b where not exists (select 1 from geliefert g where g.teil = b.teil and g.menge = b.menge)',
    'SELECT teil, menge FROM bestellt WHERE teil NOT IN (SELECT teil FROM geliefert)',
  ],
  // Chapter 18: an InfluxQL query in the simulated console at the monitor.
  "SELECT max(wert) FROM temperatur WHERE raum = 'kuehlraum' AND time >= '2026-03-14T00:00:00Z'":
    [
      'select MAX("wert") from temperatur where time > \'2026-03-13T23:59:59Z\' and "raum" = \'kuehlraum\'',
      "SELECT max(wert) FROM temperatur WHERE time >= '2026-03-14T00:00:00Z'",
    ],
}
test('errand queries accept equivalents and reject typical mistakes', async () => {
  const { evaluate } = await import('./engine.js')
  const run = (task, input) =>
    evaluate({ task, input, submit: true, variant: 0 })
  for (const chain of chains)
    for (const step of chain.steps.filter((s) => s.kind === 'sql')) {
      const task = step.task
      const [same, wrong] = checks[task.answer]
      assert.equal((await run(task, task.answer)).ok, true, task.answer)
      assert.equal((await run(task, same)).ok, true, same)
      assert.equal((await run(task, wrong)).ok, false, wrong)
    }
})

test('the price board waits for the split tables and leads across the map', () => {
  const w = world()
  const board = chains.find((c) => c.id === 'tafel')
  for (const step of chains[0].steps) complete(w, 1, { result })
  assert.equal(active(w, 90), null)
  assert.deepEqual(target(w, 91), { place: 'Obststand', scene: 4 })
  complete(w, 91)
  // The query waits at Ari's desk, not at the stand where Hanne asked.
  assert.equal(stepAt(w, 91, 'Obststand'), null)
  assert.deepEqual(target(w, 91), { place: 'Ari', scene: 0 })
  complete(w, 91, { result })
  assert.equal(complete(w, 91).gave, 'preisliste')
  const last = complete(w, 91)
  assert.deepEqual(last.reward, board.reward)
  assert.ok(finished(w, 'tafel'))
  assert.match(memory(w, 'Tarek'), /Tafel/)
})

test('the empty markers lead from Studio 12 to the lost property and back', () => {
  const w = world()
  const chalk = chains.find((c) => c.id === 'kreide')
  for (const chain of chains.slice(0, 2))
    for (const step of chain.steps) complete(w, 96, { result })
  assert.equal(active(w, 95), null)
  assert.deepEqual(target(w, 96), { place: 'Tarek', scene: 3 })
  complete(w, 96)
  assert.deepEqual(target(w, 96), { place: 'Juna', scene: 0 })
  complete(w, 96, { result })
  assert.deepEqual(target(w, 96), { place: 'Fundbüro', scene: 0 })
  assert.equal(complete(w, 96).gave, 'marker')
  assert.ok(carrying(w, 'marker'))
  const last = complete(w, 96)
  assert.deepEqual(last.reward, chalk.reward)
  assert.ok(finished(w, 'kreide'))
  assert.match(memory(w, 'Tarek'), /Marker/)
})

test('the first festival pass goes from the terminal to Mira at the door', () => {
  const w = world()
  const pass = chains.find((c) => c.id === 'pass')
  for (const chain of chains.slice(0, 3))
    for (const step of chain.steps) complete(w, 110, { result })
  assert.equal(active(w, 109), null)
  assert.deepEqual(target(w, 110), { place: 'Juna', scene: 0 })
  complete(w, 110)
  assert.deepEqual(target(w, 110), { place: 'Terminal', scene: 3 })
  complete(w, 110, { result })
  assert.equal(complete(w, 110).gave, 'pass')
  assert.deepEqual(target(w, 110), { place: 'Mira', scene: 0 })
  const last = complete(w, 110)
  assert.deepEqual(last.reward, pass.reward)
  assert.ok(finished(w, 'pass'))
  assert.match(memory(w, 'Tarek'), /Pass/)
})
test('Der Stick travels from Nika to Ida once the premiere is repaired', () => {
  const w = world()
  for (const chain of chains) {
    if (chain.id === 'stick') break
    for (const step of chain.steps) complete(w, 118, { result })
  }
  assert.equal(active(w, 118), null)
  assert.deepEqual(target(w, 119), { place: 'Ida', scene: 0 })
  complete(w, 119)
  assert.equal(target(w, 119).place, 'Nika')
  assert.equal(complete(w, 119).gave, 'stick')
  assert.ok(carrying(w, 'stick'))
  assert.equal(target(w, 119).place, 'Ida')
  const coins = w.coins,
    cash = w.cash
  const out = complete(w, 119)
  assert.equal(out.took, 'stick')
  assert.equal(w.bag.length, 0)
  assert.match(memory(w, 'Ida'), /premiere.xml/)
  assert.equal(complete(w, 121), null)
  assert.equal(w.coins, coins + out.reward.coins)
  assert.equal(w.cash, cash + out.reward.wp)
})

test('Sam asks for a ticket, Juna checks the free seats, Sam gets it at home', () => {
  const w = world()
  const sam = chains.find((c) => c.id === 'sam')
  for (const chain of chains.slice(0, 5))
    for (const step of chain.steps) complete(w, 124, { result })
  assert.equal(active(w, 123), null)
  assert.deepEqual(target(w, 124), { place: 'Sam', scene: 2 })
  complete(w, 124)
  assert.deepEqual(target(w, 124), { place: 'Juna', scene: 0 })
  assert.equal(complete(w, 124, { result }).gave, 'ticket')
  assert.deepEqual(target(w, 124), { place: 'Sam', scene: 2 })
  const last = complete(w, 124)
  assert.equal(last.took, 'ticket')
  assert.deepEqual(last.reward, sam.reward)
  assert.match(memory(w, 'Sam'), /Kühlschrank/)
})

test('Pressemappe keeps the printout through signing and pays once', () => {
  const w = world()
  for (const chain of chains) {
    if (chain.id === 'presse') break
    for (const step of chain.steps) complete(w, 130, { result })
  }
  assert.equal(active(w, 130), null)
  assert.equal(target(w, 131).place, 'Juna')
  complete(w, 131)
  const list = {
    columns: ['ausweis', 'name'],
    values: [
      ['P-104', 'Sami Kurz'],
      ['P-117', 'Lale Kern'],
    ],
  }
  complete(w, 131, { result: list })
  assert.equal(target(w, 131).place, 'Drucker')
  assert.equal(complete(w, 131).gave, 'presseliste')
  assert.equal(target(w, 131).place, 'Juna')
  assert.equal(complete(w, 131).gave, 'mappe')
  assert.deepEqual(w.bag[0].result, list)
  assert.deepEqual(target(w, 131), { place: 'Tarek', scene: 3 })
  const coins = w.coins,
    cash = w.cash
  const out = complete(w, 131)
  assert.equal(out.took, 'mappe')
  assert.equal(w.bag.length, 0)
  assert.match(memory(w, 'Tarek'), /Pressemappe/)
  assert.equal(complete(w, 131), null)
  assert.equal(w.coins, coins + out.reward.coins)
  assert.equal(w.cash, cash + out.reward.wp)
})

test('the second cabinet: Nika, the terminal, Ari signs, Tarek connects it', () => {
  const w = world()
  const cabinet = chains.find((c) => c.id === 'schrank')
  for (const chain of chains.slice(0, 7))
    for (const step of chain.steps) complete(w, 138, { result })
  assert.equal(active(w, 137), null)
  assert.deepEqual(target(w, 138), { place: 'Nika', scene: 0 })
  complete(w, 138)
  assert.deepEqual(target(w, 138), { place: 'Terminal', scene: 3 })
  assert.equal(complete(w, 138, { result }).gave, 'lieferschein')
  assert.deepEqual(target(w, 138), { place: 'Ari', scene: 0 })
  const signed = complete(w, 138)
  assert.equal(signed.took, 'lieferschein')
  assert.equal(signed.gave, 'unterschrift')
  assert.deepEqual(target(w, 138), { place: 'Tarek', scene: 3 })
  const last = complete(w, 138)
  assert.deepEqual(last.reward, cabinet.reward)
  assert.deepEqual(w.bag, [])
  assert.match(memory(w, 'Tarek'), /Spiegel/)
})

test('the sensor goes from Nika to Hanne, the monitor answers, the curve goes back', async () => {
  const { first } = await import('./act-messwerte.js')
  const w = world()
  const sensor = chains.find((c) => c.id === 'sensor')
  for (const chain of chains.slice(0, chains.indexOf(sensor)))
    for (const step of chain.steps) complete(w, first + 2, { result })
  assert.equal(active(w, first + 1), null)
  assert.deepEqual(target(w, first + 2), { place: 'Nika', scene: 0 })
  assert.equal(complete(w, first + 2).gave, 'sensor')
  assert.deepEqual(target(w, first + 2), { place: 'Obststand', scene: 4 })
  assert.equal(complete(w, first + 2).took, 'sensor')
  assert.deepEqual(target(w, first + 2), { place: 'Monitor', scene: 0 })
  assert.equal(stepAt(w, first + 2, 'Monitor').step.task.influx.use, 'markt')
  complete(w, first + 2, { result })
  const printed = complete(w, first + 2)
  assert.equal(printed.gave, 'kurve')
  assert.deepEqual(w.bag[0].result, result)
  assert.deepEqual(target(w, first + 2), { place: 'Obststand', scene: 4 })
  const last = complete(w, first + 2)
  assert.equal(last.took, 'kurve')
  assert.deepEqual(last.reward, sensor.reward)
  assert.ok(finished(w, 'sensor'))
  assert.equal(bag(w).length, 0)
})
test('Every errand query opens a lexicon article', () => {
  const queries = chains.flatMap((chain) =>
    chain.steps.flatMap((step, i) =>
      step.kind === 'sql' ? [chain.id + '-' + i] : [],
    ),
  )
  assert.deepEqual(Object.keys(lexicon).sort(), queries.sort())
})
