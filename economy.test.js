import test from 'node:test'
import assert from 'node:assert/strict'
import { init } from './loop.js'
import {
  ready,
  level,
  levelCost,
  need,
  finishCase,
  finishSide,
  stepPay,
  wpChance,
  rollWP,
  coinRate,
  levelProgress,
} from './levels.js'
import { buySkill, blocker, nodes, unlocked } from './skills.js'
import {
  maxEnergy,
  walkSpeed,
  walkCost,
  drink,
  startSleep,
  wake,
  SLEEP,
  tired,
} from './energy.js'
import { limitFor, timing, timeBonus, expertTime } from './clock.js'
import { learn, faded, practise } from './memory.js'
import { complete, learnWords, candidates } from './autocomplete.js'
import { buyItem, dress } from './wardrobe.js'
import { missions } from './campaign.js'
import { setup } from './seeds.js'
const fresh = (count = 0) => init({}, count)
const never = () => 0.99,
  always = () => 0

test('Alte Rollen und angenommene Fälle bleiben verfügbar', () => {
  const state = { accepted: true }
  const w = init(state, 32)
  assert.ok(unlocked(w, 1))
  assert.ok(ready(w, 32))
  assert.equal(level(w, 32), 33)
  assert.equal(unlocked(w, 2), false)
  assert.equal(init(state, 32).totalXP, need(32))
})
test('Jedes Level kostet etwas mehr, insgesamt etwa 30 Stunden', () => {
  assert.equal(levelCost(1), 105)
  assert.equal(levelCost(85), 205)
  for (let l = 2; l <= 85; l++) assert.ok(levelCost(l) >= levelCost(l - 1))
  const w = fresh()
  let sides = 0
  for (const m of missions) {
    assert.ok(ready(w, m.id - 1), 'Fall ' + m.id)
    finishCase(w, m.id, 1, never)
    if (m.id === 86) break
    assert.ok(!ready(w, m.id))
    let n = 0
    while (!ready(w, m.id)) {
      finishSide(w, 'side' + m.id + '_0', { id: m.id, rng: never })
      n++
    }
    assert.ok(n >= 1)
    sides += n
    assert.equal(level(w, m.id), m.id + 1)
  }
  // Without any skill a few more side missions than the 118 of the plan.
  assert.ok(sides > 110 && sides < 160, String(sides))
  assert.equal(w.cash, 86)
})
test('Fortschrittsbalken zeigt XP im aktuellen Level', () => {
  const w = fresh()
  finishCase(w, 1, 1, never)
  assert.deepEqual(levelProgress(w, 1), { lv: 1, max: 105, value: 100 })
  finishSide(w, 'a', { id: 1, rng: never })
  assert.equal(levelProgress(w, 1).lv, 2)
})
test('Belohnungen: Zeit, Musterlösung, verblasste Themen, Serie', () => {
  const w = fresh()
  assert.deepEqual(finishSide(w, 'a', { id: 1, fast: true, rng: always }), {
    xp: 22,
    coins: 40,
    wp: 1,
  })
  assert.deepEqual(finishSide(w, 'a', { id: 1, late: true, rng: never }), {
    xp: 0,
    coins: 30,
    wp: 0,
  })
  assert.equal(w.streak, 0)
  assert.equal(finishSide(w, 'a', { id: 1, solution: true, rng: always }).wp, 0)
  assert.equal(finishSide(w, 'a', { id: 1, faded: true, rng: never }).wp, 2)
  assert.equal(finishSide(w, 'a', { id: 40 }).xp, 28)
  w.skills.serie1 = true
  assert.equal(stepPay(w, { fast: true }), 60)
  assert.equal(stepPay(w, { fast: true }), 62)
  assert.equal(stepPay(w, { late: true }), 50)
  assert.equal(finishCase(w, 1, 0.5, never).xp, 50)
  assert.equal(finishCase(w, 30, 1, never).xp, 110)
  w.espresso = 0.2
  assert.equal(finishCase(w, 30, 1, () => 0.1).wp, 2)
  assert.equal(w.espresso, 0)
})
test('WP-Chance mit Überlauf und Münzbonus', () => {
  const w = fresh()
  assert.equal(wpChance(w), 0.25)
  for (const k of ['wd1', 'wd2', 'wd3', 'wd4', 'wd5', 'wd6']) w.skills[k] = true
  assert.equal(wpChance(w), 1)
  w.skills.overflow = true
  assert.equal(rollWP(w, () => 0.1), 2)
  assert.equal(rollWP(w, () => 0.5), 1)
  w.skills.coin1 = w.skills.coin2 = w.skills.coin3 = true
  assert.equal(coinRate(w), 1.3)
})
test('Skilltree: Level, Voraussetzung, WP und Münzen', () => {
  const w = fresh()
  assert.equal(nodes.length, 60)
  const total = nodes.reduce((a, n) => a + n[2], 0)
  assert.ok(total > 280 && total < 320)
  w.cash = 100
  w.coins = 5000
  assert.equal(blocker(w, 'kon1', 3), 'Ab Level 4')
  assert.equal(buySkill(w, 'kon2', 50), false)
  assert.ok(buySkill(w, 'kon1', 4))
  assert.equal(w.cash, 98)
  assert.equal(w.coins, 4940)
  assert.equal(buySkill(w, 'kon1', 4), false)
  w.coins = 0
  assert.equal(blocker(w, 'kon2', 20), 'Noch 150 Münzen')
  for (const n of nodes.slice(1)) assert.ok(n[4] >= 1 && n[4] <= 72, n[0])
})
test('Energie: Tempo, Gehen, Kaffee und Schlaf', () => {
  const w = fresh()
  assert.equal(maxEnergy(w), 30)
  assert.equal(walkSpeed(w, true), 0.8)
  w.skills.shoes = w.skills.sprint = true
  assert.equal(walkSpeed(w, true), 1.5)
  assert.equal(walkCost(w, 30, true), 2)
  w.skills.light = w.skills.endure = true
  assert.equal(walkCost(w, 30, true), 0.5)
  w.skills.kon1 = w.skills.kon2 = w.skills.kon3 = w.skills.kon4 = true
  assert.equal(maxEnergy(w), 90)
  w.energy = 0
  assert.ok(tired(w))
  assert.equal(walkSpeed(w, false), 0.5)
  assert.match(drink(w), /Skilltree/)
  w.skills.coffee = true
  w.coins = 100
  assert.equal(drink(w), '')
  assert.equal(w.energy, 10)
  assert.equal(drink(w), '')
  assert.match(drink(w), /leer/)
  startSleep(w, 0)
  assert.equal(wake(w, SLEEP / 2), false)
  assert.equal(w.energy, 20 + 70 / 2)
  startSleep(w, 0)
  assert.equal(wake(w, SLEEP), true)
  assert.equal(w.energy, 90)
  assert.equal(w.cups, 0)
})
test('Zeitlimit: großzügig am Anfang, knapp am Ende ohne Skills', () => {
  const w = fresh()
  const t = missions[0].steps[0]
  const base = expertTime(t)
  assert.equal(limitFor(t, 1, w), Math.round(base * 4))
  assert.equal(limitFor(t, 10, w), Math.round(base * 1.4))
  for (const k of ['time1', 'time2', 'time3', 'time4', 'time5'])
    w.skills[k] = true
  assert.equal(timeBonus(w), 2)
  assert.equal(limitFor(t, 10, w), Math.round(base * 2.8))
  assert.deepEqual(timing({ used: 10, limit: 100 }), { late: false, fast: true })
  assert.deepEqual(timing({ used: 90, limit: 100 }), { late: false, fast: false })
  assert.deepEqual(timing({ used: 101, limit: 100 }), { late: true, fast: false })
  assert.deepEqual(timing(undefined), { late: false, fast: false })
})
test('Verblassen nach Kalendertagen', () => {
  const w = {}
  learn(w, 5, 100)
  assert.equal(faded(w, 5, 100), false)
  assert.equal(faded(w, 5, 101), true)
  assert.equal(practise(w, 5, 101), true)
  assert.equal(practise(w, 5, 102), false)
  assert.equal(faded(w, 5, 104), true)
})
test('Tab ergänzt nur das angefangene Wort', () => {
  const w = fresh()
  const t = missions[0].steps[0]
  assert.deepEqual(candidates(w, t, setup(0)), [])
  w.skills.tab1 = true
  assert.equal(complete('SELECT * FROM bu', 16, candidates(w, t, setup(0))).text, 'buchung')
  w.skills.tab2 = true
  assert.ok(candidates(w, t, setup(0)).includes('storno'))
  assert.equal(complete('x', 1, ['xy']), null)
  w.skills.tab3 = true
  learnWords(w, 'select gast from buchung where storno is null')
  const words = candidates(w, t, setup(0))
  assert.equal(complete('sel', 3, words).text, 'select')
  assert.equal(complete('SEL', 3, words).text, 'SELECT')
  assert.equal(complete('JO', 2, words), null)
  const r = complete('st', 2, ['start', 'storno', 'stadt'])
  assert.deepEqual(r.hits.length, 3)
})
test('Kleiderschrank kostet Münzen und wechselt das Aussehen', () => {
  const w = fresh()
  dress(w)
  assert.equal(buyItem(w, 'krone'), false)
  w.coins = 2000
  assert.ok(buyItem(w, 'krone'))
  assert.equal(w.coins, 500)
  assert.ok(buyItem(w, 'kappe'))
  assert.ok(buyItem(w, 'krone'))
  assert.equal(w.coins, 500)
  assert.equal(w.outfit.hat, 'krone')
})
