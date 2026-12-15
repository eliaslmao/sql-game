import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readJSON, difference, gradeJSON, flatten } from './json.js'
import { missions } from './campaign.js'
import { first } from './act11.js'

test('typical JSON mistakes get a plain message with the line', () => {
  assert.throws(
    () => readJSON("{'a': 1}"),
    /Zeile 1: .*doppelte Anführungszeichen/,
  )
  assert.throws(() => readJSON('{"a": 1,\n}'), /Zeile 1: .*kein Komma/)
  assert.throws(() => readJSON('{\n a: 1}'), /Zeile 2: .*„a“ braucht/)
  assert.throws(() => readJSON('[True]'), /true, false und null/)
  assert.throws(() => readJSON('[{"a": 1}\n{"a": 2}]'), /fehlt ein Komma/)
  // A comma or quote inside a text is not a mistake.
  assert.deepEqual(readJSON('{"t": "a, b\'s",\n"n": null}'), {
    t: "a, b's",
    n: null,
  })
})

test('the structure is compared without caring about key order', () => {
  const want = { titel: 'Nachtzug', dauer: 95, saal: null }
  assert.equal(
    difference({ saal: null, dauer: 95, titel: 'Nachtzug' }, want),
    null,
  )
  assert.match(
    difference({ titel: 'Nachtzug', dauer: '95', saal: null }, want),
    /„dauer“ ist eine Zahl/,
  )
  assert.match(
    difference({ titel: 'Nachtzug', dauer: 95, saal: '' }, want),
    /„saal“ hat keinen Wert.*null/,
  )
  assert.match(
    difference({ titel: 'Nachtzug', dauer: 95 }, want),
    /fehlt der Schlüssel „saal“/,
  )
  assert.match(
    difference({ Titel: 'Nachtzug', dauer: 95, saal: null }, want),
    /genau so/,
  )
  assert.match(
    difference([1], [1, 2], 'filme'),
    /„filme“ hat 1 Eintrag, gesucht sind 2/,
  )
  // Lists match in any order unless the task asks for one.
  assert.equal(difference([2, 1], [1, 2]), null)
  assert.match(difference([2, 1], [1, 2], '', true), /„\[0\]“/)
  assert.match(
    difference([{ a: 1 }, { a: 3 }], [{ a: 1 }, { a: 2 }], 'x'),
    /„x\[1\]\.a“/,
  )
})

test('running shows every value with path and type', () => {
  const rows = flatten({ filme: [{ titel: 'Nachtzug', neu: true }] })
  assert.deepEqual(
    rows.map((r) => r[0] + ' ' + r[1]),
    [
      '(Dokument) Objekt',
      'filme Array',
      'filme[0] Objekt',
      'filme[0].titel Text',
      'filme[0].neu Wahrheitswert',
    ],
  )
  const task = { answer: '{"a": [1, 2]}' }
  assert.equal(gradeJSON(task, '{"a": [2, 1]}', true).ok, true)
  assert.equal(gradeJSON(task, '{"a": [2]}', true).ok, false)
})

test('chapter 15 has five cases with JSON steps that parse', () => {
  const cases = missions.filter((m) => m.id >= first && m.id < first + 5)
  assert.equal(cases.length, 5)
  const steps = cases.flatMap((m) => m.steps).filter((t) => t.json)
  assert.equal(steps.length, 8)
  for (const t of steps) {
    JSON.parse(t.answer)
    // A repair task starts with Sam's broken file, which must not parse.
    if (t.start) assert.throws(() => readJSON(t.start))
  }
})
