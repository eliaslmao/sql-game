import test from 'node:test'
import assert from 'node:assert/strict'
import { notes } from './pinboard.js'
test('Die Pinnwand erzählt mit der Geschichte weiter und jeder Zettel ist vollständig', () => {
  for (const done of [0, 12, 25, 49, 86, 87, 153]) {
    const list = notes(done)
    assert.ok(list.length >= 12)
    assert.equal(new Set(list.map((n) => n.id)).size, list.length)
    for (const n of list) {
      assert.ok(n.title && n.picture.startsWith('<svg'), n.id)
      assert.ok(n.lines.length >= 2, n.id)
      assert.ok(['gelb', 'rosa', 'gruen', 'weiss'].includes(n.color), n.id)
      assert.doesNotMatch(n.picture, /undefined|NaN/)
    }
  }
  const ids = (done) => notes(done).map((n) => n.id)
  // Nothing from Act III is given away before the premiere.
  assert.ok(!JSON.stringify(notes(85)).includes('Filmarchiv'))
  assert.ok(ids(24).includes('licht') && ids(25).includes('licht2'))
  assert.ok(!ids(85).includes('mira') && ids(86).includes('mira'))
  assert.ok(ids(86).includes('idee') && ids(87).includes('woche'))
})
test('Der Teddy-Zettel merkt sich den Fund, Abreißzettel gehen zur Neige', () => {
  const teddy = (w) =>
    notes(3, w)
      .find((n) => n.id === 'teddy')
      .lines.at(-1)[0]
  assert.match(teddy({}), /nachgesehen/)
  assert.match(teddy({ finds: [1] }), /Krimskrams-Kiste/)
  assert.equal(
    notes(3, { strips: 2 }).find((n) => n.id === 'nachhilfe').strips,
    4,
  )
})
