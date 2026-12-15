import { test } from 'node:test'
import assert from 'node:assert/strict'
import { runMongo, gradeMongo, parseMongo, resultOf } from './mongo.js'
import { documents } from './seeds.js'
import { missions } from './campaign.js'
import { first } from './act-messwerte.js'

const run = (text, v = 0) => runMongo(text, documents(v))
const names = (out) => out.docs.map((d) => d.gast)

test('the shell parses JS-like syntax without eval: unquoted keys, both quotes, comments', () => {
  const [s] = parseMongo(
    "db.feedback.find({gast: \"Mira Maier\", 'film': 'Nachtzug'}, {_id: 0}) // Kommentar",
  )
  assert.equal(s.coll, 'feedback')
  assert.equal(s.method, 'find')
  assert.deepEqual(s.args, [
    { gast: 'Mira Maier', film: 'Nachtzug' },
    { _id: 0 },
  ])
  // Code never runs: a function call is just an unknown value.
  assert.throws(() => run('db.feedback.find({a: alert(1)})'), /kein Wert/)
})

test('find with projection, operators, sort and limit', () => {
  assert.deepEqual(
    resultOf(run('db.feedback.find({}, {gast: 1, sterne: 1, _id: 0})')).columns,
    ['gast', 'sterne'],
  )
  assert.deepEqual(names(run('db.feedback.find({sterne: {$lt: 3}})')), [
    'Ben Mayer',
    'Ida Maier',
    'Ole Brandt',
  ])
  assert.equal(
    run("db.feedback.find({film: {$in: ['Mondlicht']}})").docs.length,
    2,
  )
  assert.equal(
    run("db.feedback.find({$or: [{film: 'Mondlicht'}, {sterne: 5}]})").docs
      .length,
    4,
  )
  assert.equal(
    run("db.feedback.find({$and: [{kanal: 'App'}, {sterne: {$gte: 4}}]})").docs
      .length,
    2,
  )
  assert.deepEqual(
    names(run('db.feedback.find().sort({sterne: -1, gast: 1}).limit(3)')),
    ['Mira Maier', 'Tom Rauch', 'Lale Kern'],
  )
  // Missing fields: $exists and null find documents without text.
  assert.equal(
    run('db.feedback.countDocuments({text: {$exists: false}})').count,
    2,
  )
  assert.equal(run('db.feedback.countDocuments({text: null})').count, 2)
  // Dotted paths reach into embedded lists.
  assert.deepEqual(
    run("db.filme.find({'feedback.sterne': 1}, {_id: 0, titel: 1})").docs,
    [{ titel: 'Mondlicht' }],
  )
})

test('writes change the collection: insert, update with $set, delete, count', () => {
  const out = run(
    "db.feedback.insertMany([{gast: 'A', sterne: 3}, {gast: 'B'}])\ndb.feedback.updateOne({gast: 'A'}, {$set: {sterne: 4}})\ndb.feedback.deleteMany({sterne: {$lt: 3}})",
  )
  assert.equal(out.kind, 'write')
  const a = out.db.feedback.find((d) => d.gast === 'A')
  assert.equal(a.sterne, 4)
  assert.match(a._id, /^ObjectId/)
  assert.equal(out.db.feedback.length, 6)
  assert.equal(
    run(
      "db.feedback.updateMany({kanal: 'App'}, {$set: {gelesen: true}})",
    ).db.feedback.filter((d) => d.gelesen).length,
    4,
  )
  assert.equal(
    run(
      "db.feedback.deleteOne({gast: 'Tom Rauch'}); db.feedback.countDocuments({})",
    ).count,
    6,
  )
  assert.throws(
    () => run("db.feedback.insertOne({_id: 1, gast: 'X'})"),
    /E11000/,
  )
})

