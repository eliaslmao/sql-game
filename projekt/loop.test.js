import test from 'node:test'
import assert from 'node:assert/strict'
import { contract, init, lookup } from './loop.js'
import { evaluate } from './engine.js'
test('Neue Spielstände starten mit den Belohnungen gelöster Fälle', () => {
  const s = { done: { 1: 'Mit Hilfe' } }
  const w = init(s, 1)
  assert.equal(w.cash, 1)
  assert.equal(w.coins, 50)
  assert.equal(w.energy, 30)
  w.coins = 5
  assert.equal(init(s, 1).coins, 5)
})
test('Alte Spielstände werden einmalig umgerechnet', () => {
  const old = {
    done: { 1: 'Selbstständig', 2: 'Mit Hilfe' },
    world: {
      hero: 1,
      scene: 0,
      cash: 40,
      jobs: 0,
      stars: 2,
      ranks: [1, 0, 0],
      rep: [1, 0, 0],
      xp: [0, 0, 0],
      draft: {},
      chat: {},
      skills: { spark: true, juna: true },
      runs: { side1_0: 10 },
      totalXP: 300,
    },
  }
  const w = init(old, 2)
  assert.equal(w.coins, (40 + 20) * 2)
  assert.equal(w.cash, 2 + 3)
  assert.deepEqual(w.skills, { juna: true })
  assert.equal(w.stars, 0)
  assert.ok(w.memory[1] && w.memory[2])
  assert.equal(init(old, 2).coins, 120)
})
for (let h = 0; h < 4; h++)
  test('Aufträge aller Orte für Figur ' + h, async () => {
    for (let b = 0; b < 3; b++)
      for (let n = 0; n < 12; n++) {
        const task = contract(b, n, h)
        assert.ok(task.lesson && task.hint && task.example)
        assert.ok(lookup(b, n, h) > 0 && lookup(b, n, h) <= 43)
        const r = await evaluate({
          task,
          input: task.answer,
          submit: true,
          variant: n % 2,
        })
        assert.equal(r.ok, true)
        assert.ok(r.result.values.length > 0, task.prompt)
      }
  })
