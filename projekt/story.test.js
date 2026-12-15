import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { cast, missions } from './campaign.js'
import { requestFor, shiftRequest } from './requests.js'
import { topicTasks } from './quests.js'
import { sceneOf, siteOf, doors } from './district.js'
import { mapView } from './town.js'
import { contract, drill } from './loop.js'

test('Schichtbuch und kurze Gespräche für sämtliche Übungen', () => {
  const text = readFileSync(new URL('./STORYBOOK.md', import.meta.url), 'utf8')
  const pages = Array.from(text.matchAll(/^(\d+)\. (.+?) \| (.+)$/gm))
  assert.equal(pages.length, missions.length)
  for (const m of missions) {
    const [, id, before, after] = pages[m.id - 1]
    assert.equal(+id, m.id)
    assert.ok(before.length > 45 && after.length > 30, 'Fall ' + id)
    for (const [k, t] of topicTasks(m.id)) {
      const message = requestFor(m, t)
      assert.ok(cast[message.who], id + '/' + k)
      assert.ok(
        message.line?.length > 15 && !message.line.includes('undefined'),
        id + '/' + k,
      )
    }
  }
})
test('Alle Rollen und Übungen am Stand haben eine Ansprechperson', () => {
  for (let n = 0; n < 12; n++) {
    for (let branch = 0; branch < 3; branch++)
      for (let hero = 0; hero < 4; hero++) {
        const msg = shiftRequest(
          branch,
          n,
          hero,
          false,
          contract(branch, n, hero),
        )
        assert.ok(cast[msg.who] && msg.line && !msg.line.includes('undefined'))
      }
    assert.ok(shiftRequest(1, n, 0, true, drill(n)).line)
  }
})
test('Die Markthalle ist ein eigener Raum. Das Hauptziel hat auf der Karte Vorrang', () => {
  assert.equal(siteOf(1), -1)
  assert.equal(sceneOf(1), 4)
  for (let site = 0; site < 4; site++) {
    const scene = sceneOf(site)
    assert.equal(siteOf(scene), site)
    assert.ok(doors[1].some((d) => d[3] === scene))
    assert.ok(doors[scene].some((d) => d[3] === 1))
    assert.equal(mapView(site).match(/mainmark/g).length, 1)
    assert.equal(mapView(site).match(/sidemark/g).length, 3)
  }
  assert.match(mapView(1), /mainmark">!<\/b> Markt/)
})