test('typical mistakes get a plain German message', () => {
  const says = (text, re) => assert.throws(() => run(text), re)
  says(
    "db.feedback.updateOne({gast: 'Ben Mayer'}, {set: {antwort: 'x'}})",
    /Vor set fehlt das \$/,
  )
  says(
    "db.feedback.updateOne({gast: 'Ben Mayer'}, {antwort: 'x'})",
    /Operator wie \$set/,
  )
  says('db.feedback.find({sterne = 5})', /Doppelpunkt, kein =/)
  says('db.feedback.find(sterne: 5)', /geschweiften Klammern/)
  says(
    'db.feedback.find({sterne: {$foo: 5}})',
    /„\$foo“ kennt die Konsole nicht/,
  )
  says('db.feedback.find({sterne: {gt: 3}})', /Meintest du \$gt/)
  says('db.feedback.find({film: Nachtzug})', /in Anführungszeichen/)
  says('db.feedbak.find()', /„feedbak“ gibt es nicht/)
  says('feedback.find()', /beginnt mit db/)
  says('db.feedback.find({sterne: 5}', /nicht geschlossen/)
  says('db.feedback.findAll()', /„findAll“ kennt die Konsole nicht/)
  says('db.feedback.find({}, {gast: 1, film: 0})', /nicht beides/)
  says('db.feedback.find({feedback.sterne: 2})', /Pfad mit Punkt/)
})

test('grading compares results, accepts equivalents and spots fixed answers', () => {
  const task = {
    mongo: true,
    answer: 'db.feedback.find({sterne: {$lt: 3}}, {_id: 0, gast: 1})',
  }
  const grade = (input, v = 0) => gradeMongo(task, input, true, v)
  assert.equal(
    grade('db.feedback.find({sterne: {$lte: 2}}, {gast: 1, _id: 0})').ok,
    true,
  )
  assert.equal(
    grade(
      'db.feedback.find({$or: [{sterne: 1}, {sterne: 2}]}, {gast: true, _id: false})',
      1,
    ).ok,
    true,
  )
  assert.match(
    grade('db.feedback.find({sterne: {$lt: 3}}, {gast: 1})').reason,
    /_id: 0/,
  )
  assert.match(
    grade('db.feedback.find({sterne: {$lte: 3}}, {_id: 0, gast: 1})').reason,
    /4 statt 3/,
  )
  // A list of names that only fits the first data set fails on the second.
  assert.match(
    grade(
      "db.feedback.find({gast: {$in: ['Ben Mayer', 'Ida Maier', 'Ole Brandt']}}, {_id: 0, gast: 1})",
    ).reason,
    /geänderten Daten/,
  )
  // Order counts only after sort().
  const sorted = {
    mongo: true,
    answer: 'db.feedback.find({}, {_id: 0, gast: 1}).sort({gast: 1})',
  }
  assert.equal(
    gradeMongo(
      sorted,
      'db.feedback.find({}, {_id: 0, gast: 1}).sort({gast: 1})',
      true,
    ).ok,
    true,
  )
  assert.match(
    gradeMongo(sorted, 'db.feedback.find({}, {_id: 0, gast: 1})', true).reason,
    /Reihenfolge/,
  )
  // Write tasks compare the collection, auto ids do not count.
  const write = {
    mongo: true,
    state: 'feedback',
    answer: "db.feedback.insertOne({gast: 'X', sterne: 4})",
  }
  assert.equal(
    gradeMongo(write, "db.feedback.insertMany([{sterne: 4, gast: 'X'}])", true)
      .ok,
    true,
  )
  assert.match(
    gradeMongo(write, "db.feedback.insertOne({gast: 'X', sterne: '4'})", true)
      .reason,
    /Typen/,
  )
})

test('chapter 18 has eight cases with console steps that run on both data sets', () => {
  const cases = missions.filter((m) => m.id >= first && m.id < first + 8)
  assert.equal(cases.length, 8)
  const steps = cases.flatMap((m) => m.steps).filter((t) => t.mongo)
  assert.equal(steps.length, 12)
  for (const t of steps)
    for (const v of [0, 1])
      assert.ok(gradeMongo(t, t.answer, true, v).ok, t.answer)
})
