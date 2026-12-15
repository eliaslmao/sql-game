import test from 'node:test'
import assert from 'node:assert/strict'
import { finds, things, rummage } from './poke.js'
test('Die Krimskrams-Kiste zeigt jedes Fundstück einmal, bevor sich etwas wiederholt', () => {
  const w = {}
  const names = new Set()
  for (let i = 0; i < finds.length; i++) {
    const r = rummage(w)
    assert.equal(r.isNew, true)
    assert.equal(r.count, i + 1)
    names.add(r.find[0])
  }
  assert.equal(names.size, finds.length)
  let last
  for (let i = 0; i < 40; i++) {
    const r = rummage(w)
    assert.equal(r.isNew, false)
    assert.equal(r.count, finds.length)
    assert.notEqual(r.find[0], last)
    last = r.find[0]
  }
})
test('Jeder Gegenstand hat Namen, Texte und ein Bild', () => {
  for (const [name, text, art] of finds)
    assert.ok(name && text.length > 20 && art.startsWith('<svg'))
  for (const [name, role, lines, art] of Object.values(things))
    assert.ok(name && role && lines.length >= 3 && art.startsWith('<svg'))
})
