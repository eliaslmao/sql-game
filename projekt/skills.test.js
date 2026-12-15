import test from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { init, drill, contract } from './loop.js'
import { missions } from './campaign.js'
import { PREMIERE } from './story.js'
import { nodes, positions, secret } from './skills.js'
import { sideVoices } from './side-voices.js'
import { evaluate } from './engine.js'
test('SELECT-Training in beiden Datenvarianten', async () => {
  for (let i = 0; i < 5; i++) {
    const t = drill(i)
    for (const variant of [0, 1]) {
      assert.equal(
        (await evaluate({ task: t, input: t.answer, submit: true, variant }))
          .ok,
        true,
      )
      assert.ok(
        !(
          await evaluate({
            task: t,
            input: 'SELECT 1 FROM dual',
            submit: true,
            variant,
          })
        ).ok,
      )
    }
  }
})
test('Sprachdateien für Missionen und Nebenaufträge', () => {
  const clips = new Set()
  for (const m of missions.filter((m) => m.id <= PREMIERE)) {
    clips.add(m.id + '-line')
    clips.add(m.id + '-aftermath')
    m.steps.forEach((s, i) => clips.add(m.id + '-task' + i))
  }
  for (let i = 0; i < 60; i++) {
    clips.add(sideVoices[drill(i).prompt] + '-line')
    for (let h = 0; h < 4; h++)
      for (let b = 0; b < 3; b++)
        clips.add(sideVoices[contract(b, i, h).prompt] + '-line')
  }
  for (const name of clips)
    assert.ok(statSync('voices/' + name + '.mp3').size > 1000)
  assert.equal(clips.size, 361)
})

test('Jeder Ast des Skilltrees hat klare Wege und verrät nichts über dem eigenen Level', () => {
  const shown = nodes.filter((n) => n[6] !== 6)
  const at = (k) => positions[k]
  assert.equal(new Set(shown.map((n) => at(n[0]).join())).size, shown.length)
  const lines = shown.slice(1).map((n) => [n[5], n[0]])
  for (const [a, b] of lines)
    // Follow-ups sit right next to their parent, only the hubs are further out.
    if (a !== 'start')
      assert.ok(
        Math.max(...at(a).map((v, i) => Math.abs(v - at(b)[i]))) === 1,
        b,
      )
  const side = (a, b, c) =>
    (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  for (const [i, [a, b]] of lines.entries()) {
    for (const [c, d] of lines.slice(i + 1)) {
      if (new Set([a, b, c, d]).size < 4) continue
      const [p, q, r, s] = [a, b, c, d].map(at)
      assert.ok(
        !(
          side(p, q, r) * side(p, q, s) < 0 && side(r, s, p) * side(r, s, q) < 0
        ),
        b + ' kreuzt ' + d,
      )
    }
    // No line runs through a foreign skill.
    for (const [k] of shown) {
      if (k === a || k === b) continue
      const [p, q, r] = [a, b, k].map(at)
      const between = [0, 1].every(
        (n) => r[n] >= Math.min(p[n], q[n]) && r[n] <= Math.max(p[n], q[n]),
      )
      assert.ok(side(p, q, r) !== 0 || !between, b + ' läuft durch ' + k)
    }
  }
  const w = { skills: {}, cash: 99, coins: 9999 }
  assert.equal(secret(w, 'kon1', 3), true)
  assert.equal(secret(w, 'kon1', 4), false)
  w.skills.kon1 = true
  assert.equal(secret(w, 'kon1', 1), false)
})
