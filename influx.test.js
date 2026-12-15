import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  runInflux,
  gradeInflux,
  parseLine,
  startState,
  resultOf,
} from './influx.js'
import { missions } from './campaign.js'
import { first } from './act-messwerte.js'

const markt = (v = 0) => startState({ dbs: ['markt'], use: 'markt' }, v)
const rows = (text, v = 0) => runInflux(text, markt(v)).out.values

test('line protocol: measurement, tags, fields and nanosecond timestamp', () => {
  assert.deepEqual(
    parseLine(
      'temperatur,raum=kuehlraum,sensor=s1 wert=7.5,ok=true,n=3i,text="a b" 1773432000000000000',
    ),
    {
      measurement: 'temperatur',
      time: Date.parse('2026-03-13T20:00:00Z'),
      tags: { raum: 'kuehlraum', sensor: 's1' },
      fields: { wert: 7.5, ok: true, n: { int: 3 }, text: 'a b' },
    },
  )
  // Without a timestamp the point gets the console's current time.
  assert.equal(parseLine('t wert=1').time, Date.parse('2026-03-14T03:00:00Z'))
  assert.throws(
    () => parseLine('temperatur, raum=kuehlraum wert=7.5'),
    /kein Leerzeichen/,
  )
  assert.throws(
    () => parseLine('temperatur,raum="kuehlraum" wert=7.5'),
    /ohne Anführungszeichen/,
  )
  assert.throws(
    () => parseLine('temperatur,raum=kuehlraum 1773432000000000000'),
    /mindestens ein Field/,
  )
  assert.throws(() => parseLine("temperatur wert='warm'"), /doppelten/)
})

test('create, use, show and insert change the state like the CLI', () => {
  const r = runInflux(
    'CREATE DATABASE kuehlung\nUSE kuehlung\nINSERT temperatur,raum=kuehlraum wert=7.5 1773432000000000000\nSHOW MEASUREMENTS',
    startState({}),
  )
  assert.equal(r.state.use, 'kuehlung')
  assert.equal(r.state.dbs.kuehlung.length, 1)
  assert.deepEqual(r.out.values, [['temperatur']])
  assert.deepEqual(
    resultOf(runInflux('create database a; use a', startState({}))).values
      .length,
    2,
  )
  assert.throws(
    () => runInflux('SHOW MEASUREMENTS', startState({ dbs: ['markt'] })),
    /zuerst mit USE/,
  )
  assert.throws(() => runInflux('USE nix', startState({})), /gibt es nicht/)
  assert.throws(
    () => runInflux('INSERT temperatur,raum=kuehlraum wert=7i', markt()),
    /Typkonflikt/,
  )
  assert.throws(
    () => runInflux('temperatur,raum=kuehlraum wert=7.5', markt()),
    /beginnt ein Messwert mit INSERT/,
  )
  assert.deepEqual(rows('SHOW TAG KEYS FROM temperatur'), [
    ['temperatur', 'raum'],
  ])
  assert.deepEqual(rows('SHOW FIELD KEYS'), [
    ['luftfeuchte', 'wert', 'float'],
    ['temperatur', 'wert', 'float'],
  ])
})

test('InfluxQL: WHERE on tags, fields and time, functions, GROUP BY tag, ORDER BY time DESC, LIMIT', () => {
  assert.deepEqual(
    rows(
      "SELECT wert FROM temperatur WHERE raum = 'kuehlraum' AND wert > 8",
    ).map((r) => r[1]),
    [8.6, 9.1, 8.4],
  )
  assert.deepEqual(rows('SELECT max(wert) FROM temperatur GROUP BY raum'), [
    ['kuehlraum', '2026-03-14T01:00:00Z', 9.1],
    ['lager', '2026-03-13T20:00:00Z', 12.4],
  ])
  assert.deepEqual(
    rows(
      "SELECT mean(wert), count(wert) FROM temperatur WHERE raum = 'kuehlraum' AND time >= '2026-03-14T00:00:00Z'",
    ),
    [['2026-03-14T00:00:00Z', 8.7, 3]],
  )
  assert.deepEqual(
    rows(
      "SELECT wert FROM temperatur WHERE raum = 'kuehlraum' ORDER BY time DESC LIMIT 2",
    ).map((r) => r[1]),
    [8.4, 9.1],
  )
  assert.equal(
    rows(
      "SELECT wert FROM temperatur WHERE time > now() - 2h AND raum = 'lager'",
    ).length,
    1,
  )
  assert.deepEqual(
    runInflux('SELECT * FROM luftfeuchte LIMIT 1', markt()).out.columns,
    ['time', 'raum', 'wert'],
  )
})

