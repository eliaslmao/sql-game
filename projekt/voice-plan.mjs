import { teacherTips, glossary, replies } from './teacher-lines.js'
import { chains, chainActor, people, radioActor } from './chains.js'
import { PREMIERE, LAST } from './story.js'
import { festivalSpeech } from './voice-festival.mjs'
import {
  plantLines,
  sofaLines,
  rackLines,
  greetings,
  closingText,
} from './office-lines.js'
import { finds, things } from './poke.js'
import { routes } from './hunt.js'
import { scenes as films } from './breaks.js'
// Local inventory only. Repeated lines of the same speaker share a recording.
import { createHash } from 'node:crypto'
import { readFileSync, existsSync } from 'node:fs'
import { missions, cast } from './campaign.js'
import { topicTasks } from './quests.js'
import { requestFor, shiftRequest } from './requests.js'
import { contract, drill, arcs } from './loop.js'

export const scenes = [
  ...readFileSync('STORYBOOK.md', 'utf8').matchAll(/^(\d+)\. (.+?) \| (.+)$/gm),
].map(([, id, opening, closing], i) => {
  if (+id !== i + 1) throw Error('Fehlende Szene vor ' + id)
  return { opening, closing }
})
if (scenes.length !== missions.length) throw Error('Unvollständiges Storybook')

// Keep identifiers in the editor. Spell out symbols for the German voices.
function spoken(text) {
  return text
    .replace(/\bnr\b/gi, 'N R')
    .replace(/\bid\b/gi, 'I D')
    .replace(/\*/g, ' mal ')
    .replace(/_/g, ' Unterstrich ')
    .replace(/VARCHAR2\((\d+)\)/g, 'Varchar zwei, Klammer auf $1 Klammer zu')
    .replace(/CHAR\((\d+)\)/g, 'Char, Klammer auf $1 Klammer zu')
    .replace(/\b([a-z]+)\(([a-z ]+)\)/gi, '$1, Klammer auf $2 Klammer zu')
    .replace(/,([a-z])/gi, ', $1')
    .replace(/\s+/g, ' ')
    .trim()
}

export const queue = []
const ids = new Map()
function add(group, n, actor, line, part) {
  const key = actor + '|' + line
  if (ids.has(key)) {
    if (part) throw Error('Doppelte Hauptaufnahme ' + key)
    return
  }
  const raw =
    actor === 5
      ? line
          .replace('COUNT(*)', 'Count, Klammer auf, Stern, Klammer zu')
          .replace('preis > 2', 'Preis größer als zwei')
          .replace('WHERE nr = 417', 'Where N R gleich vierhundertsiebzehn')
          .replace('% steht', 'Das Prozentzeichen steht')
          .replace('_ für', 'der Unterstrich für')
          .replace("'A%'", 'A Prozent')
      : spoken(line)
  // String references identify errand stops. Numeric references above
  // the premiere are case numbers, including the closing credits.
  const festival = typeof n === 'string' || n > PREMIERE
  const text = festival
    ? festivalSpeech(line)
    : group === 'sql'
      ? raw
          .replace('Buchung 418.', 'Buchung vierhundertachtzehn.')
          .replace('07.03.2026', 'siebten März zweitausendsechsundzwanzig')
          .replace('TO Unterstrich DATE', 'T O, Unterstrich, Date')
          .replace(
            'DD.MM.YYYY',
            'Tag Punkt Monat Punkt Jahr, mit zweistelligem Tag und Monat und vierstelligem Jahr',
          )
          .replace(
            'HH24:MI',
            'Stunde im 24-Stunden-Format, Doppelpunkt, Minute',
          )
          .replaceAll('fk Unterstrich nr', 'F K, Unterstrich, N R')
          .replaceAll(
            'fk Unterstrich id',
            n === 52 ? 'F K, Unterstrich, I D' : 'fk Unterstrich id',
          )
      : raw
  const hash = createHash('sha256')
    .update(key + '|' + text)
    .digest('hex')
    .slice(0, 12)
  const id = part ? n + '-' + part : group + '-' + n + '-' + hash
  ids.set(key, id)
  queue.push({ group, n, id, actor, text, line, festival })
}
const festival = missions.filter((m) => m.id > PREMIERE)
for (const m of festival) {
  for (const part of ['line', 'aftermath'])
    add(part, m.id, m.actor, m[part], part)
}
for (const chain of chains) {
  for (const [index, step] of chain.steps.entries()) {
    const ref = chain.id + '-' + index
    const actor = chainActor(step.who)
    add('bote', ref, actor, step.text)
    if (step.done) add('erledigt', ref, actor, step.done)
    if (step.task) add('botenaufgabe', ref, actor, step.task.prompt)
    add('weg', ref, 4, step.goal)
  }
  add('funk', chain.id, radioActor(chain), chain.radio)
  for (const [name, line] of Object.entries(chain.memory))
    add('erinnerung', chain.id, chainActor(name), line)
}
for (const [name, person] of Object.entries(people))
  if (person.hello)
    add('hallo', name.toLowerCase(), chainActor(name), person.hello)
