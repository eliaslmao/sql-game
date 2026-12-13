import test from 'node:test'
import assert from 'node:assert/strict'
import { board } from './breaks.js'
for (let kind = 0; kind < 6; kind++) {
  test('Automat ' + kind + ' · 20 lösbare Stufen', () => {
    const boards = new Set()
    for (let n = 0; n < 20; n++) {
      const b = board(kind, n)
      assert.ok(!b.solved())
      if (kind !== 4 && kind !== 3) boards.add(b.render())
      for (const i of b.solution) b.play(i)
      assert.ok(b.solved())
    }
    if (boards.size) assert.equal(boards.size, 20)
  })
}
