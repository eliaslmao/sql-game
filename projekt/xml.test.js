import test from 'node:test'
import assert from 'node:assert/strict'
import { parseXML, parseDTD, validateXML, gradeXML } from './xml.js'
import { missions } from './campaign.js'
import { evaluate } from './engine.js'
import { limitFor } from './clock.js'
import { readBook } from './plan.mjs'

test('XML liest Sonderzeichen, Kommentare, leere Tags und Umlaute', () => {
  const root = parseXML(
    '<?xml version="1.0"?>\n<ä nr="&#x31;" a=\'&quot;\'><!--Text--><bild/>A &amp; B<![CDATA[ <C>]]></ä>',
  )
  assert.equal(root.attrs.get('nr'), '1')
  assert.equal(root.attrs.get('a'), '"')
  assert.equal(root.children[0].name, 'bild')
  assert.equal(root.text, 'A & B <C>')
})
test('XML nennt den ersten Syntaxfehler mit Zeile und Spalte', () => {
  for (const [input, error] of [
    ['', /Wurzelelement/],
    ['<a/><b/>', /nur ein Wurzelelement/],
    ['<a>\n<b></a></b>&', /Zeile 2, Spalte \d+ .*<\/b>/],
    ['<film></Film>', /Groß-/],
    ['<film>', /fehlt <\/film>/],
    ['<a nr=1>&', /Anführungszeichen/],
    ['<a x="a"x="b"/>', /Leerzeichen/],
    ['<a x="a" x="b"/>', /zweimal/],
    ['<a x="&"/>', /&amp;/],
    ['<a>A & B</a>', /&amp;/],
    ['<a>&#0;</a>', /Zeichenverweis/],
    ['<a/>Text', /außerhalb/],
    ['<a><!--a--b--></a>', /Bindestrich/],
    ['<!DOCTYPE a SYSTEM "test"><a/>', /Simulation/],
  ])
    assert.throws(() => parseXML(input), error, input)
})
test('DTD prüft Reihenfolge, verschachtelte Auswahl und Wiederholungen', () => {
  const dtd = parseDTD(
    '<!ELEMENT plan (titel?,(film|pause)+,gast*)>\n<!ELEMENT titel (#PCDATA)><!ELEMENT film (#PCDATA)><!ELEMENT pause (#PCDATA)><!ELEMENT gast (#PCDATA)>',
  )
  const check = (s) => validateXML(parseXML('<plan>' + s + '</plan>'), dtd)
  for (const s of [
    '<film/>',
    '<titel/><pause/><film/><gast/><gast/>',
    '<pause/><pause/>',
  ])
    assert.equal(check(s), null)
  assert.match(check(''), /fehlt/)
  assert.match(check('<titel/><titel/>'), /Stelle 2/)
  assert.match(check('<film/><gast/><pause/>'), /Stelle 3/)
  assert.match(check('Film'), /direkten Text/)
  assert.match(check('<film><gast/></film>'), /nur Text/)
  assert.match(check('<film nr="7"/>'), /unbekanntes Attribut/)
  assert.throws(() => parseDTD('<!ELEMENT a (b|b)>'), /Mehrdeutige/)
  assert.throws(() => parseDTD('<!ELEMENT a (b,c|d)>'), /fehlt/)
  assert.throws(() => parseDTD('<!ELEMENT a (b *)>'), /fehlt/)
  assert.throws(
    () => parseDTD('<!ELEMENT a (#PCDATA)><!ELEMENT a (b)>'),
    /Doppelte/,
  )
})
test('Wertlisten unterscheiden Pflicht, zulässige Werte und tatsächlichen Auftrag', () => {
  const task = missions[116].steps[1]
  assert.match(gradeXML(task, '<heading/>', false).reason, /Pflichtattribut/)
  assert.match(gradeXML(task, task.start, false).reason, /Wohlgeformt.*6/)
  const different = '<heading level="3">Rückblick</heading>'
  assert.equal(gradeXML(task, different, false).ok, undefined)
  assert.match(gradeXML(task, different, true).reason, /Vorlage/)
  assert.throws(() => parseDTD('<!ATTLIST a id (1|1) #REQUIRED>'), /doppelt/)
  assert.throws(() => parseDTD('<!ATTLIST a id (1|2) #IMPLIED>'), /#REQUIRED/)
})
test('DTD vergleicht auch Folgen außerhalb der Beispieldatei', () => {
  const task = missions[115].steps[0]
  const grade = (model, submit = true) =>
    gradeXML(task, task.answer.replace('(film+)', model), submit)
  assert.equal(grade('(film,film*)').ok, true)
  assert.equal(grade('(film)+').ok, true)
  assert.equal(grade('(film*)', false).ok, undefined)
  assert.match(grade('(film*)').reason, /leere Folge/)
  assert.match(grade('(film,film?)').reason, /<film> <film> <film>/)
  const heading = missions[116].steps[0]
  assert.match(
    gradeXML(heading, heading.answer.replace('5', '5|6'), true).reason,
    /6/,
  )
})
test('Kapitel XIV verbindet neun Lernziele, 18 Schritte und lokale Vorschauen', async () => {
  const chapter = missions.filter((m) => m.chapter === 14)
  assert.deepEqual(
    chapter.map((m) => m.id),
    [113, 114, 115, 116, 117, 118, 119, 120, 121],
  )
  const book = readBook()
  const steps = chapter.flatMap((m) => m.steps)
  assert.equal(steps.length, 18)
  for (const m of chapter)
    assert.equal(book.goals[m.id - 1].code, 'TP3-0' + (m.id - 112))
  for (const task of steps.filter((t) => t.xml)) {
    assert.ok(limitFor(task, 14, { skills: {} }) >= 150)
    const preview = await evaluate({ task, input: task.answer })
    assert.equal(preview.ok, undefined)
    assert.ok(preview.result.values.length)
    assert.ok(task.hint.includes('?'))
    if (task.start)
      assert.equal(
        await evaluate({ task, input: task.start, submit: true }).then(
          (r) => r.ok,
          () => false,
        ),
        false,
      )
  }
})
test('Ein falscher Preis im zweiten Posten nennt die zweite Position', () => {
  const task = missions[120].steps[0]
  const wrong = task.answer.replace('3.40', '3.50')
  assert.match(
    gradeXML(task, wrong, true).reason,
    /\/rechnung\/position\[2\]\/preis/,
  )
})