test('tags and fields are told apart in error messages', () => {
  const says = (text, re) => assert.throws(() => runInflux(text, markt()), re)
  says(
    'SELECT mean(raum) FROM temperatur',
    /„raum“ ist ein Tag.*nur mit Fields wie wert/,
  )
  says('SELECT raum FROM temperatur', /mindestens ein Field/)
  says(
    'SELECT max(wert) FROM temperatur GROUP BY wert',
    /„wert“ ist ein Field.*nur nach Tags/,
  )
  says(
    'SELECT wert FROM temperatur WHERE raum = "kuehlraum"',
    /Doppelte Anführungszeichen stehen in InfluxQL für Namen/,
  )
  says(
    'SELECT wert FROM temperatur WHERE raum = kuehlraum',
    /einfachen Anführungszeichen/,
  )
  says("SELECT wert FROM temperatur WHERE wert > '8'", /ohne Anführungszeichen/)
  says('SELECT wert FROM temp', /Vorhanden: luftfeuchte, temperatur/)
  says('SELECT wert FROM temperatur ORDER BY wert', /nur nach time/)
  says('SELECT wert, mean(wert) FROM temperatur', /Mische keine Funktion/)
})

test('grading compares results or the final state and spots fixed answers', () => {
  const task = {
    influx: { dbs: ['markt'], use: 'markt' },
    answer:
      "SELECT mean(wert) FROM temperatur WHERE raum = 'kuehlraum' AND time >= '2026-03-14T00:00:00Z'",
  }
  const grade = (input, v = 0) => gradeInflux(task, input, true, v)
  // A different but equivalent time bound changes only the time column.
  assert.equal(
    grade(
      "select MEAN(\"wert\") from temperatur where time > '2026-03-13T23:30:00Z' and raum = 'kuehlraum'",
      1,
    ).ok,
    true,
  )
  assert.match(
    grade("SELECT mean(wert) FROM temperatur WHERE raum = 'kuehlraum'").reason,
    /Prüfe/,
  )
  assert.match(
    grade(
      "SELECT max(wert) FROM temperatur WHERE raum = 'kuehlraum' AND time >= '2026-03-14T00:00:00Z'",
    ).reason,
    /Spalten/,
  )
  const state = {
    influx: { dbs: ['markt'] },
    state: true,
    answer:
      'CREATE DATABASE kuehlung\nUSE kuehlung\nINSERT t,raum=k wert=1 1773432000000000000',
  }
  assert.equal(
    gradeInflux(
      state,
      'create database kuehlung; use kuehlung; insert t,raum=k wert=1.0 1773432000000000000',
      true,
    ).ok,
    true,
  )
  assert.match(
    gradeInflux(
      state,
      'CREATE DATABASE kuehlung\nUSE kuehlung\nINSERT t,raum=k wert=1',
      true,
    ).reason,
    /Zeitstempel/,
  )
  assert.match(
    gradeInflux(
      state,
      'CREATE DATABASE kuehlung\nUSE kuehlung\nINSERT t raum="k",wert=1 1773432000000000000',
      true,
    ).reason,
    /Tag und was Field/,
  )
  assert.throws(
    () =>
      gradeInflux(
        state,
        'CREATE DATABASE kuehlung\nINSERT t,raum=k wert=1 1773432000000000000',
        true,
      ),
    /zuerst mit USE/,
  )
  assert.match(
    gradeInflux(state, 'CREATE DATABASE kuehlung', true).reason,
    /USE kuehlung/,
  )
})

test('chapter 18 console steps for InfluxDB run on both data sets', () => {
  const steps = missions
    .filter((m) => m.id >= first && m.id < first + 8)
    .flatMap((m) => m.steps)
    .filter((t) => t.influx)
  assert.equal(steps.length, 8)
  for (const t of steps)
    for (const v of [0, 1])
      assert.ok(gradeInflux(t, t.answer, true, v).ok, t.answer)
})
