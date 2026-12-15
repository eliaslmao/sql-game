import assert from 'node:assert/strict'
import test from 'node:test'
import { evaluate } from './engine.js'
import { missions } from './campaign.js'
import { simulate } from './act6.js'
const query = async (input, tables = []) =>
  (await evaluate({ task: { tables }, input })).result.values
test('Oracle-Referenz · Monatslänge, Schaltjahr, Monatsende, Zeit und ISO-Woche', async () => {
  const rows = await query(
    "select ROUND(months_between(date '1995-02-02',date '1995-01-01'),8), to_char(add_months(date '2024-02-29',1),'DD.MM.YYYY'), to_char(last_day(date '2024-02-01'),'DD'),to_char(date '2021-01-01','IW'),to_char(sysdate+1.5/24,'HH24:MI') from dual",
  )
  assert.deepEqual(rows, [[1.03225806, '31.03.2024', '29', '53', '19:30']])
})
test('MINUS und unbekannte Werte', async () => {
  assert.deepEqual(
    await query('select id from flug minus select fk_flug from koffer', [
      'flug',
      'koffer',
    ]),
    [[31], [34]],
  )
  assert.deepEqual(
    await query(
      'select id from flug where id not in (select fk_flug from koffer)',
      ['flug', 'koffer'],
    ),
    [],
  )
})
test('ANY und ALL bei leeren Mengen und NULL', async () => {
  for (const [op, condition, expected] of [
    ['any', '1=0', 0],
    ['all', '1=0', 6],
    ['all', 'abt is null', 0],
    ['any', 'abt is null', 0],
  ]) {
    assert.equal(
      (
        await query(
          'select id from team where id > ' +
            op +
            ' (select abt from team where ' +
            condition +
            ')',
          ['team'],
        )
      ).length,
      expected,
    )
  }
})
test('Zwei Terminals · jede Vorhersage entspricht dem ausgeführten Modell', () => {
  for (const t of missions[82].steps) assert.equal(t.answer, t.trace.at(-1)[2])
  assert.equal(simulate('A1+ AC B1?').at(-1)[2], '110')
})
test('Kampagne · 153 Lernziele, 338 Schritte, ein erklärtes Beispiel pro Schritt', () => {
  assert.equal(missions.length, 153)
  const steps = missions.flatMap((m) => m.steps)
  // 149 steps for SQL (cases 1–86), 32 for chapter XI, 27 for chapter XII, 20 for XIII, 18 for XIV, 14 for XV, 28 for XVI, 16 for XVII, 27 for XVIII and 7 for XIX.
  assert.equal(steps.length, 338)
  for (const t of steps)
    assert.ok(t.prompt && t.answer && t.lesson && t.hint && t.example)
})
test('Feste Antwort auf die erste Buchung scheitert am zweiten Datensatz', async () => {
  const r = await evaluate({
    task: missions[0].steps[0],
    input: "SELECT 'Mira Maier',11,'Aula' FROM dual",
    submit: true,
  })
  assert.equal(r.ok, false)
  assert.match(r.reason, /geänderten Daten/)
})
