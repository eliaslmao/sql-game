import { siteOf } from './district.js'
import { coin } from './coin.js'
import { article, sourceLink } from './handbook.js'
import { cue, mixer, focusSound } from './sound.js'
import { init, loop, heroes } from './loop.js'
import { teacher } from './teacher.js'
import { breakRoom } from './breaks.js'
import { examination } from './exam.js'
import { hunt } from './hunt.js'
import { quests, practiceKey } from './quests.js'
import { theme, stations } from './errands.js'
import {
  finishCase,
  mainXP,
  goalText,
  stepPay,
  level,
  chapterOf,
} from './levels.js'
import { unlocked, specialties } from './skills.js'
import { mapArt, mapView } from './town.js'
import { speaker, stopVoice, voiceClip } from './sound.js'
import { dialogue } from './dialogue.js'
import { office, portrait, face } from './office.js'
import { missions, cast, chapters } from './campaign.js'
import { setup, display } from './seeds.js'
import {
  limitFor,
  freezeLength,
  freezeCharges,
  flowRate,
  mmss,
  timing,
} from './clock.js'
import {
  maxEnergy,
  spend,
  tired,
  drink,
  startSleep,
  sleeping,
  sleepLeft,
  wake,
  cupLimit,
  cupSize,
  COFFEE,
  SLEEP,
} from './energy.js'
import { learn, faded } from './memory.js'
import { attach, learnWords } from './autocomplete.js'
import { items, buyItem, dress } from './wardrobe.js'

const $ = (s) => document.querySelector(s)
const esc = (x) =>
  String(x)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const btn = (a, s, primary = false) =>
  '<button data-a="' +
  a +
  '" class="' +
  (primary ? 'primary' : '') +
  '">' +
  s +
  '</button>'
const row = (...args) => '<div class="row">' + args.join('') + '</div>'
const modal = $('dialog')
const key = 'nachtschicht-1'
const state = {
  done: {},
  draft: {},
  notes: {},
  steps: {},
  help: {},
  hint: {},
  tries: {},
  accepted: false,
  side: {},
  clock: {},
  late: {},
  solution: {},
  free: {},
}
let persistent = true
function warnStorage() {
  persistent = false
  const warning = document.createElement('div')
  warning.id = 'storage-warning'
  warning.setAttribute('role', 'alert')
  warning.textContent =
    'Spielstand nicht verfügbar. Du spielst vorübergehend ohne Speicherung. Vorhandene Daten bleiben erhalten.'
  document.querySelector('header').after(warning)
}
try {
  const raw = localStorage.getItem(key)
  if (raw !== null) {
    const restored = JSON.parse(raw)
    for (const field of Object.keys(state)) {
      if (!(field in restored)) continue
      if (
        !Object.hasOwn(restored, field) ||
        restored[field] === null ||
        typeof restored[field] !== typeof state[field] ||
        Array.isArray(restored[field])
      )
        throw Error('Ungültiger Spielstand')
    }
    if (
      restored.exam &&
      (!Array.isArray(restored.exam.answers) ||
        !Number.isFinite(restored.exam.until))
    )
      throw Error('Ungültige Prüfung')
    Object.assign(state, restored)
  }
} catch {
  warnStorage()
}
function save() {
  if (!persistent) return
  try {
    localStorage.setItem(key, JSON.stringify(state))
  } catch {
    warnStorage()
  }
}
const current = () => missions.find((m) => !state.done[m.id])
let m,
  step,
  task,
  id,
  replay = false,
  token = 0,
  back = null
const completed = () => Object.keys(state.done).length
const target = () => (state.accepted || !current() ? 4 : current().actor)
const arcade = breakRoom({
  state,
  save,
  panel,
  btn,
  row,
  chapter: () => current()?.chapter || 10,
  refresh,
})
const trail = hunt({
  state,
  save,
  refresh,
  panel,
  btn,
  row,
  chapter: () => current()?.chapter || 10,
  cast,
})
const w = init(state, completed())
const lv = () => level(w, completed())

// Task clock: runs while the task (or its help panels) is open.
let clockId = null,
  frozenUntil = 0,
  lastTyping = 0
const clock = {
  start(cid, t, chapter) {
    const c = (state.clock[cid] ??= { used: 0, stops: 0 })
    c.limit = limitFor(t, chapter, w)
    clockId = cid
    frozenUntil = 0
    drawClock()
  },
  stop(cid) {
    const c = state.clock[cid]
    if (clockId === cid) clockId = null
    delete state.clock[cid]
    return timing(c)
  },
  typing() {
    lastTyping = Date.now()
  },
}
function drawClock() {
  const el = $('#timer'),
    c = state.clock[clockId]
  if (!el || !c) return
  const charges = freezeCharges(w)
  el.innerHTML =
    '<div class="clock"><b></b><progress max="' +
    c.limit +
    '"></progress>' +
    (charges
      ? '<button data-a="freeze" type="button">❄ Zeitstopp · ' +
        freezeLength(w) +
        ' s <span></span></button>'
      : '') +
    '<small></small></div>'
  tickClock()
}
function tickClock() {
  const el = $('#timer .clock'),
    c = state.clock[clockId]
  if (!el || !c) return
  const left = c.limit - c.used,
    late = left < 0,
    frozen = Date.now() < frozenUntil
  el.classList.toggle('late', late)
  el.classList.toggle('hurry', !late && left < c.limit * 0.2)
  el.classList.toggle('frozen', frozen)
  el.querySelector('b').textContent =
    (frozen ? '❄ ' : '⏱ ') + (late ? '+' + mmss(-left) : mmss(left))
  el.querySelector('progress').value = Math.max(0, left)
  el.querySelector('small').textContent = late
    ? 'Über der Zeit: Du kannst weiterlösen, bekommst aber keine XP und keinen Zeitbonus.'
    : left >= c.limit * 0.2
      ? 'Mit mindestens 20 % Restzeit gibt es einen Zeitbonus.'
      : 'Gleich vorbei. Ohne Zeitbonus, aber noch mit XP.'
  const stop = el.querySelector('[data-a=freeze]')
  if (stop) {
    const rest = freezeCharges(w) - c.stops
    stop.querySelector('span').textContent = '· ' + rest + '×'
    stop.disabled = rest <= 0 || frozen || late
  }
}
let lastInput = Date.now(),
  lastTick = Date.now(),
  ticks = 0
for (const type of ['keydown', 'pointerdown'])
  addEventListener(type, () => (lastInput = Date.now()), true)
setInterval(() => {
  const now = Date.now(),
    dt = Math.min(5, (now - lastTick) / 1000),
    visible = document.visibilityState === 'visible'
  lastTick = now
  if (sleeping(w)) {
    if (now >= w.sleepUntil) wakeUp()
    else sleepTick()
  } else if (visible && now - lastInput < 120000 && !examMode.running())
    spend(w, dt / 60)
  const c = state.clock[clockId]
  if (c && visible && modal.open) {
    if (now >= frozenUntil) {
      const before = c.used
      c.used += dt * flowRate(w, now - lastTyping < 1500)
      if (before <= c.limit && c.used > c.limit) cue('retry')
    }
    tickClock()
  }
  hud()
  if (++ticks % 10 === 0) save()
}, 1000)

