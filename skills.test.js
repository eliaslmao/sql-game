import test from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { init, drill, contract } from './loop.js'
import { missions } from './campaign.js'
import { PREMIERE } from './story.js'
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
