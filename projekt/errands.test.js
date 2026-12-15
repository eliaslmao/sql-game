import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sideTasks, theme } from './errands.js'
import { missions } from './campaign.js'
import { evaluate } from './engine.js'
for (const m of missions)
  test('Übungen ' + m.id + ' · ' + theme(m.id).name, async () => {
    const tasks = sideTasks(m.id)
    assert.equal(tasks.length, m.steps.length + 2)
    assert.notEqual(tasks[0].prompt, tasks[1].prompt)
    for (const t of tasks.slice(0, 2)) {
      assert.ok(t.answer && t.lesson && t.prompt)
      for (const variant of [0, 1]) {
        let r = await evaluate({
          task: t,
          input: t.answer,
          submit: true,
          variant,
        })
        assert.ok(r.ok, t.prompt + ' ' + r.reason)
        if (!t.check && !t.choices)
          assert.ok(r.result.values.length > 0, t.prompt)
      }
      if (!t.choices) {
        const equivalent = t.answer.replace(
          /\b(SELECT|FROM|WHERE|INSERT|CREATE|DELETE|UPDATE|DROP|JOIN|GROUP BY|ORDER BY)\b/g,
          (keyword) => keyword.toLowerCase(),
        )
        const result = await evaluate({
          task: t,
          input: equivalent,
          submit: true,
        })
        assert.ok(result.ok, t.prompt + ' · ' + equivalent)
      }
      const swapped = tasks[1 - tasks.indexOf(t)].answer
      const other = await evaluate({
        task: t,
        input: swapped,
        submit: true,
      }).catch((e) => ({ error: e.message }))
      assert.ok(!other.ok, 'Unterscheide die Varianten für ' + t.prompt)
      const bad = t.choices ? t.choices.at(-1) : 'SELECT 99999 FROM dual'
      let r = await evaluate({ task: t, input: bad, submit: true }).catch(
        (e) => ({ error: e.message }),
      )
      assert.ok(!r.ok, t.prompt)
    }
  })