for (const m of festival)
  for (const [i, t] of m.steps.entries())
    add('aufgabe', m.id, m.actor, t.prompt, 'task' + i)
add('abspann', LAST, 4, closingText)
for (const m of missions) {
  for (const [, t] of topicTasks(m.id)) {
    if (t.source !== undefined) continue
    const { who, line } = requestFor(m, t)
    add('sql', m.id, who, t.prompt)
    if (t.bug) add('hilfe', m.id, who, line)
  }
}
for (const m of missions) {
  const r = requestFor(m, {})
  add('bitte', m.id, r.who, r.line)
}
for (let who = 0; who < 4; who++)
  add('wiederholen', who, who, requestFor({ actor: who }, { source: 0 }).line)
for (const m of missions) {
  const scene = scenes[m.id - 1]
  add('auftakt', m.id, 4, scene.opening)
  add('ausblick', m.id, 4, scene.closing)
}
for (let n = 0; n < 5; n++) {
  const r = shiftRequest(1, n, 0, true, drill(n))
  add('training', n, r.who, r.line)
}
for (let n = 0; n < 60; n++)
  for (let branch = 0; branch < 3; branch++)
    for (let h = 0; h < 4; h++) {
      const r = shiftRequest(branch, n, h, false, contract(branch, n, h))
      add('rolle', branch, r.who, r.line)
    }
for (const [i, line] of greetings.entries()) add('plausch', i, i, line)
for (const [i, line] of [...plantLines, ...sofaLines, ...rackLines].entries())
  add('buero', i, 4, line)
// New lines wait for a recording, marked by a text instead of a number.
for (const [i, line] of [
  ...finds.map((f) => f[1]),
  ...Object.values(things).flatMap((t) => t[2]),
].entries())
  add('krims', String(i), 4, line)
for (const [i, [, name, line, , , end1, end2]] of films.entries()) {
  add('film', i, cast.indexOf(name), line)
  for (const end of [end1, end2]) add('filmende', i, 4, end)
}
for (const [i, route] of routes.entries()) {
  for (const index of [1, 3, 5, 7]) add('fund', i, 4, route[index])
}
for (const [i, [, start, end]] of arcs.entries())
  for (const line of [start, end]) add('bogen', i, 4, line)
for (const [i, line] of [
  ...glossary.map((item) => item[1]),
  ...Object.values(replies),
].entries())
  add('kern', i, 5, line)
for (const [i, line] of teacherTips.entries()) add('lerntipp', i + 1, 5, line)
for (const [i, scene] of films.entries())
  for (const response of scene.slice(3, 5)) add('antwort', i, 4, response)
export function availableVoices() {
  return Object.fromEntries(
    [...ids].filter(([, id]) => existsSync('voices/' + id + '.mp3')),
  )
}
