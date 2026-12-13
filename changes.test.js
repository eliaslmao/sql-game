import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { nodes, positions } from './skills.js'
import { intro, article, descriptions } from './handbook.js'
import { missions } from './campaign.js'
test('Jeder Knoten hat einen eigenen Platz und einen Weg zur Mitte', () => {
  assert.deepEqual(positions.start, [0, 0])
  assert.equal(Object.keys(positions).length, nodes.length)
  const cells = new Set()
  for (const n of nodes) {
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
  const data = readFileSync('LERNPLAN.md', 'utf8')
  const book = {
    goals: [...data.matchAll(/〔(.+?)〕/g)].map((m) => ({ refs: m[1] })),
    links: [...data.matchAll(/^- (P\d+) \[(.+?)\]\((.+)\)/gm)].map(
      ([, key, title, url]) => ({ key, title, url }),
    ),
  }
  assert.equal(book.links.length, 18)
  assert.equal(descriptions.length, book.links.length)
  assert.equal(intro.length, 86)
  assert.equal(new Set(intro).size, 86)
  for (const m of missions) {
    const text = article(m.id, book, (x) => x)
    assert.ok(text.includes(intro[m.id - 1]))
    assert.match(text, /<pre>.+/s)
    assert.ok(text.includes(descriptions[13]))
    assert.doesNotMatch(text, /undefined|Ich kann /)
  }
})
