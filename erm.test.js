import test from 'node:test'
import assert from 'node:assert/strict'
import {
  field,
  formAnswer,
  parseForm,
  gradeForm,
  diagram,
  KIND,
  CARD,
} from './erm.js'
import { missions } from './campaign.js'
import { chapterOf } from './story.js'
import { expertTime, limitFor } from './clock.js'

const task = {
  form: [
    field('Film', KIND, 'Entitätsmenge'),
    field('läuft in: neben Saal', CARD, '1', 'Zähle Säle pro Film.'),
    field('Woche', KIND, 'kein Element'),
  ],
}

test('Zuordnungen lesen Zeilen und Semikolons, auch mit Doppelpunkt im Begriff', () => {
  const read = parseForm(' film : ENTITÄTSMENGE ;läuft in: neben Saal: 1\n\n')
  assert.equal(read.get('film'), 'entitätsmenge')
  assert.equal(read.get('läuft in: neben saal'), '1')
  assert.throws(() => parseForm('Film Entitätsmenge'), /Begriff: Auswahl/)
})

test('Die Abgabe nennt die erste falsche Zeile und ihren Grund', () => {
  assert.equal(gradeForm(task, formAnswer(task.form), true).ok, true)
  const wrong = gradeForm(
    task,
    'Film: Entitätsmenge\nläuft in: neben Saal: m\nWoche: Attribut',
    true,
  )
  assert.equal(wrong.ok, false)
  assert.match(wrong.reason, /^2 Zeilen stimmen noch nicht/)
  assert.match(wrong.reason, /„läuft in: neben Saal“\. Zähle Säle pro Film\./)
  const open = gradeForm(task, 'Film: Entitätsmenge', true)
  assert.match(open.reason, /Bei 2 Zeilen fehlt noch deine Wahl/)
  assert.throws(
    () => gradeForm(task, 'Saal: Attribut', true),
    /Unbekannte Zeile/,
  )
  // Without submitting, the table only shows what the game read.
  const shown = gradeForm(task, 'Film: entitätsmenge', false)
  assert.equal(shown.ok, undefined)
  assert.deepEqual(shown.result.values[0], ['Film', 'Entitätsmenge'])
  assert.deepEqual(shown.result.values[2], ['Woche', '–'])
})

test('Eine Antwort außerhalb der Auswahl fällt schon beim Anlegen auf', () => {
  assert.throws(() => field('Film', KIND, 'Tabelle'), /Antwort fehlt/)
})

test('Chen-Skizzen zeigen Rechteck, Raute, Oval und unterstrichene Schlüssel', () => {
  const svg = diagram(
    {
      w: 300,
      h: 120,
      nodes: [
        ['f', 'E', 'Film', 50, 60, 1],
        ['r', 'R', 'läuft <in>', 150, 60],
        ['k', 'K', 'Titel', 50, 15],
        ['a', 'A', 'Dauer', 250, 15],
      ],
      edges: [
        ['r', 'f', 'm'],
        ['f', 'k'],
        ['r', 'f', 'c', 0, [100, 110]],
      ],
    },
    'Test',
  )
  assert.match(svg, /<rect /)
  assert.match(svg, /<polygon /)
  assert.equal(svg.match(/<ellipse /g).length, 2)
  assert.match(svg, /text-decoration="underline">Titel</)
  assert.match(svg, /läuft &lt;in&gt;/)
  assert.match(svg, /class="badge"/)
  // The bend point splits the recursive line in two.
  assert.equal(svg.match(/<line /g).length, 4)
})

test('Kapitel XII: jede Zuordnung ist lösbar, Papieraufgaben haben ihre Minuten', () => {
  const twelve = missions.filter((m) => chapterOf(m.id) === 12)
  assert.deepEqual(
    twelve.map((m) => m.id),
    [96, 97, 98, 99, 100, 101, 102, 103, 104, 105],
  )
  const paper = twelve.flatMap((m) => m.steps).filter((t) => t.paper)
  assert.deepEqual(
    paper.map((t) => t.paper),
    [20, 30, 25],
  )
  for (const t of paper) {
    assert.ok(t.after && t.text, 'Angabe und Lösungsvorschlag')
    assert.equal(limitFor(t, 12, {}), t.paper * 60)
  }
  for (const m of twelve)
    for (const t of m.steps.filter((s) => s.form)) {
      assert.equal(gradeForm(t, t.answer, true).ok, true, m.title)
      assert.ok(expertTime(t) > 20)
      if (t.diagram) assert.match(diagram(t.diagram), /<svg/)
    }
})
