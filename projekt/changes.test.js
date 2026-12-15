import { test } from 'node:test'
import assert from 'node:assert/strict'
import { nodes, positions } from './skills.js'
import { intro, article, descriptions } from './handbook.js'
import { missions } from './campaign.js'
import { readBook } from './plan.mjs'
test('Jeder Knoten hat einen eigenen Platz und einen Weg zur Mitte', () => {
  assert.deepEqual(positions.start, [0, 0])
  // The crew has its own page, branch 6 is not drawn in the tree.
  const shown = nodes.filter((n) => n[6] !== 6)
  assert.equal(Object.keys(positions).length, shown.length)
  const cells = new Set()
  for (const n of shown) {
    const k = n[0],
      xy = positions[k]
    assert.ok(xy, k)
    assert.ok(!cells.has(xy.join()), k)
    cells.add(xy.join())
    let cur = k
    const visited = new Set()
    while (cur !== 'start') {
      assert.ok(!visited.has(cur))
      visited.add(cur)
      cur = nodes.find((t) => t[0] === cur)[5]
    }
  }
})
test('Alle Lexikonartikel enthalten eine Einführung, Beispiele und kommentierte Quellen', () => {
  const book = readBook()
  // 18 sources for SQL (P1–P18) and 21 for TP3 (P19–P39).
  assert.equal(book.links.length, 39)
  assert.equal(descriptions.length, book.links.length)
  assert.equal(book.goals.length, missions.length)
  assert.equal(intro.length, missions.length)
  assert.equal(new Set(intro).size, missions.length)
  for (const m of missions) {
    const text = article(m.id, book, (x) => x)
    assert.ok(text.includes(intro[m.id - 1]))
    assert.match(text, /<pre>.+/s)
    assert.ok(text.includes(descriptions[13]))
    assert.doesNotMatch(text, /undefined|Ich kann /)
  }
})