const tutor = teacher({
  w,
  panel,
  btn,
  row,
  esc,
  save,
  returnTo: (fn) => {
    back = fn
  },
})
function offer(t, go, resume = false) {
  hide()
  talkBox.open({
    name: cast[t.who],
    role: roles[t.who] + ' · ' + (t.role || 'Fehlersuche'),
    face: face(cast[t.who]),
    text: t.line,
    choices: [
      [resume ? 'Fortsetzen' : 'Ich helfe dir', go],
      ['Andere Aufgabe', () => logbook.board()],
      ['Später', 'close'],
    ],
  })
}
const play = loop({
  offer,
  w,
  save,
  refresh,
  close,
  panel,
  show,
  row,
  btn,
  esc,
  grade,
  schema,
  table,
  tutor,
  lv,
  clock,
  tiredPanel,
})
const logbook = quests({
  state,
  w,
  completed,
  current,
  panel,
  row,
  btn,
  esc,
  briefing,
  work,
  save,
  refresh,
  tiredPanel,
  clock,
  offer,
})
let request = null
const pause = office($('canvas'), interact, () => ({
  world: w,
  request,
  mainSite: current() && logbook.canStart() ? theme(current().id).site : -1,
  target:
    !w.scene && trail.active()
      ? -1
      : w.scene ||
          !logbook.canStart() ||
          (current() && theme(current().id).site !== 0)
        ? 4
        : target(),
  done: completed(),
  films: arcade.films(),
  side: state.side,
}))
const roles = ['Empfang', 'Produktion', 'Technik', 'Finanzen']
const talkBox = dialogue({ root: $('main'), pause, voice: voiceClip, cue })
$('#mini').innerHTML = mapArt() + '<i class="here"></i><b>Karte</b>'
$('#wallet').innerHTML =
  '<i aria-hidden="true">◆</i><span id="wp"></span><span class="coins">' +
  coin +
  '<span id="coins"></span></span><b>Skilltree</b>'
