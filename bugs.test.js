import test from 'node:test'
import assert from 'node:assert/strict'
import { bugs, bugTask } from './bugs.js'
import { evaluate } from './engine.js'
for (const id of bugs.keys())
  test('Kollegen helfen · Fall ' + id, async () => {
    const t = bugTask(id)
    assert.ok(t.hint.includes('?') && t.lesson && t.example)
    for (const variant of [0, 1]) {
      const ok = await evaluate({ task: t, input: t.answer, submit: true, variant })
      assert.ok(ok.ok, t.prompt + ' · ' + (ok.reason || ok.error))
      const lower = await evaluate({
        task: t,
        input: t.answer.replace(/\b(SELECT|FROM|WHERE|JOIN|DELETE|ORDER BY|GROUP BY)\b/g, (k) => k.toLowerCase()),
        submit: true,
        variant,
      })
      assert.ok(lower.ok, 'Kleinschreibung · ' + t.prompt)
      const broken = await evaluate({ task: t, input: t.start, submit: true, variant }).catch(
        (e) => ({ error: e.message }),
      )
      assert.ok(!broken.ok, 'Der Fehler muss auffallen · ' + t.prompt)
    }
  })
