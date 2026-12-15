import test from 'node:test'
import assert from 'node:assert/strict'
import { variants } from './variants.js'
import { missions } from './campaign.js'
import { evaluate } from './engine.js'

for (const [i, m] of missions.entries()) {
  test(m.id + ' ' + m.title, async () => {
    assert.equal(m.id, i + 1)
    for (const [j, task] of m.steps.entries()) {
      const check = (input, variant = 0) =>
        evaluate({ task, input, submit: true, variant })
      assert.equal((await check(task.answer)).ok, true, task.prompt)
      const [alt, wrong] = variants(m.id, j, task)
      assert.equal((await check(alt, 1)).ok, true)
      assert.notEqual(wrong, task.answer)
      assert.equal(
        await check(wrong).then(
          (r) => r.ok,
          () => false,
        ),
        false,
      )
    }
  })
}
