import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { cast, missions } from './campaign.js'
import { requestFor, shiftRequest } from './requests.js'
import { topicTasks, openTasks, againTasks, practiceKey } from './quests.js'
import { sceneOf, siteOf, doors } from './district.js'
import { mapView } from './town.js'
import {
  contract,
  drill,
  init,
  nextJob,
  nextDrill,
  jobKey,
  doneJobs,
  DRILLS,
} from './loop.js'
import { need, mainXP, sideXP } from './levels.js'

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
    const all = Array(5).fill(true)
    assert.equal(mapView(site, -1, all).match(/sidemark/g).length, 3)
    // No star where everything is done.
    assert.doesNotMatch(mapView(site), /sidemark/)
  }
  assert.match(mapView(1), /mainmark">!<\/b> Markt/)
})
test('Jede Nebenmission geht einmal, danach nur noch am Foodtruck', () => {
  const state = { done: { 1: 'Selbstständig' } }
  const w = init(state, 1)
  // Far in the future of the fading calendar: the topic is fresh.
  w.memory[1] = { at: 1e6, stage: 0 }
  const total = topicTasks(1).length
  assert.equal(openTasks(w, 1).length, total)
  assert.equal(againTasks(w, 1).length, 0)
  w.runs[practiceKey(1, 0)] = 1
  assert.equal(openTasks(w, 1).length, total - 1)
  assert.deepEqual(
    againTasks(w, 1).map(([k]) => k),
    [0],
  )
  // A faded topic also brings back the steps of its case.
  w.memory[1] = { at: 0, stage: 0 }
  assert.ok(againTasks(w, 1).length > missions[0].steps.length)
})
test('Rollenaufträge und Training wiederholen sich nicht', () => {
  const w = init({ done: {} }, 0)
  for (let hero = 0; hero < 4; hero++)
    for (let b = 0; b < 3; b++) {
      const seen = new Set()
      for (let n; (n = nextJob(w, b, hero)) !== undefined;) {
        assert.ok(!seen.has(contract(b, n, hero).prompt))
        seen.add(contract(b, n, hero).prompt)
        w.did[jobKey(b, hero, n)] = true
      }
      // Colleagues have the same three jobs everywhere.
      assert.equal(seen.size, hero ? (b ? 0 : 3) : b ? 3 : 4)
    }
  assert.equal(doneJobs(w).length, 10 + 9)
  w.drills = DRILLS
  assert.equal(nextDrill(w), undefined)
  assert.equal(new Set([0, 1, 2, 3, 4].map((n) => drill(n).prompt)).size, 5)
  // Old saves keep what was surely done.
  const old = init(
    {
      done: {},
      world: { ...w, did: undefined, rep: [2, 0, 5], stories: [3, 0, 1, 0] },
    },
    0,
  )
  assert.equal(nextJob(old, 0, 0), 2)
  assert.equal(nextJob(old, 1, 0), 0)
  assert.equal(nextJob(old, 2, 0), undefined)
  assert.equal(nextJob(old, 0, 2), 1)
})
test('Einmalige Nebenmissionen reichen für jedes Level', () => {
  const w = { skills: {} }
  let xp = 0
  for (const m of missions) {
    xp += mainXP(w, m.id) + topicTasks(m.id).length * sideXP(w, m.id)
    assert.ok(xp >= need(m.id), 'Fall ' + m.id)
  }
})
