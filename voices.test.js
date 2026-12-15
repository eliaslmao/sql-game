import test from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { availableVoices, queue, scenes } from './voice-plan.mjs'
import { voiceTiming } from './voice-timing.js'
import { missions } from './campaign.js'
import { PREMIERE } from './story.js'
import { topicTasks } from './quests.js'
import { requestFor } from './requests.js'
import { clipButton, speaker } from './sound.js'
import { chains, chainActor, people, radioActor } from './chains.js'
import { closingText } from './office-lines.js'
import { teacherTips } from './teacher-lines.js'

const voices = availableVoices()
const voiced = missions.filter((m) => m.id <= PREMIERE)
test('Jede SQL-Übung hat einen gesprochenen Einstieg und Auftrag der richtigen Figur', () => {
  for (const m of voiced)
    for (const [k, t] of topicTasks(m.id)) {
      const { who, line } = requestFor(m, t)
      assert.ok(voices[who + '|' + line], 'Dialog ' + m.id + '/' + k)
      const clip =
        t.source === undefined
          ? voices[who + '|' + t.prompt]
          : m.id + '-task' + t.source
      assert.ok(clip && voiceTiming[clip], 'Auftrag ' + m.id + '/' + k)
    }
})
test('Alle vorhandenen Clips haben eine Tonspur mit positiver Sprechdauer', () => {
  assert.equal(new Set(queue.map((t) => t.id)).size, queue.length)
  for (const id of Object.values(voices)) {
    assert.ok(statSync('voices/' + id + '.mp3').size > 1000, id)
    const [duration, start, end] = voiceTiming[id]
    assert.ok(duration >= end && end > start && start >= 0, id)
    assert.ok(clipButton(id).includes('data-voice="' + id + '"'))
  }
  assert.equal(clipButton(undefined), '')
})
test('Das Schichtbuch kennt die vertonten Erzählszenen', () => {
  for (const s of scenes.slice(0, PREMIERE)) {
    assert.ok(voices['4|' + s.opening])
    assert.ok(voices['4|' + s.closing])
  }
})

test('Alle bisherigen Dialoge und jede vorhandene Aufnahme sind korrekt zugeordnet', () => {
  for (const entry of queue) {
    const id = voices[entry.actor + '|' + entry.line]
    if (!entry.festival || voiceTiming[entry.id]) assert.equal(id, entry.id)
    assert.equal(Boolean(id), Boolean(voiceTiming[entry.id]), entry.id)
    assert.ok(people[entry.actor] || (entry.actor >= 0 && entry.actor <= 5))
  }
})
const planned = new Map(queue.map((q) => [q.actor + '|' + q.line, q]))
function check(actor, line) {
  const q = planned.get(actor + '|' + line)
  assert.ok(q?.text?.trim(), line)
  return q
}
test('Akt III plant die vollständigen Fälle und zeigt nur abspielbare Lautsprecher', () => {
  for (const m of missions.filter((m) => m.id > PREMIERE)) {
    for (const [part, line] of [
      ['line', m.line],
      ['aftermath', m.aftermath],
      ...m.steps.map((t, i) => ['task' + i, t.prompt]),
    ]) {
      const { id } = check(m.actor, line)
      assert.equal(id, m.id + '-' + part)
      assert.equal(speaker(m.id, part), clipButton(voiceTiming[id] ? id : null))
    }
    check(4, scenes[m.id - 1].opening)
    check(4, scenes[m.id - 1].closing)
    check(5, teacherTips[m.id - 1])
    for (const [, t] of topicTasks(m.id)) {
      const { who, line } = requestFor(m, t)
      check(who, line)
      if (t.source === undefined) check(who, t.prompt)
    }
  }
  check(4, closingText)
  assert.ok(speaker(1).includes('data-voice="1-line"'))
})
test('Botengänge haben Stimmen für alle Stationen, Ziele, Rückmeldungen und Erinnerungen', () => {
  for (const c of chains) {
    check(radioActor(c), c.radio)
    for (const [name, line] of Object.entries(c.memory))
      check(chainActor(name), line)
    for (const s of c.steps) {
      check(4, s.goal)
      for (const line of [s.text, s.done, s.task?.prompt].filter(Boolean))
        check(chainActor(s.who), line)
    }
  }
  for (const [name, p] of Object.entries(people))
    if (p.hello) check(name, p.hello)
})
test('Neue Sprechfassungen enthalten keine Ziffern, Rohbefehle oder Formeln', () => {
  for (const { text, festival } of queue)
    if (festival)
      assert.doesNotMatch(
        text,
        /[0-9_{}<>=$#@πσ→⋈]|\/\/|\b(?:SQL|XML|JSON|XPath|MongoDB|InfluxDB|CAP|BASE)\b/,
      )
})
test('Alle acht Aufnahmen der ersten Festivalserie bleiben spielbar', () => {
  const byId = Object.fromEntries(chains.map((c) => [c.id, c]))
  const sample = [
    check('Tarek', byId.funkstille.steps[5].text),
    check('Ida', byId.stick.memory.Ida),
    check('Sam', people.Sam.hello),
    check('Mira', byId.pass.steps[3].text),
    check('Hanne', byId.funkstille.steps[4].done),
    check(4, scenes[132].closing),
    check(3, missions[86].line),
    check(1, missions[129].aftermath),
  ]
  for (const { actor, line, id } of sample)
    assert.equal(voices[actor + '|' + line], id)
})
