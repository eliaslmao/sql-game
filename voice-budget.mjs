// Local estimate only. No account access or synthesis.
import { readFileSync } from 'node:fs'
import { parsers } from 'prettier/plugins/babel'
import { missions, exam, chapters, cast } from './campaign.js'
import { contract } from './loop.js'
import { queue, availableVoices } from './voice-plan.mjs'

// Current dialogue coverage. No source text or keys leave the computer.
if (process.argv.includes('--pending')) {
  const recorded = new Set(Object.values(availableVoices()))
  const priority = [
    ['line', 'aftermath'],
    ['bote', 'erledigt', 'botenaufgabe', 'funk', 'erinnerung', 'hallo', 'weg'],
    ['auftakt', 'ausblick'],
    ['aufgabe', 'sql'],
  ]
  const rank = (q) => {
    const i = priority.findIndex((groups) => groups.includes(q.group))
    return i < 0 ? priority.length : i
  }
  const pending = queue
    .filter((q) => !recorded.has(q.id))
    .sort((a, b) => rank(a) - rank(b))
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(pending))
    process.exit(0)
  }
  for (const group of new Set(queue.map((q) => q.group))) {
    const items = queue.filter((q) => q.group === group)
    const open = items.filter((q) => !recorded.has(q.id))
    console.log(
      group,
      items.length - open.length,
      '/',
      items.length,
      'aufgenommen,',
      open.length,
      'offen',
    )
  }
  const chars = pending.reduce((n, q) => n + q.text.length, 0)
  console.log(
    pending.length,
    'offene Aufnahmen,',
    chars,
    'Zeichen, je nach Kontotarif ca.',
    Math.round(chars * 0.11) + '–' + Math.ceil(chars * 0.5),
    'Credits',
  )
  process.exit(0)
}

const text = (path) => readFileSync(path, 'utf8')
function inventory() {
  const seen = new Set()
  const totals = {}
  function add(group, ...lines) {
    for (const line of lines.flat(Infinity)) {
      if (typeof line !== 'string') continue
      const value = line.trim().replace(/\s+/g, ' ')
      if (!value || seen.has(value)) continue
      seen.add(value)
      totals[group] = (totals[group] || 0) + Array.from(value).length
    }
  }
  return { add, totals }
}
function story(list) {
  const count = inventory()
  for (const m of list) {
    count.add('Dialog', m.line, m.aftermath)
    count.add('Titel', m.title)
    for (const t of m.steps) {
      count.add('Aufgaben', t.prompt, t.choices)
      count.add('Lernen', t.lesson, t.lessonAfter, t.hint, t.requireHint)
    }
  }
  return count
}
function report(name, groups) {
  const n = Object.values(groups).reduce((a, b) => a + b, 0)
  console.log(name, groups, {
    characters: n,
    flash: Math.ceil(n * 0.5),
    multilingual: n,
  })
}
const chaptersOne = missions.filter((m) => m.chapter === 1)
const pilot = story(chaptersOne)
report('Kapitel 1', pilot.totals)
const all = story(missions)
report('Kampagne', all.totals)
const { add } = all
add('Lernplan', chapters, cast)
for (const m of text('LERNPLAN.md')
  .replaceAll('\\', '')
  .matchAll(/\*\*SQL-\d+\*\* (.+?) 〔/g))
  add('Lernplan', m[1])
for (const t of exam) add('Prüfung', t.prompt)
const tasks = [...missions.flatMap((m) => m.steps), ...exam]
// Contract variants repeat after lcm(2, 3, 4, 5) = 60.
for (let b = 0; b < 3; b++)
  for (let h = 0; h < 3; h++)
    for (let n = 0; n < 60; n++) {
      const t = contract(b, n, h)
      add('Nebenaufträge', t.prompt, t.lesson, t.hint)
      tasks.push(t)
    }
for (const t of tasks) add('SQL', t.answer, t.example, t.trace)
// Approximate other UI text from literal fragments. Ignore markup,
// program identifiers, short tokens, and changing runtime values.
function visit(node, group) {
  if (!node || typeof node !== 'object') return
  if (node.type === 'StringLiteral' || node.type === 'TemplateElement') {
    const value = node.type === 'StringLiteral' ? node.value : node.value.cooked
    for (const raw of value
      .replace(/<[^>]*>|^[^<>]*>|<[^<>]*$/g, '\n')
      .split('\n')) {
      const s = raw.trim()
      if (
        s.length < 3 ||
        !/[A-ZÄÖÜäöüß]/.test(s) ||
        !/[a-zäöüß]{2}/.test(s) ||
        /^(SELECT |INSERT |UPDATE |DELETE |https?:|[.#])|[{}\\]|[a-z][A-Z]/.test(
          s,
        )
      )
        continue
      add(group, s)
    }
    return
  }
  for (const [key, child] of Object.entries(node)) {
    if (['loc', 'extra', 'comments', 'tokens'].includes(key)) continue
    if (Array.isArray(child)) child.forEach((c) => visit(c, group))
    else if (child?.type) visit(child, group)
  }
}
for (const name of [
  'game',
  'exam',
  'sound',
  'hunt',
  'breaks',
  'teacher',
  'loop',
  'district',
  'office',
  'engine',
]) {
  let source = text(name + '.js')
  if (name === 'loop')
    source = source.slice(source.indexOf('export function loop('))
  visit(parsers.babel.parse(source, {}).program, 'UI und Nebeninhalte')
}
const { SQL, ...spoken } = all.totals
report('Gesamtes Spiel ohne Code', spoken)
report('Mit SQL und Beispielen', all.totals)
