import test from 'node:test'
import assert from 'node:assert/strict'
import { sentences, align, clock, paginate } from './dialogue.js'
import { voiceTiming } from './voice-timing.js'
import { missions } from './campaign.js'
import { PREMIERE } from './story.js'

test('Sätze werden an Satzzeichen getrennt', () => {
  const text = 'Hallo! Wie geht’s? Gut … danke.'
  assert.deepEqual(
    sentences(text).map(([a, b]) => text.slice(a, b)),
    ['Hallo!', 'Wie geht’s?', 'Gut …', 'danke.'],
  )
  assert.deepEqual(sentences('Ohne Punkt'), [[0, 10]])
  const file = 'Der Stick mit premiere.xml steckt noch im Leser. Hör hin.'
  assert.deepEqual(
    sentences(file).map(([a, b]) => file.slice(a, b)),
    ['Der Stick mit premiere.xml steckt noch im Leser.', 'Hör hin.'],
  )
})
test('Satzgrenzen landen in den Sprechpausen', () => {
  const text = missions[0].line
  const times = align(text, voiceTiming['1-line'])
  assert.equal(times.length, 4)
  // Pauses of the recording: 2.0–2.44, 4.27–4.83, 7.79–8.38 seconds.
  assert.deepEqual(
    times.map(([a, b]) => [a, b]),
    [
      [0, 2],
      [2.44, 4.27],
      [4.83, 7.79],
      [8.38, 10.5],
    ],
  )
  const c = clock(text, voiceTiming['1-line'])
  const first = sentences(text)[0][1]
  assert.equal(c.chars(1), Math.floor(first / 2))
  assert.equal(c.chars(2.2), first)
  assert.equal(c.time(first), 2)
  assert.equal(c.chars(99), text.length)
})
test('Jeder Fall hat eine Aufnahme mit passender Satzzahl oder einen Ersatz', () => {
  for (const m of missions)
    for (const [part, text] of [
      ['line', m.line],
      ['aftermath', m.aftermath],
    ]) {
      const timing = voiceTiming[m.id + '-' + part]
      if (!timing && m.id > PREMIERE) continue
      assert.ok(timing, m.id + '-' + part)
      const times = align(text, timing)
      assert.equal(times.length, sentences(text).length)
      for (let i = 1; i < times.length; i++)
        assert.ok(times[i][0] >= times[i - 1][1], m.id + '-' + part)
    }
})
test('Seiten enden an Satzenden, zu lange Sätze werden geteilt', () => {
  const fits = (s) => s.length <= 30
  const text =
    'Kurzer Satz. Noch einer. Ein sehr langer Satz, der nicht in eine Seite passt.'
  const pages = paginate(text, fits).map(([a, b]) => text.slice(a, b))
  assert.deepEqual(pages, [
    'Kurzer Satz. Noch einer.',
    'Ein sehr langer Satz, der',
    'nicht in eine Seite passt.',
  ])
  for (const p of pages) assert.ok(fits(p))
  assert.deepEqual(
    paginate('Alles passt.', () => true),
    [[0, 12]],
  )
})
