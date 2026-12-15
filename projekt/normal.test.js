import test from 'node:test'
import assert from 'node:assert/strict'
import {
  closure,
  candidateKeys,
  parseSets,
  gradeFD,
  solution,
} from './normal.js'

const attrs = ['gast', 'telefon', 'film', 'preis', 'saal', 'plaetze', 'karten']
const fds = [
  ['gast', 'telefon'],
  ['film', 'preis, saal'],
  ['saal', 'plaetze'],
  ['gast, film', 'karten'],
]
const hull = { kind: 'closure', attrs, fds, of: 'film' }
const keys = {
  kind: 'keys',
  attrs: ['film', 'saal', 'beginn', 'regie'],
  fds: [
    ['film', 'regie'],
    ['saal, beginn', 'film'],
    ['film, beginn', 'saal'],
  ],
}

test('Hülle wendet FDs wiederholt an', () => {
  assert.deepEqual([...closure(['film'], fds)].sort(), [
    'film',
    'plaetze',
    'preis',
    'saal',
  ])
  assert.equal(closure(['gast', 'film'], fds).size, attrs.length)
})

test('Schlüsselkandidaten sind minimal und vollständig', () => {
  assert.deepEqual(candidateKeys(attrs, fds), [['gast', 'film']])
  assert.deepEqual(candidateKeys(keys.attrs, keys.fds), [
    ['film', 'beginn'],
    ['saal', 'beginn'],
  ])
  assert.equal(solution(keys), '{film, beginn}; {saal, beginn}')
  assert.equal(solution(hull), '{film, preis, saal, plaetze}')
})

test('Eingaben mit und ohne Klammern, Groß- und Kleinschreibung', () => {
  assert.deepEqual(parseSets('{Saal, beginn}; {beginn film}', keys.attrs), [
    ['saal', 'beginn'],
    ['film', 'beginn'],
  ])
  assert.deepEqual(parseSets('beginn, saal\nfilm beginn', keys.attrs), [
    ['saal', 'beginn'],
    ['film', 'beginn'],
  ])
  assert.throws(() => parseSets('{raum}', keys.attrs), /Unbekanntes Attribut/)
  assert.throws(() => parseSets('{saal} beginn', keys.attrs), /geschweifte/)
})

test('Bewertung erkennt Lücken, Überschuss und nicht minimale Schlüssel', () => {
  const grade = (task, input) => gradeFD(task, input, true)
  assert.equal(grade(hull, '{preis, film, plaetze, saal}').ok, true)
  assert.match(grade(hull, '{film, preis, saal}').reason, /noch mehr/)
  assert.match(
    grade(hull, '{preis, saal, plaetze}').reason,
    /Ausgangsattribute/,
  )
  assert.match(
    grade(hull, '{film, preis, saal, plaetze, gast}').reason,
    /nicht ableiten/,
  )
  assert.equal(grade(keys, '{saal, beginn}; {film, beginn}').ok, true)
  assert.match(grade(keys, '{saal, beginn}').reason, /weiteren/)
  assert.match(grade(keys, '{saal, beginn, regie}').reason, /nicht minimal/)
  assert.match(grade(keys, '{film, saal}').reason, /nicht alle/)
  assert.deepEqual(gradeFD(keys, '{saal}', false).result.values, [['{saal}']])
})
