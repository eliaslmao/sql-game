import test from 'node:test'
import assert from 'node:assert/strict'
import { missions } from './campaign.js'
import { evaluate } from './engine.js'
import { goalText } from './levels.js'
import { first } from './act-eroeffnung.js'

// Syntax errors are thrown; the game shows them as a failed attempt.
const run = async (task, input) => {
  try {
    return await evaluate({ task, input, submit: true, variant: 0 })
  } catch (e) {
    return { ok: false, reason: e.message }
  }
}

test('chapter 19: three cases, the rehearsal hides help in every step', () => {
  const [sheet, paper, rehearsal] = missions.slice(first - 1, first + 2)
  assert.equal(goalText({}, rehearsal.id), 'Akt III abgeschlossen')
  assert.equal(sheet.title, 'Der zweite Merkzettel')
  assert.equal(paper.steps[0].paper, 30)
  assert.ok(paper.steps[0].after)
  assert.equal(paper.steps.length, 2)
  assert.equal(rehearsal.steps.length, 4)
  assert.ok(rehearsal.steps.every((s) => s.rehearsal))
})

test('the cheat sheet needs every topic and names what is missing', async () => {
  const task = missions[first - 1].steps[0]
  assert.equal((await run(task, task.answer)).ok, true)
  const own =
    'ERM nach Chen: 1 heißt genau eins, c keins oder eins, m mindestens eins, cm beliebig viele. Eine DTD deklariert <!ELEMENT> und <!ATTLIST>, Text ist #PCDATA. XQuery mit FLWOR: for, let, where, order by und return. MongoDB: db.feedback.find mit $gt, dazu insertOne. InfluxDB speichert ein measurement mit tag und field. CAP: bei einer partition wählt man Konsistenz oder verfügbarkeit, BASE meint eventual consistency. Oracle: MINUS, FROM dual und TO_DATE.'
  assert.equal((await run(task, own)).ok, true)
  const thin = await run(
    task,
    'MINUS und dual und TO_DATE. ' + own.slice(0, 90),
  )
  assert.equal(thin.ok, false)
  assert.match(thin.reason, /FLWOR/)
})

test('Toprast: Menge gehört zum Posten, auch bei anderer Zeilenfolge', async () => {
  const [model, table] = missions[first].steps
  const lines = model.answer.split('\n')
  assert.equal((await run(model, lines.reverse().join('; '))).ok, true)
  const wrong = model.answer.replace('Beziehung Bon–Produkt', 'Produkt')
  assert.match((await run(model, wrong)).reason, /Menge steht bei/)
  const misplaced = table.choices.find((s) => s.includes('Spalte fk_produkt'))
  assert.ok(misplaced)
  assert.equal((await run(table, misplaced)).ok, false)
})

test('Kassensturz: auch leere Säle und Tickets ohne Gast zählen', async () => {
  const task = missions[first + 1].steps[0]
  const alternative = `SELECT s.name, (SELECT COUNT(*) FROM ticket t
    JOIN vorstellung v ON v.nr = t.fk_vorstellung
    JOIN film f ON f.titel = v.fk_film WHERE f.fk_saal = s.name) AS anzahl
    FROM saal s ORDER BY anzahl DESC, s.name`
  const result = await run(task, alternative)
  assert.equal(result.ok, true, result.reason)
  assert.ok(result.result.values.some(([, n]) => n === 0))
  for (const wrong of [
    task.answer.replaceAll('LEFT JOIN', 'JOIN'),
    task.answer.replaceAll('COUNT(t.fk_vorstellung)', 'COUNT(*)'),
    task.answer.replaceAll('t.fk_vorstellung)', 't.fk_gast)'),
    task.answer.replace('DESC, s.name', 'DESC, s.name DESC'),
  ]) {
    const rejected = await evaluate({
      task,
      input: wrong,
      submit: true,
      variant: 0,
    })
    assert.equal(rejected.ok, false, wrong)
  }
})

test('Generalprobe: optionaler Saalwart und minimaler Schlüssel', async () => {
  const [, model, keys] = missions[first + 1].steps
  assert.equal(
    (await run(model, model.answer.split('\n').reverse().join(';'))).ok,
    true,
  )
  assert.equal(
    (await run(model, model.answer.replace('Saalwart: c', 'Saalwart: 1'))).ok,
    false,
  )
  assert.equal((await run(keys, 'VORSTELLUNG')).ok, true)
  assert.equal((await run(keys, '{vorstellung, film}')).ok, false)
})

test('the rehearsal XML step accepts the repair and rejects the broken file', async () => {
  const task = missions[first + 1].steps[3]
  assert.equal((await run(task, task.answer)).ok, true)
  assert.equal(
    (
      await run(
        task,
        "<vorstellung saal='Aula'><film>Licht &#38; Schatten</film><beginn>19:30</beginn></vorstellung>",
      )
    ).ok,
    true,
  )
  assert.equal((await run(task, task.start)).ok, false)
  assert.equal(
    (await run(task, task.answer.replace('Aula', 'Bühne'))).ok,
    false,
  )
})