function hud() {
  const max = maxEnergy(w)
  const energy = $('#energy')
  const status = tired(w)
    ? 'Erschöpft'
    : w.energy < 5
      ? 'Wenig Energie'
      : w.energy < max / 2
        ? 'Etwas müde'
        : 'Ausgeruht'
  energy.style.setProperty('--fill', (100 * w.energy) / max + '%')
  energy.setAttribute('aria-label', 'Energie · ' + status)
  $('#energyInfo').innerHTML =
    '<b>' +
    status +
    '</b><br>Im Bett zu Hause kannst du dich erholen. ' +
    (w.skills.coffee
      ? 'Kaffee gibt dir einen Energieschub.'
      : 'Kaffee schaltest du im Skilltree frei.')
  energy.classList.toggle('low', !sleeping(w) && w.energy < 5)
  $('#wp').textContent = w.cash + ' WP'
  $('#coins').textContent = w.coins
  $('#wallet').setAttribute(
    'aria-label',
    'Skilltree · ' + w.cash + ' Wissenspunkte · ' + w.coins + ' Münzen',
  )
}
function refresh() {
  request = logbook.suggestion(true)
  $('#quest').classList.toggle('outdoors', w.scene === 1)
  $('#quest').innerHTML = logbook.footer()
  hud()
  $('#crew').innerHTML = heroes
    .map((name, i) => {
      const known = unlocked(w, i)
      const hint = known
        ? name +
          ' · ' +
          specialties[i] +
          ' · Stufe ' +
          (1 + Math.floor(w.xp[i] / 3))
        : 'Gesperrte Rolle · Crew öffnen'
      return (
        '<button data-a="' +
        (known ? 'pick-' : 'locked-') +
        i +
        '" aria-pressed="' +
        (i === w.hero) +
        '" title="' +
        hint +
        '" aria-label="' +
        hint +
        '">' +
        (known ? portrait(i) : '?') +
        '</button>'
      )
    })
    .join('')
  if (!w.scene && trail.active()) {
    $('#quest').innerHTML =
      btn(
        'clue',
        '<small>Fundbüro · ' +
          trail.stars() +
          '/10 ★</small><span>Spur ' +
          (state.side.stage + 1) +
          ' von 3</span>',
      ) +
      '<button data-a="stoptrail" aria-label="Suche beenden" title="Suche beenden">×</button>'
    return
  }
}
function show(title, html, wide = false) {
  talkBox.end(false, true)
  stopVoice()
  token++
  pause(true)
  focusSound(wide)
  modal.className = wide ? 'wide' : ''
  modal.innerHTML =
    '<div class="bar">' +
    title +
    (wide ? btn('audio', 'Ton') : '') +
    btn('close', '×') +
    '</div>' +
    html
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
function panel(title, body) {
  show(title, '<div class="pad">' + body + '</div>')
}
function close() {
  if (examMode.running()) return
  talkBox.end(false, true)
  stopVoice()
  arcade.cancel()
  if (back) {
    const fn = back
    back = null
    fn()
    return
  }
  clockId = null
  if (sleeping(w)) return wakeUp()
  token++
  modal.close()
  focusSound(false)
  pause(false)
  refresh()
  $('canvas').focus({ preventScroll: true })
}
// Closes an open window without the extra steps of close().
function hide() {
  stopVoice()
  arcade.cancel()
  clockId = null
  token++
  if (modal.open) modal.close()
  modal.innerHTML = ''
  focusSound(false)
  refresh()
}
modal.oncancel = (e) => {
  e.preventDefault()
  close()
}
function tiredPanel() {
  panel(
    'Zu müde',
    '<h1>Die Augen fallen dir zu</h1><p>Für einen neuen Auftrag fehlt dir die Energie. Geh nach Hause und leg dich ins Bett: Fünf Minuten Schlaf füllen die Energie ganz auf.' +
      (w.skills.coffee
        ? ' Oder hol dir in Studio 11 einen Kaffee.'
        : ' Im Skilltree kannst du lernen, Kaffee zu machen.') +
      '</p><p class="dim">Laufen geht noch, nur langsamer.</p>' +
      row(btn('close', 'Verstanden', true), btn('tree', 'Skilltree')),
  )
}
function energyPanel() {
  panel(
    'Energie',
    '<h1>Deine Ausdauer</h1><p>Beim Spielen sinkt der gelbe Balken. Laufen und neue Aufträge kosten zusätzliche Energie. Mit leerer Energie kannst du keinen neuen Auftrag annehmen. Einen begonnenen Auftrag darfst du immer fertig machen.</p><p><b>Auffüllen:</b> Zuhause im Bett schlafen (5 Minuten, das Spiel darf dabei geschlossen sein)' +
      (w.skills.coffee
        ? ' oder Kaffee in Studio 11 (' +
          w.cups +
          ' / ' +
          cupLimit(w) +
          ' Tassen).'
        : '. Kaffee schaltest du im Skilltree frei.') +
      '</p><p class="dim">Mehr Ausdauer gibt es im Skilltree unter Energie.</p>' +
      row(btn('tree', 'Skilltree'), btn('close', 'Weiter', true)),
  )
}
function coffeeBar(note = '') {
  panel(
    'Studio 11 · Kaffeeküche',
    '<h1>Kaffeemaschine</h1>' +
      (w.skills.coffee
        ? '<p>Tasse ' +
          w.cups +
          ' / ' +
          cupLimit(w) +
          ' seit dem letzten Schlaf. Eine Tasse gibt ' +
          cupSize(w) +
          ' Minuten und kostet ' +
          COFFEE +
          ' Münzen.' +
          (w.skills.espresso1
            ? ' Mit Espresso hast du danach eine Chance auf +1 WP.'
            : '') +
          '</p>'
        : '<p>Die Maschine ist noch verplombt. Im Skilltree lernst du unter Energie, wie sie funktioniert.</p>') +
      (note ? '<div class="notice">' + note + '</div>' : '') +
      row(
        w.skills.coffee
          ? btn('drink', 'Kaffee trinken · ' + COFFEE + ' ' + coin, true)
          : btn('tree', 'Skilltree'),
        btn('scenes', 'Filmszenen'),
        btn('close', 'Zurück'),
      ),
  )
}
function bed() {
  if (sleeping(w)) return sleepView()
  panel(
    'Zuhause · Bett',
    '<h1>Schlafen</h1><p>Fünf Minuten Schlaf füllen deine Energie ganz auf und stellen die Kaffeekanne wieder bereit. Du kannst das Spiel währenddessen schließen.</p>' +
      row(
        btn('sleep', 'Hinlegen · 5 Minuten', true),
        btn('close', 'Noch nicht'),
      ),
  )
}
function sleepView() {
  hide()
  pause(true)
  $('#dock').inert = true
  $('#rest').hidden = false
  sleepTick()
  $('#rest button').focus({ preventScroll: true })
}
function sleepTick() {
  const left = sleepLeft(w)
  $('#rest time').textContent = mmss(left / 1000)
  $('#rest progress').value = 1 - left / SLEEP
}
function wakeUp() {
  if (!sleeping(w)) return
  wake(w)
  $('#rest').hidden = true
  $('#dock').inert = false
  save()
  close()
}
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sleeping(w)) wakeUp()
})
function closet() {
  const outfit = dress(w)
  const groups = [
    ['coat', 'Jacke'],
    ['hat', 'Kopf'],
    ['pet', 'Begleitung'],
  ]
  panel(
    'Zuhause · Kleiderschrank',
    '<h1>Kleiderschrank</h1><p>' +
      coin +
      ' ' +
      w.coins +
      ' Münzen. Kleidung und Haustiere ändern nur dein Aussehen.</p>' +
      groups
        .map(
          ([slot, title]) =>
            '<h3>' +
            title +
            '</h3><div class="closet">' +
            items
              .filter((i) => i[1] === slot)
              .map(([k, , name, price, color]) => {
                const worn = outfit[slot] === k,
                  have = w.closet[k]
                return (
                  '<button data-a="wear-' +
                  k +
                  '" class="' +
                  (worn ? 'primary' : '') +
                  '" ' +
                  (!have && w.coins < price ? 'disabled' : '') +
                  '>' +
                  (color ? '<i style="background:' + color + '"></i>' : '') +
                  name +
                  '<small>' +
                  (worn
                    ? 'Angezogen'
                    : have
                      ? 'Anziehen'
                      : price + ' ' + coin) +
                  '</small></button>'
                )
              })
              .join('') +
            '</div>',
        )
        .join('') +
      btn('close', 'Fertig', true),
  )
}
function interact(i) {
  if (i === 31) return trail.active() ? trail.clue() : trail.list()
  if (i >= 40) {
    const key = w.scene + '_' + i
    w.plants ??= {}
    const taps = (w.plants[key] = (w.plants[key] || 0) + 1)
    save()
    return talkBox.open({
      name: taps >= 3 ? 'Sir Blatt' : 'Zimmerpflanze',
      role: taps >= 3 ? 'Leitung Photosynthese' : '',
      face: '<span style="font-size:20px">🌱</span>',
      text: [
        'Die Blätter rascheln. War das ein Seufzer?',
        'Ein Blatt tippt ungeduldig an den Topfrand.',
        'Na endlich! Ich warte seit drei Geschäftstagen auf ein Glas Wasser.',
        'Bitte keine Meetings vor Sonnenaufgang. Ich arbeite mit Licht.',
      ][Math.min(3, taps - 1)],
    })
  }
  if (i === 30) {
    if (request?.job) return play.job()
    if (request) return logbook.begin(request.id, request.key)
    return
  }
  if (i === 24) {
    if (w.scene === 1) return play.travel(4, true)
    if (
      current() &&
      logbook.canStart() &&
      theme(current().id).site === siteOf(w.scene)
    )
      return logbook.next()
    if (logbook.suggest() === false) return play.job()
    return
  }
  if (i === 29) return play.job()
  if (i === 32) return play.job(true)
  if (i >= 20)
    return i < 24
      ? play.travel(i - 20, true)
      : [play.tree, play.team, bed, closet][i - 25]()
  if (trail.visit(i)) return
  if (i === 8) return trail.list()
  if (i === 7 || i === 9) {
    const sofa = i === 7
    const lines = sofa
      ? [
          'Zwischen den Kissen knistert etwas. Eine alte Kinokarte für zwei. Auf der Rückseite steht „Reihe 7 gehört uns.“',
          'Ein rotes Band steckt in der Ritze. Ob es jemand vermisst? Frag drüben im Fundbüro nach.',
          'Ich bin für kurze Pausen zuständig. Für den Tiefschlaf ist das Bett zu Hause besser geeignet.',
        ]
      : [
          'Ein grünes Licht blinkt im Takt. Nika hat einen Zettel ans Gehäuse geklebt. „Wenn es summt, arbeitet es.“',
          'Neben der Lüftung steckt ein winziger Schlüssel. Hat den schon jemand im Fundbüro gemeldet?',
          'Eine Nachricht von Nika leuchtet auf. „Die Sicherung ist fertig. Du kannst weiterarbeiten.“',
        ]
    const taps = (w.furniture ??= {})
    const count = taps[i] || 0
    taps[i] = count + 1
    save()
    return talkBox.open({
      name: sofa ? 'Pausensofa' : 'Serverschrank',
      role: sofa ? 'Studio 11' : 'Technik',
      text: lines[count % lines.length],
      face: sofa
        ? '<svg viewBox="0 0 24 20"><path fill="#713e55" d="M3 3h18v6h3v9H0V9h3z"/><path fill="#f58985" d="M4 4h16v6H4zM1 10h3v6H1zm19 0h3v6h-3z"/><path fill="#ca686e" d="M5 11h14v5H5z"/><path fill="#ffda83" d="M6 8h5v5H6z"/></svg>'
        : '<svg viewBox="0 0 20 20"><path fill="#797296" d="M2 0h16v20H2z"/><path stroke="#302745" stroke-width="4" d="M3 4h14M3 10h14M3 16h14"/><path stroke="#83e9b7" stroke-width="2" d="M13 4h3m-3 6h3m-3 6h3"/></svg>',
    })
  }
  const next = current()
  if (i >= 5) return leisure(i)
  if (i < 4) spend(w, 0.5)
  if (i === 4 || next?.actor === i) {
    if (!next || !logbook.canStart() || theme(next.id).site !== siteOf(w.scene))
      return logbook.suggest() === false ? logbook.next() : undefined
    return logbook.next()
  }
  const old = missions
    .filter((x) => x.actor === i && theme(x.id).site === 0 && state.done[x.id])
    .at(-1)
  talkBox.open({
    name: cast[i],
    role: roles[i],
    face: face(cast[i]),
    text: old
      ? old.aftermath
      : [
          'Das Lesegerät spinnt. Schau mal, wie viele da draußen stehen.',
          'Den Saal haben wir gestern verlegt. Heute früh war das Schild schon wieder falsch.',
          'Im Technikraum ist es schön kühl. Den Servern gefällt’s.',
          'Die Kaffeemaschine läuft. Immerhin etwas.',
        ][i],
    voice: old ? old.id + '-aftermath' : null,
    choices: old
      ? [
          ['Üben · ' + theme(old.id).name, 'topic-' + old.id],
          ['Bis später', 'close'],
        ]
      : [],
  })
}
function briefing(a) {
  if (!logbook.canStart()) return logbook.board()
  m = a
  hide()
  talkBox.open({
    name: 'Kapitel ' + m.chapter,
    role: chapters[m.chapter - 1] + ' · ' + stations[theme(m.id).site],
    face: '<svg viewBox="0 0 20 18"><path fill="#f3bd72" d="M1 3h18v12H1z"/><path fill="#493558" d="M0 7h3v4H0zm17 0h3v4h-3zM12 3h1v3h-1zm0 5h1v2h-1zm0 4h1v3h-1zM6 6h2v6H6zM4 8h6v2H4z"/></svg>',
    text: book.scenes[m.id - 1].opening,
    onEnd: () => spokenBriefing(a),
    onCancel: () => {},
  })
}
function spokenBriefing(m) {
  talkBox.open({
    name: cast[m.actor],
    role: roles[m.actor] + ' · Fall ' + m.id + ' · ' + m.title,
    face: face(cast[m.actor]),
    text: m.line,
    voice: m.id + '-line',
    choices: [
      [
        (state.accepted ? 'Weiter am PC' : 'Übernehmen & zum PC') +
          ' · +' +
          mainXP(w, m.id) +
          ' XP',
        'accept',
      ],
      ['Später', 'close'],
    ],
  })
}
function table(columns, values) {
  return (
    '<div class="scroll"><table><thead><tr>' +
    columns.map((h) => '<th>' + esc(h) + '</th>').join('') +
    '</tr></thead><tbody>' +
    values
      .map(
        (v) =>
          '<tr>' +
          v.map((s) => '<td>' + esc(display(s)) + '</td>').join('') +
          '</tr>',
      )
      .join('') +
    '</tbody></table></div><small>' +
    values.length +
    ' Zeilen</small>'
  )
}
function schema(t, v) {
  const seeds = setup(v)
  return t.tables
    .map((name) => {
      const [cols, rows] = seeds[name]
      const headers = cols
        .split(/,\s*(?=\w+\s)/)
        .map((col) => col.split(' ')[0])
      return (
        '<details ' +
        (t.tables.length === 1 ? 'open' : '') +
        ' class="dataset"><summary><b>' +
        esc(name) +
        '</b><span>' +
        headers.map((h) => '<code>' + esc(h) + '</code>').join('') +
        '</span></summary><div class="types">' +
        cols
          .split(/,\s*(?=\w+\s)/)
          .map((c) => '<code>' + esc(c) + '</code>')
          .join('') +
        '</div>' +
        table(
          headers,
          rows.map((r) =>
            r.map((v, i) =>
              v !== null && cols.split(/,\s*(?=\w+\s)/)[i]?.includes(' DATE')
                ? new Date(Math.round(v * 86400000))
                    .toISOString()
                    .slice(0, 16)
                    .replace('T', ' ')
                : v,
            ),
          ),
        ) +
        '</details>'
      )
    })
    .join('')
}
function work(a, index = state.steps[a.id] || 0, repeat = false) {
  replay = repeat
  m = a
  step = index
  task = m.steps[step]
  if (a.id === 85 && a.practice === undefined) {
    if (repeat) return examMode.brief()
    return examMode.open()
  }
  id =
    m.practice !== undefined
      ? practiceKey(m.id, m.practice)
      : (repeat ? 'r' : '') + m.id + '-' + step
  const d = state.draft[id] ?? task.start ?? ''
  const choices = task.choices?.slice().sort((a, b) => a.localeCompare(b, 'de'))
  const editor = choices
    ? '<select id="sql" aria-label="Antwort"><option value="">Antwort wählen …</option>' +
      choices
        .map(
          (s) =>
            '<option ' +
            (d === s ? 'selected' : '') +
            '>' +
            esc(s) +
            '</option>',
        )
        .join('') +
      '</select>'
    : '<textarea id="sql" spellcheck="false" autocorrect="off" autocomplete="off" placeholder="Schreibe hier deine Abfrage …">' +
      esc(d) +
      '</textarea>'
  show(
    stations[theme(m.id).site] +
      '　/　' +
      (m.practice !== undefined
        ? task.bug
          ? 'Kollegen helfen'
          : 'Nebenmission'
        : 'SQL-Werkbank'),
    `<div class="grid"><div>
 <span class="tag">#${m.id} · ${cast[task.bug ? task.who : m.actor]}　/　Teil ${step + 1} von ${m.steps.length}</span>
 <h1>${m.title} ${m.practice === undefined ? speaker(m.id, 'task' + step) : task.source !== undefined ? speaker(m.id, 'task' + task.source) : ''}</h1>${/Ü\d+/.test(book.goals[m.id - 1].refs) ? '<small>Eigene Kursvariante</small>' : ''}${task.bug ? '<p class="talk">„' + esc(task.line) + '“</p>' : ''}<p>${esc(task.prompt)}</p>
 ${m.practice === undefined ? '<details><summary>Die Geschichte bisher</summary><p>' + esc(book.scenes[m.id - 1].opening) + '</p><p>' + esc(m.line) + '</p></details>' : ''}
 <details ${!repeat || task.bug ? 'open' : ''}><summary>Kurz erklärt</summary>${esc(task.lesson)}</details>
 ${row(btn('help', 'Hinweis'), btn('ref', 'Nachschlagen'), w.skills.phone ? btn('teacher', 'Handy · Herr Kern', true) : '<button disabled title="Im Skilltree unter Hilfe freischalten">🔒 Handy</button>')}<div id="hints"></div>
 ${task.tables.length ? '<h3>Schema &amp; Daten</h3>' : ''}${schema(task, +repeat)}
 ${task.trace ? '<div id="sim"></div>' : ''}
 <details><summary>Arbeitsnotizen</summary><textarea id="notes" placeholder="Welche Spur hast du gefunden?">${esc(state.notes[m.id] || '')}</textarea></details>
 </div><div><div id="timer"></div><h3>${choices ? 'Deine Entscheidung' : task.recall ? 'Merkzettel' : task.bug ? 'Abfrage reparieren' : 'SQL-Editor'}</h3>
 ${editor}
 <small class="dim">${choices ? 'Oracle · Verständnisfrage' : 'Oracle-Lernmodus · SQLite mit Oracle-Funktionen · jeder Lauf startet frisch' + (w.skills.tab1 ? ' · Tab ergänzt Namen' : '')}</small>
 ${row(choices || task.recall ? '' : btn('run', '▷ Ausführen'), btn('submit', 'Abgeben ✓', true), btn('reset', 'Zurücksetzen'))}
 <div id="result" aria-live="polite"><div class="notice">${task.recall ? 'Schreibe frei in eigenen Worten.' : choices ? 'Wähle die passende Aussage.' : 'Mit Strg + Enter kannst du deine Abfrage testen. Die Abgabe prüft auch einen zweiten Datensatz.'}</div></div>
 </div></div>`,
    true,
  )
  if (!repeat || m.practice !== undefined)
    clock.start(id, task, chapterOf(m.id))
  else clockId = null
  if (task.trace) trace(0)
  $('#sql').oninput = (e) => {
    state.draft[id] = e.target.value
    clock.typing()
    save()
  }
  $('#notes').oninput = (e) => {
    state.notes[m.id] = e.target.value
    save()
  }
  $('#sql').onkeydown = (e) => {
    if (e.ctrlKey && e.key === 'Enter' && !task.choices && !task.recall)
      run(false)
  }
  attach($('#sql'), w, task, setup(0))
  hints()
}
function trace(i) {
  const lines = task.trace
  const last = i === lines.length - 1
  const [s, cmd] = lines[i]
  $('#sim').innerHTML =
    '<b>Simulation · READ COMMITTED</b>' +
    row(
      ...['A', 'B'].map(
        (a) =>
          '<div class="notice" style="flex:1"><b>Sitzung ' +
          a +
          '</b>' +
          lines
            .slice(0, i + 1)
            .map(([who, c, out], j) =>
              who === a
                ? '<p>' + c + '<br>→ ' + (j === i ? '?' : out) + '</p>'
                : '',
            )
            .join('') +
          '</div>',
      ),
    ) +
    (last
      ? 'Jetzt den letzten Schritt vorhersagen.'
      : btn('sim-' + (i + 1), 'Sitzung ' + s + ' ausführen'))
  $('[data-a="submit"]').disabled = !last
}
// Hints are bought with coins once the skill is unlocked.
const tiers = [
  ['think', 'Denkfrage', 10],
  ['schema', 'Schema-Tipp', 20],
  ['example', 'Beispiel', 40],
]
const SOLUTION = 80
const price = (base) =>
  Math.round(base * (w.skills.sale2 ? 0.6 : w.skills.sale1 ? 0.8 : 1))
