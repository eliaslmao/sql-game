import test from 'node:test'
import assert from 'node:assert/strict'
import { parseSchema, gradeSchema, schemaView } from './rdm.js'
import { missions } from './campaign.js'
import { chapterOf } from './story.js'
import { limitFor } from './clock.js'
import { evaluate } from './engine.js'

const task = {
  answer:
    'Saal (_name_, plaetze)\nFilm (_titel_, dauer, #saal)\nTicket (_#gast_, _#film_, preis)',
  known: ['Gast'],
}
const grade = (input) => gradeSchema(task, input, true)

test('Textform: Schlüssel, Fremdschlüssel und Umlaute werden gelesen', () => {
  const [saal, film] = parseSchema(
    'Saal (_Name_, Plätze), Film (_titel_, dauer, #fk_saal)',
  )
  assert.equal(saal.name, 'saal')
  assert.deepEqual(
    saal.attrs.map((a) => [a.name, a.pk, a.fk]),
    [
      ['name', true, false],
      ['plaetze', false, false],
    ],
  )
  assert.deepEqual(film.attrs.at(-1), {
    name: 'fk_saal',
    pk: false,
    fk: true,
    raw: '#fk_saal',
  })
  for (const key of ['_#gast_', '#_gast_'])
    assert.deepEqual(
      parseSchema('Ticket (' + key + ')')[0].attrs[0].pk &&
        parseSchema('Ticket (' + key + ')')[0].attrs[0].fk,
      true,
    )
  assert.throws(() => parseSchema('Saal: name, plaetze'), /Name \(Attribut/)
  assert.throws(() => parseSchema('Saal (_name, plaetze)'), /zwei Unterstriche/)
  assert.throws(() => parseSchema('Saal (name, name)'), /zweimal/)
})

test('Textform: gleichwertige Schreibweisen gelten, Fehler werden benannt', () => {
  assert.equal(grade(task.answer).ok, true)
  assert.equal(
    grade(
      'ticket (preis, _#fk_film_, _#bucht_gast_); film (_TITEL_, Dauer, #laeuft_in_saal); saal (_name_, plaetze)',
    ).ok,
    true,
  )
  const reason = (input) => grade(input).reason
  assert.match(reason('Saal (_name_, plaetze)'), /Es fehlt die Tabelle „Film“/)
  assert.match(
    reason(
      'Saal (_name_, plaetze, #film)\nFilm (_titel_, dauer)\nTicket (_#gast_, _#film_, preis)',
    ),
    /„#film“ gehört nicht in „Saal“/,
  )
  assert.match(
    reason(
      'Saal (_name_, plaetze)\nFilm (_titel_, dauer, saal)\nTicket (_#gast_, _#film_, preis)',
    ),
    /verweist auf „Saal“. Markiere/,
  )
  assert.match(
    reason(
      'Saal (_name_, plaetze)\nFilm (_titel_, dauer, #saal)\nTicket (_#gast_, #film, preis)',
    ),
    /Zwischentabelle/,
  )
  assert.match(
    reason(
      'Saal (_name_, plaetze)\nFilm (_titel_, dauer, #raum)\nTicket (_#gast_, _#film_, preis)',
    ),
    /nennt keine Tabelle/,
  )
  // Running without submitting shows how the game reads the input.
  const { result } = gradeSchema(task, 'Film (_titel_, dauer, #saal)', false)
  assert.deepEqual(result.values, [['Film', 'titel', '#saal', 'dauer']])
  assert.match(schemaView(task.answer), /<u>#gast<\/u>/)
})

test('Kapitel XIII: sieben Fälle, jede Textform ist lösbar', async () => {
  const thirteen = missions.filter((m) => chapterOf(m.id) === 13)
  assert.deepEqual(
    thirteen.map((m) => m.id),
    [106, 107, 108, 109, 110, 111, 112],
  )
  const steps = thirteen.flatMap((m) => m.steps)
  assert.equal(steps.filter((t) => t.rdm).length, 4)
  assert.equal(steps.filter((t) => t.schema).length, 7)
  for (const t of steps.filter((s) => s.rdm)) {
    assert.equal(gradeSchema(t, t.answer, true).ok, true)
    assert.ok(limitFor(t, 13, { skills: {} }) >= 180)
  }
  // A CREATE TABLE without the composite key fails the key check.
  const ticket = missions[106].steps[1]
  const r = await evaluate({
    task: ticket,
    input:
      'CREATE TABLE ticket (fk_gast NUMBER REFERENCES gast(id), fk_vorstellung NUMBER REFERENCES vorstellung(nr), preis NUMBER)',
    submit: true,
  })
  assert.equal(r.ok, false)
  assert.match(r.reason, /Schlüssel/)
})
