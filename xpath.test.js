import test from 'node:test'
import assert from 'node:assert/strict'
import { evaluatePath } from './xpath.js'
import { evaluate } from './engine.js'
import { missions } from './campaign.js'
import { variants } from './variants.js'
import { readBook } from './plan.mjs'
import { article } from './handbook.js'

const xml =
  '<r><a n="2"><b>3</b><b>3</b></a><a n="1"><b>4</b></a><a n="3"/></r>'
const rows = (s) => evaluatePath(xml, s).values
const values = (s) => rows(s).map((v) => v[1])
const query = (s) => evaluatePath(xml, s, 'XQuery').values.map((v) => v[1])

test('XPath separates node types and preserves repeated text and document order', () => {
  assert.deepEqual(rows('//b[1]'), [
    ['Element', '<b>3</b>'],
    ['Element', '<b>4</b>'],
  ])
  assert.deepEqual(rows('(//b)[1]/text()'), [['Text', '3']])
  assert.deepEqual(rows('//b/../@n'), [
    ['@n', '2'],
    ['@n', '1'],
  ])
  assert.deepEqual(values('//b/text()'), ['3', '3', '4'])
  assert.deepEqual(
    values('//a[b > 2 and @n != "1"]/b[position() = last()]/text()'),
    ['3'],
  )
  assert.deepEqual(values('//a[b=4 or @n="3"]/@n'), ['1', '3'])
  assert.deepEqual(values('count(//b/..)'), [2])
  assert.deepEqual(values("sum(//a[@n='2']/b)"), [6])
  assert.deepEqual(values("sum(//a[@n='3']/b)"), [0])
  assert.deepEqual(values('//missing'), [])
  assert.deepEqual(
    evaluatePath('<r><text>A &amp; B</text></r>', '//text/text()').values,
    [['Text', 'A & B']],
  )
})
test('FLWOR scopes counts, sums and filters to the current branch', () => {
  assert.deepEqual(
    query('for $a in //a let $n := count($a/b) order by $n return ($a/@n,$n)'),
    ['3', 0, '1', 1, '2', 2],
  )
  assert.deepEqual(
    query(
      'for $a in //a let $s := sum($a/b) where $s > 0 order by $s descending return ($a/@n,$s)',
    ),
    ['2', 6, '1', 4],
  )
  assert.deepEqual(query('for $a in //a where $a/b return $a/b/text()'), [
    '3',
    '3',
    '4',
  ])
})
test('Malformed expressions report the first error even for an empty selection', () => {
  assert.throws(() => values('//absent[1'), /Spalte .*fehlt/)
  assert.throws(
    () => query('for $a in //absent\nreturn $z'),
    /Zeile 2.*Variable/,
  )
  assert.throws(() => query('for $x in //a let $n = 2 return $n'), /:=/)
  assert.throws(() => query('for $x in //a order $x'), /by/)
  assert.throws(() => values("doc('file.xml')"), /Simulation/)
  assert.throws(() => values('//b;'), /Zeichen/)
  assert.throws(() => values('//b' + ' '.repeat(4000)), /4000/)
})
test('Preview is ungraded and fixed or coincidental answers fail on changed data', async () => {
  const task = missions[128].steps[1]
  const preview = await evaluate({ task, input: '3' })
  assert.deepEqual(preview.result.values, [['Zahl', 3]])
  assert.equal(preview.ok, undefined)
  for (const input of ['3', 'count(//saal)']) {
    const r = await evaluate({ task, input, submit: true })
    assert.equal(r.ok, false)
    assert.match(r.reason, /geänderten Daten/)
  }
  const fixed = await evaluate({
    task: missions[127].steps[2],
    input: "//film[@nr='8']/@nr",
    submit: true,
  })
  assert.equal(fixed.ok, false)
  assert.match(fixed.reason, /geänderten Daten/)
  const typed = await evaluate({
    task: missions[126].steps[2],
    input: '//titel',
    submit: true,
  })
  assert.match(typed.reason, /Element.*Text/)
})
test('XVI covers TP3-15 through 23 and every alternative runs on both documents', async () => {
  const book = readBook()
  const chapter = missions.filter((m) => m.chapter === 16)
  assert.equal(chapter.length, 9)
  assert.equal(missions[131].steps.length, 10)
  for (const m of chapter) {
    const code = 'TP3-' + (m.id - 112)
    assert.equal(book.goals[m.id - 1].code, code)
    assert.ok(article(m.id, book, String).includes(code))
    for (const [i, task] of m.steps.entries()) {
      if (!task.path) continue
      const [alt, wrong] = variants(m.id, i, task)
      assert.notEqual(alt, task.answer)
      for (const variant of [0, 1]) {
        const run = (input) => evaluate({ task, input, submit: true, variant })
        const good = await run(alt)
        assert.ok(good.ok, alt + ' ' + good.reason)
        assert.deepEqual(good.result, (await run(task.answer)).result)
        assert.ok(good.result.values.length)
        assert.equal((await run(wrong)).ok, false, wrong)
      }
    }
  }
})