const voucherKey = () =>
  m.practice !== undefined ? id : 'case' + m.id + (replay ? 'r' : '')
const voucher = () =>
  !!(m.practice !== undefined ? w.skills.vside : w.skills.vmain) &&
  !state.free[voucherKey()]
function hints() {
  const n = state.hint[id] || 0
  const [first, second] = task.hint.split('?')
  const b = $('[data-a="help"]')
  if (n >= 3) b.hidden = true
  else {
    const [skill, name, base] = tiers[n]
    b.hidden = false
    b.disabled = !w.skills[skill] || (!voucher() && w.coins < price(base))
    b.innerHTML = !w.skills[skill]
      ? '🔒 ' + name
      : name + ' · ' + (voucher() ? 'Gutschein' : price(base) + ' ' + coin)
    b.title = !w.skills[skill] ? 'Im Skilltree unter Hilfe freischalten' : ''
  }
  $('#hints').innerHTML =
    (n
      ? '<div class="notice">' +
        esc(first) +
        (second ? '?' : '') +
        (n > 1 ? esc(second || '') : '') +
        (n > 2 ? '<pre>' + esc(task.example) + '</pre>' : '') +
        '</div>'
      : '') +
    (state.solution[id]
      ? '<pre>' + esc(task.answer) + '</pre>'
      : w.skills.solution && state.tries[id]
        ? btn('answer', 'Musterlösung · ' + price(SOLUTION) + ' ' + coin)
        : '')
}
const url = URL.createObjectURL(
  new Blob([window.workerSource], { type: 'text/javascript' }),
)
function grade(data) {
  return new Promise((resolve) => {
    const w = new Worker(url)
    const finish = (r) => {
      clearTimeout(timer)
      w.terminate()
      resolve(r)
    }
    const timer = setTimeout(
      () => finish({ error: 'Zeitlimit. Prüfe Joins und Rekursion.' }),
      4500,
    )
    w.onmessage = (e) => finish(e.data)
    w.onerror = (e) =>
      finish({ error: e.message || 'Die Datenbank konnte nicht starten.' })
    w.postMessage(data)
  })
}
function message(error) {
  const tips = [
    [
      /no such column/i,
      'Vergleiche die Spalte mit dem Schema. Textwerte gehören in einfache Hochkommas.',
    ],
    [
      /no such table/i,
      'Prüfe den Namen hinter FROM, JOIN oder INTO. Nur die angezeigten Tabellen sind geladen.',
    ],
    [
      /ambiguous column/i,
      'Mehrere Tabellen haben diese Spalte. Setze den Tabellenalias und einen Punkt davor.',
    ],
    [
      /syntax error|incomplete input/i,
      'Kontrolliere Kommata, Klammern und die Reihenfolge der Klauseln.',
    ],
    [
      /foreign key/i,
      'Der Verweis braucht einen passenden Elternsatz. Prüfe die Reihenfolge deiner Änderungen.',
    ],
    [
      /unique constraint/i,
      'Dieser Schlüssel ist schon vergeben. Prüfe die vorhandenen Zeilen.',
    ],
    [
      /check constraint/i,
      'Mindestens ein Wert verletzt die erlaubte Bedingung.',
    ],
    [
      /no such function/i,
      'Prüfe den Funktionsnamen. Der lokale Oracle-Lernmodus unterstützt nur einen Teil des Dialekts.',
    ],
  ]
  const tip = tips.find(([pattern]) => pattern.test(error))
  return tip ? tip[1] + ' (' + error + ')' : error
}
async function run(submit) {
  const input = $('#sql').value
  const stamp = ++token
  $('#result').textContent = 'Prüfe …'
  const res = await grade({ task, input, submit, variant: +replay })
  if (stamp !== token) return
  if (submit && !res.ok) cue('retry')
  if (input.trim()) {
    state.tries[id] = true
    save()
    hints()
  }
  if (res.ok && task.recall)
    return panel(
      'Selbstkontrolle',
      '<h1>Stichwörter vollständig</h1><p>Vergleiche deine Erklärungen mit dem Beispiel. Die App hat nur die Begriffe geprüft.</p><pre>' +
        esc(input) +
        '</pre><pre>' +
        esc(task.answer) +
        '</pre>' +
        row(btn('compare', 'Verglichen', true), btn('revise', 'Überarbeiten')),
    )
  if (res.ok && m.practice === undefined && !replay && !task.choices)
    learnWords(w, input)
  if (res.ok) return resolveStep(res.result)
  if (res.ok === false && !res.reason)
    res.reason = 'Überlege noch einmal, welche Regel hier gilt.'
  const result = res.result ? table(res.result.columns, res.result.values) : ''
  $('#result').innerHTML =
    (res.error
      ? '<div class="error"><b>SQL-Fehler</b> · ' +
        esc(message(res.error)) +
        '</div>'
      : res.reason
        ? '<div class="error"><b>Noch nicht gelöst</b> · ' +
          esc(res.reason) +
          '</div>'
        : '<div class="ok">Ausgeführt · Bereit zur Abgabe</div>') + result
}
function resolveStep(result) {
  cue('pass')
  const evidence = result
    ? '<details><summary>Geprüftes Ergebnis · ' +
      result.values.length +
      ' Zeilen</summary>' +
      table(result.columns, result.values) +
      '</details>'
    : ''
  if (m.practice !== undefined) return logbook.resolve(m, evidence)
  let earned = ''
  if (!replay && m.id !== 85) {
    const time = clock.stop(id)
    state.late[m.id + '-' + step] = time.late
    const coins = stepPay(w, time)
    earned =
      '<p class="pay">' +
      coin +
      ' +' +
      coins +
      ' Münzen' +
      (time.late
        ? ' · über der Zeit: Dieser Teil zählt nicht für die XP.'
        : time.fast
          ? ' · Zeitbonus' +
            (w.skills.serie1 && w.streak > 1 ? ' · Serie ' + w.streak : '')
          : '') +
      '</p>'
  } else clockId = null
  if (step + 1 < m.steps.length) {
    if (!replay) state.steps[m.id] = step + 1
    save()
    refresh()
    panel(
      'Teil erledigt',
      (task.lessonAfter ? '<p>' + task.lessonAfter + '</p>' : '') +
        '<h2>' +
        (m.id === 1 && step === 0 && !replay
          ? 'Gefunden! Mira Maier, Termin 11, Aula.'
          : 'Das stimmt.') +
        '</h2>' +
        earned +
        evidence +
        '<p>' +
        speaker(m.id, 'task' + (step + 1)) +
        esc(m.steps[step + 1].prompt) +
        '</p>' +
        btn('continue', 'Weiter', true),
    )
    return
  }
  const helped = m.steps.some(
    (_, i) => state.help[(replay ? 'r' : '') + m.id + '-' + i],
  )
  const first = !state.done[m.id]
  if (first || !helped)
    state.done[m.id] = helped ? 'Mit Hilfe' : 'Selbstständig'
  let gain = null
  if (first) {
    state.accepted = false
    const inTime = m.steps.filter((_, i) => !state.late[m.id + '-' + i]).length
    gain = finishCase(w, m.id, inTime / m.steps.length)
    learn(w, m.id)
    m.steps.forEach((_, i) => delete state.late[m.id + '-' + i])
    delete state.free['case' + m.id]
  }
  delete state.steps[m.id]
  save()
  refresh()
  if (first && m.id === 86) return credits()
  const handed = m
  const summary = () =>
    panel(
      cast[handed.actor] + ' · Übergabe',
      '<span class="tag">' +
        (gain ? '+' + gain.xp + ' XP · ◆ +' + gain.wp + ' WP' : 'Wiederholt') +
        ' · ' +
        state.done[handed.id] +
        '</span><h1>' +
        handed.title +
        '</h1>' +
        handoff(handed) +
        earned +
        (gain && gain.xp < mainXP(w, handed.id)
          ? '<p class="dim">Ein Teil war über der Zeit und bringt keine XP. Im Skilltree unter Zeit bekommst du mehr Luft.</p>'
          : '') +
        evidence +
        '<p>' +
        goalText(w, completed()) +
        (first && !logbook.canStart()
          ? ' · Wähle eine Nebenmission. Jede Lösung in der Zeit bringt XP und Münzen.'
          : '') +
        '</p>' +
        row(
          btn(
            'topic-' + handed.id,
            'Üben · ' + theme(handed.id).name,
            !logbook.canStart(),
          ),
          btn('board', 'Themen vor Ort'),
          current() && logbook.canStart()
            ? btn('next', 'Nächster Auftrag', true)
            : '',
          btn('close', 'Schließen'),
        ),
    )
  hide()
  talkBox.open({
    name: cast[handed.actor],
    role: roles[handed.actor] + ' · Übergabe · ' + handed.title,
    face: face(cast[handed.actor]),
    text: handed.aftermath,
    voice: handed.id + '-aftermath',
    onEnd: summary,
  })
}
function handoff(a) {
  const next = missions[a.id]
  return (
    '<div class="handoff"><p>' +
    esc(book.scenes[a.id - 1].closing) +
    '</p>' +
    (next
      ? '<b>Weiter bei ' +
        cast[next.actor] +
        ' · ' +
        stations[theme(next.id).site] +
        ' · ' +
        esc(next.title) +
        '</b>'
      : '') +
    '</div>'
  )
}
function storyPage(id) {
  const a = missions[id - 1]
  if (!a || !state.done[id]) return
  const scene = book.scenes[id - 1]
  panel(
    'Schichtbuch · Die Karte mit dem Knick',
    '<article class="storypage"><small>Kapitel ' +
      a.chapter +
      ' · ' +
      chapters[a.chapter - 1] +
      '　/　' +
      stations[theme(id).site] +
      '</small><h1>' +
      id +
      ' · ' +
      esc(a.title) +
      '</h1><p>' +
      esc(scene.opening) +
      '</p><blockquote>' +
      speaker(id, 'line') +
      ' <b>' +
      cast[a.actor] +
      '</b> „' +
      esc(a.line) +
      '“</blockquote><p>' +
      speaker(id, 'aftermath') +
      ' ' +
      esc(a.aftermath) +
      '</p>' +
      handoff(a) +
      '</article>' +
      row(
        id > 1 && state.done[id - 1] ? btn('page-' + (id - 1), '← Zurück') : '',
        btn('journal', 'Falljournal'),
        state.done[id + 1] ? btn('page-' + (id + 1), 'Weiter →', true) : '',
      ),
  )
}
function credits() {
  panel(
    'Studio 11 · Abspann',
    '<span class="tag">Schicht abgeschlossen · 86 / 86</span><h1>Die erste Vorstellung</h1><p class="talk">' +
      speaker(86, 'aftermath') +
      missions[85].aftermath +
      '</p>' +
      handoff(missions[85]) +
      '<p>' +
      '</p><p><b>Schichtleitung · Elias</b><br>Empfang · Juna　 Produktion · Milo<br>Technik · Nika　 Abrechnung · Ari</p><p>' +
      Object.values(state.done).filter((v) => v === 'Selbstständig').length +
      ' Ziele selbstständig gelöst · ' +
      arcade.films() +
      ' / 10 Filmszenen · ' +
      arcade.won() +
      ' / 120 Spiele · ' +
      trail.stars() +
      ' / 10 Funde</p><p>' +
      (state.side.film9 === 1
        ? 'Morgen um zehn öffnet ihr gemeinsam.'
        : state.side.film9 === 2
          ? 'Der Messingschlüssel wartet auf die nächste Schicht.'
          : 'In der Kaffeeküche wartet noch eine Filmrolle.') +
      '</p>' +
      row(
        btn('close', 'Im Büro bleiben', true),
        btn('arcade', 'Pausenraum'),
        btn('journal', 'Fälle wiederholen'),
      ),
  )
}
function journal() {
  panel(
    'Falljournal · ' + completed() + ' / 86',
    '<h1>Deine Schicht</h1>' +
      (completed()
        ? row(
            btn('page-1', 'Schichtbuch lesen', true),
            btn('page-' + completed(), 'Letzte Seite'),
          )
        : '') +
      (state.done[86] ? btn('credits', 'Abspann') : '') +
      (state.exam?.results ? btn('exam-report', 'Prüfungsbericht') : '') +
      missions
        .filter((a) => state.done[a.id])
        .reverse()
        .map(
          (a) =>
            '<details><summary>' +
            a.title +
            ' · ' +
            state.done[a.id] +
            (faded(w, a.id) ? ' · ◌ verblasst' : '') +
            '</summary>' +
            speaker(a.id, 'aftermath') +
            a.aftermath +
            '<p>' +
            esc(state.notes[a.id] || '') +
            '</p>' +
            btn('page-' + a.id, 'Im Schichtbuch lesen') +
            btn('replay-' + a.id, 'Fall wiederholen · ohne XP') +
            btn(
              'topic-' + a.id,
              'Nebenmissionen · ' + stations[theme(a.id).site],
            ) +
            '</details>',
        )
        .join('') +
      (current() ? btn('next', 'Aktuell · ' + current().title, true) : ''),
  )
}
function reference(n) {
  const a = missions[n - 1]
  panel(
    'SQL-Lexikon',
    article(n, book, esc) +
      '<aside class="reading">Fall ' +
      n +
      ' · ' +
      esc(a.title) +
      ' · ' +
      (state.done[n] || 'Offen') +
      (faded(w, n) ? ' · Auffrischen' : '') +
      '</aside>' +
      row(
        btn('close', back ? 'Zurück zur Aufgabe' : 'Schließen'),
        btn('book', 'Alle Artikel'),
        !back && state.done[n]
          ? btn('replay-' + n, 'Wiederholen') +
              btn('topic-' + n, 'Üben · ' + stations[theme(n).site])
          : !back && current()?.id === n
            ? btn('next', 'Zum Fall')
            : '',
      ),
  )
}
function plan() {
  panel(
    'SQL-Lexikon · ' + completed() + ' von 86 Fällen',
    '<input class="findtopic" id="lookup" type="search" placeholder="Artikel suchen, z. B. WHERE, JOIN, Datum …" aria-label="Artikel suchen">' +
      chapters
        .map(
          (name, i) =>
            '<details class="chapter" ' +
            (i === current()?.chapter - 1 ? 'open' : '') +
            '><summary>' +
            (i + 1) +
            ' · ' +
            name +
            '</summary>' +
            book.goals
              .filter(
                (g) => missions.find((a) => a.id === g.id)?.chapter === i + 1,
              )
              .map((g) =>
                btn(
                  'goal-' + g.id,
                  (state.done[g.id]
                    ? (faded(w, g.id) ? '◌ ' : '✓ ') + state.done[g.id] + ' · '
                    : '') +
                    g.id +
                    ' · ' +
                    esc(theme(g.id).name),
                ).replace('class=""', 'class="entry"'),
              )
              .join('') +
            '</details>',
        )
        .join('') +
      '<p class="dim">◌ markiert verblasste Themen. Eine Nebenmission dazu frischt sie auf und bringt +2 WP.</p>' +
      '<details><summary>Alle 18 Quellen</summary>' +
      book.links.map((l) => sourceLink(l, esc)).join('') +
      '</details>' +
      (back ? btn('close', 'Zurück zur Aufgabe', true) : ''),
  )
  const input = $('#lookup')
  input.oninput = () => {
    const q = input.value.toLowerCase().trim()
    for (const chapter of modal.querySelectorAll('.chapter')) {
      const items = [...chapter.querySelectorAll('button')]
      for (const b of items) {
        const i = +b.dataset.a.split('-')[1] - 1
        b.hidden = !(
          b.textContent +
          ' ' +
          book.goals[i].title +
          ' ' +
          missions[i].steps.map((t) => t.lesson).join(' ')
        )
          .toLowerCase()
          .includes(q)
      }
      chapter.hidden = items.every((b) => b.hidden)
      chapter.open =
        !!q ||
        chapter.contains(
          modal.querySelector('[data-a="goal-' + current()?.id + '"]'),
        )
    }
  }
}
function leisure(i) {
  if (i === 5) arcade.home()
  else coffeeBar()
}
document.addEventListener('click', (e) => {
  const action = e.target.closest('[data-a]')?.dataset.a
  if (!action) return
  const [a, n] = action.split('-')

  switch (a) {
    case 'close':
      close()
      break
    case 'sim':
      trace(+n)
      break
    case 'local':
      panel(
        'Zeichen auf der Karte',
        `<div class="questkey">
      <section><i class="mainmark">!</i><div><h2>Hauptmission</h2>Hier geht die Geschichte weiter. Ein neuer Fall bringt bis zu ${mainXP(w, current()?.id || 1)} XP, einen Wissenspunkt ◆ und pro Teil mindestens 50 Münzen.</div></section>
      <section><i class="sidemark">★</i><div><h2>Nebenmission</h2>Sprich die Figur an oder nutze den Arbeitsplatz. Übungen bringen in der Zeit XP, dazu Münzen und die Chance auf ◆. Fürs nächste Level brauchst du mindestens eine Übung nach dem Hauptfall. Rollenaufträge und SELECT-Training bringen Münzen und Rollenfortschritt. Sie zählen nicht fürs nächste Level.</div></section>
      <section><i>✧</i><div><h2>Fundbüro</h2>Folge in Studio 11 dem Teppich nach links. An der Theke startest du eine Suche. Finde zwei Spuren und übergib den Gegenstand für einen Sammelstern.</div></section></div>` +
          btn('close', 'Verstanden', true),
      )
      break
    case 'place':
      logbook.board(+n)
      break
    case 'board':
      logbook.board()
      break
    case 'topic':
      logbook.topic(+n)
      break
    case 'side':
      logbook.begin(+n, action.split('-')[2])
      break
    case 'next':
      logbook.next()
      break
    case 'accept':
      if (!state.accepted) {
        if (tired(w)) return tiredPanel()
        spend(w, 1)
      }
      state.accepted = true
      save()
      refresh()
      work(m)
      break
    case 'compare':
      resolveStep()
      break
    case 'revise':
      work(m, step, replay)
      break
    case 'run':
    case 'submit':
      run(a === 'submit')
      break
    case 'reset':
      state.draft[id] = task.start || ''
      save()
      work(m, step, replay)
      break
    case 'continue':
      work(m, step + 1, replay)
      break
    case 'help': {
      const k = state.hint[id] || 0
      if (k >= 3 || !w.skills[tiers[k][0]]) break
      if (voucher()) state.free[voucherKey()] = true
      else if (w.coins >= price(tiers[k][2])) w.coins -= price(tiers[k][2])
      else break
      state.hint[id] = k + 1
      state.help[id] = Math.max(state.help[id] || 0, k + 1)
      cue('coin')
      save()
      hud()
      hints()
      break
    }
    case 'answer':
      if (
        !state.solution[id] &&
        w.skills.solution &&
        state.tries[id] &&
        w.coins >= price(SOLUTION)
      ) {
        w.coins -= price(SOLUTION)
        state.solution[id] = true
        state.help[id] = Math.max(1, state.help[id] || 0)
        save()
        hud()
      }
      hints()
      break
    case 'freeze': {
      const c = state.clock[clockId]
      if (c && c.stops < freezeCharges(w) && c.used <= c.limit) {
        c.stops++
        frozenUntil = Date.now() + freezeLength(w) * 1000
        cue('tap')
        tickClock()
      }
      break
    }
    case 'ref':
      state.help[id] = Math.max(1, state.help[id] || 0)
      save()
      back = () => work(m, step, replay)
      reference(m.id)
      break
    case 'goal':
      reference(+n)
      break
    case 'book':
      plan()
      break
    case 'journal':
      journal()
      break
    case 'replay': {
      const repeat = missions.find((a) => a.id === +n)
      const site = theme(+n).site
      if (siteOf(w.scene) !== site)
        return panel(
          'Unterwegs',
          '<h2>Dieser Fall spielt in ' +
            stations[site] +
            '</h2><p>Geh zu Fuß dorthin und öffne ihn dann im Falljournal.</p>' +
            row(btn('map', 'Karte'), btn('close', 'Los geht’s', true)),
        )
      repeat.steps.forEach((s, i) => {
        const k = 'r' + n + '-' + i
        for (const field of ['help', 'hint', 'tries', 'draft', 'solution'])
          delete state[field][k]
      })
      delete state.free['case' + n + 'r']
      save()
      work(repeat, 0, true)
      break
    }
    case 'arcade':
      arcade.home()
      break
    case 'page':
      storyPage(+n)
      break
    case 'credits':
      credits()
      break
    case 'exam-report':
      examMode.report()
      break
    case 'teacher':
      if (!w.skills.phone) break
      state.help[id] = Math.max(1, state.help[id] || 0)
      save()
      tutor(task, $('#sql').value, id, () => work(m, step, replay))
      break
    case 'energy':
      energyPanel()
      break
    case 'drink': {
      const note = drink(w)
      if (!note) {
        cue('coin')
        save()
        hud()
      }
      coffeeBar(note || 'Ahh. Du fühlst dich wieder wacher.')
      break
    }
    case 'scenes':
      arcade.coffee()
      break
    case 'sleep':
      if (w.scene !== 2) return
      if (!sleeping(w)) startSleep(w)
      save()
      hud()
      sleepView()
      break
    case 'wake':
      wakeUp()
      break
    case 'wear':
      if (buyItem(w, action.slice(5))) {
        cue('coin')
        save()
        hud()
      }
      closet()
      break
    case 'full':
      if (document.fullscreenElement) document.exitFullscreen()
      else
        document.documentElement
          .requestFullscreen()
          .catch(() => panel('Vollbild', 'Nutze F11 für das Browser-Vollbild.'))
      close()
      break
    case 'audio':
      mixer()
      break
    case 'map':
      panel(
        'Stadtplan',
        mapView(
          current() && logbook.canStart() ? theme(current().id).site : -1,
        ) + logbook.mapLegend(),
      )
      break
    case 'wallet':
    case 'skills':
      play.tree()
      break
    case 'pick':
      if (unlocked(w, +n)) {
        w.hero = +n
        save()
        refresh()
        cue('tap')
        $('canvas').focus({ preventScroll: true })
      }
      break
    case 'menu':
      panel(
        'Nachtschicht · ' + heroes[w.hero],
        row(
          btn('audio', 'Ton & Musik'),
          btn(
            'full',
            document.fullscreenElement ? 'Vollbild verlassen' : 'Vollbild',
          ),
        ) +
          '<h3>Schicht</h3>' +
          row(
            btn('journal', 'Falljournal'),
            btn('book', 'SQL-Lexikon'),
            btn('map', 'Karte'),
            btn('arcade', 'Pause'),
            btn('hunt', 'Fundbüro'),
            btn('info', 'Spielhilfe'),
          ),
      )
      break
    case 'info':
      panel(
        'Studio 11',
        '<h1>Nachtschicht</h1><p>Du bist neu im Veranstaltungsteam. Sprich mit der Person unter dem Ausrufezeichen, übernimm den Fall und untersuche am PC die Daten. Jeder neue Hauptfall bringt XP, einen Wissenspunkt (◆) und pro Teil 50 Münzen (' +
          coin +
          '). Für das nächste Level brauchst du etwas mehr XP als für das letzte und mindestens eine Nebenmission nach dem Fall.</p><p><b>Zeit:</b> Jede Aufgabe hat ein Zeitlimit. Mit mindestens 20 % Restzeit gibt es einen Zeitbonus. Über der Zeit löst du trotzdem, bekommst aber keine XP. <b>Energie:</b> Sie sinkt beim Spielen. Zuhause im Bett füllst du sie in fünf Minuten wieder auf.</p><p><b>Skilltree:</b> Die Raute oben rechts öffnet ihn. Unter Orte baust du Standorte aus. Unter Crew schaltest du Rollen frei. Ziehe den Baum mit der Maus und zoome mit dem Mausrad. Die Prozentanzeige zeigt den ganzen Baum. Wissenspunkte sind selten, Münzen gibt es für alles. Hinweise, Handy, Kaffee und mehr Zeit schaltest du dort frei. Verblasste Themen (◌) bringen bei einer Wiederholung +2 WP.</p><p>Bewege dich mit WASD oder den Pfeiltasten. Es gibt keine Schnellreise: Türen führen auf den Kinoplatz und zu den anderen Orten. Mit E benutzt du ein Ziel in Reichweite. Ein Klick auf eine Figur oder ein Objekt geht gezielt dorthin. Ein blauer Stern kennzeichnet Nebenaufträge. Esc schließt Fenster.</p><p>Deine Entwürfe und dein Fortschritt bleiben in diesem Browser gespeichert.</p>' +
          btn('close', 'Weiterspielen', true),
      )
      break
  }
})
const examMode = examination({
  state,
  save,
  show,
  panel,
  row,
  btn,
  esc,
  grade,
  schema,
  table,
  close,
  review: (n, fn) => {
    back = fn
    reference(n)
  },
  finish: () => {
    m = missions[84]
    task = m.steps.at(-1)
    step = m.steps.length - 1
    replay = !!state.done[85]
    resolveStep()
  },
})
refresh()
save()
if (examMode.running()) examMode.open()
else if (sleeping(w)) {
  if (Date.now() >= w.sleepUntil) {
    wake(w)
    save()
    hud()
  } else sleepView()
}
