import {
  plantLines,
  sofaLines,
  rackLines,
  greetings,
  credits as festivalCredits,
  closingText,
} from './office-lines.js'
import { siteOf, names } from './district.js'
import { coin, gem } from './coin.js'
import { article, sourceLink } from './handbook.js'
import { cue, mixer, focusSound } from './sound.js'
import { crate, rummage, things } from './poke.js'
import { pinboard } from './pinboard.js'
import { init, loop, heroes } from './loop.js'
import { teacher } from './teacher.js'
import { breakRoom } from './breaks.js'
import { examination } from './exam.js'
import { hunt } from './hunt.js'
import { quests, practiceKey } from './quests.js'
import { theme, stations } from './errands.js'
import { finishCase, mainXP, stepPay, level, chapterOf } from './levels.js'
import { unlocked, specialties } from './skills.js'
import { mapArt, mapView } from './town.js'
import {
  speaker,
  recorded,
  clipButton,
  stopVoice,
  voiceClip,
  recording,
  autoPlay,
} from './sound.js'
import { dialogue } from './dialogue.js'
import { courier } from './courier.js'
import { office, portrait, face } from './office.js'
import { missions, cast, chapters } from './campaign.js'
import { PREMIERE, LAST, ENDING } from './story.js'
import { parseForm, diagram } from './erm.js'
import { schemaView } from './rdm.js'
import { jsonView } from './json.js'
import { collectionTables } from './mongo.js'
import { startState, pointTables } from './influx.js'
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
    // Coming back from the lexicon keeps a running time stop.
    if (clockId !== cid) frozenUntil = 0
    clockId = cid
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
// Settings and lexicon pause the game: no energy and no task time is lost.
let calm = false
const resting = () =>
  (calm && modal.open) ||
  // Comparing the last solution does not cost time for the next part.
  !!document.querySelector('dialog.mixer[open], dialog .previous[open]')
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
  } else if (
    visible &&
    !resting() &&
    now - lastInput < 120000 &&
    !examMode.running()
  )
    spend(w, dt / 60)
  const c = state.clock[clockId]
  if (resting()) {
    if (now < frozenUntil) frozenUntil += dt * 1000
  } else if (c && visible && modal.open) {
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
// The build includes only local recordings matching this text and speaker.
const narrator = (line) => recording(4, line)
function offer(t, go, resume = false) {
  hide()
  talkBox.open({
    name: cast[t.who],
    role: roles[t.who] + ' · ' + (t.role || 'Fehlersuche'),
    face: face(cast[t.who]),
    text: t.line,
    voice: recording(t.who, t.line),
    choices: [
      [resume ? 'Fortsetzen' : 'Ich helfe dir', go],
      ['Andere Aufgabe', () => logbook.board()],
      ['Später', 'close'],
    ],
  })
}
const play = loop({
  offer,
  reward,
  tell: (title, text) =>
    talkBox.open({
      name: 'Erzählung',
      role: title,
      face: ticketFace,
      text,
      voice: narrator(text),
    }),
  state,
  w,
  save,
  refresh,
  close,
  show,
  work,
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
  found: () => trail.found(),
  close,
  reward,
  compare: (m, proof) =>
    talkBox.open({
      name: cast[m.actor],
      role: m.title,
      face: face(cast[m.actor]),
      text: 'Das passt. Möchtest du deine Lösung noch vergleichen?',
      choices: compare(m.title, proof),
    }),
})
let request = null,
  open = logbook.open()
const pause = office($('canvas'), interact, () => ({
  world: w,
  request,
  open,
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
  errand: { ...errands.view(), wateredAt },
}))
let wateredAt
const roles = ['Empfang', 'Produktion', 'Technik', 'Finanzen']
const gainBox = document.createElement('div')
gainBox.id = 'gain'
gainBox.setAttribute('role', 'status')
$('main').append(gainBox)
const talkBox = dialogue({ root: $('main'), pause, voice: voiceClip, cue })
// Errand chains: stops across the map, the printer and the bag.
const errands = courier({
  state,
  w,
  save,
  refresh,
  work,
  panel,
  close,
  esc,
  table,
  talkBox,
  solved: completed,
  cue,
  gain: reward,
})
$('#mini').innerHTML = mapArt() + '<i class="here"></i><b>Karte</b>'
$('#wallet').innerHTML =
  gem +
  '<span id="wp"></span><span class="coins">' +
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
// A short golden sweep over the whole office. It blocks nothing.
let shownLevel = level(w, completed())
function levelUp(n) {
  cue('levelup')
  const box = document.createElement('div')
  box.id = 'levelup'
  box.setAttribute('role', 'status')
  const next = current()
  box.innerHTML =
    '<i class="glow"></i><i class="sweep"></i>' +
    Array.from({ length: 22 }, (_, i) => {
      const angle = (i / 22) * 2 * Math.PI
      const far = 24 + ((i * 7) % 5) * 5
      return (
        '<i class="spark" style="--x:' +
        (Math.cos(angle) * far).toFixed(1) +
        'cqw;--y:' +
        (Math.sin(angle) * far * 0.6).toFixed(1) +
        'cqw;--c:' +
        ['#ffd472', '#fff3c9', '#88deaf', '#ff9aa8'][i % 4] +
        ';--d:' +
        (i % 3) * 60 +
        'ms"></i>'
      )
    }).join('') +
    '<div class="plate"><small>Level-Up!</small><b>Level ' +
    n +
    '</b>' +
    (next ? '<span>Neuer Fall: ' + esc(next.title) + '</span>' : '') +
    '</div>'
  document.querySelector('#levelup')?.remove()
  $('main').append(box)
  $('#level').classList.remove('up')
  void $('#level').offsetWidth
  $('#level').classList.add('up')
  setTimeout(() => box.remove(), 3000)
}
function refresh() {
  const now = level(w, completed())
  if (now > shownLevel) pause.after(() => levelUp(now))
  shownLevel = now
  request = logbook.suggestion(true)
  open = logbook.open()
  $('#quest').classList.toggle('outdoors', w.scene === 1)
  $('#quest').innerHTML = logbook.footer()
  hud()
  errands.hud()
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
  calm = false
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
  modal.innerHTML = ''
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
// E at the bed lies down at once; any key gets up again.
function bed() {
  if (!sleeping(w)) startSleep(w)
  save()
  hud()
  sleepView()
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
// Runs before all other key handlers, so the key that gets up does nothing
// else. Modifier, function and media keys do not count.
addEventListener(
  'keydown',
  (e) => {
    if (!sleeping(w) || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
    if (
      e.key.length > 1 &&
      !/^(Escape|Enter|Tab|Backspace|Delete|Arrow.+)$/.test(e.key)
    )
      return
    e.preventDefault()
    e.stopImmediatePropagation()
    wakeUp()
  },
  true,
)
// Esc with nothing open pauses the game and shows the settings. There
// "Vollbild verlassen" ends fullscreen (holding Esc works as well).
addEventListener('keydown', (e) => {
  if (
    e.key !== 'Escape' ||
    e.repeat ||
    e.defaultPrevented ||
    document.querySelector('dialog[open]') ||
    !$('#talk').hidden ||
    sleeping(w)
  )
    return
  e.preventDefault()
  $('#gear').click()
})
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) navigator.keyboard?.unlock?.()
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
const board = pinboard({ w, save, show, esc, cue, solved: completed })
// The crate of odds and ends: one find per dig, with a small collection.
function dig() {
  const { find, isNew, count, total } = rummage(w)
  save()
  cue(isNew ? 'item' : 'tap')
  talkBox.open({
    name: find[0],
    role: (isNew ? 'Neu · ' : '') + count + ' von ' + total + ' Fundstücken',
    face: find[2],
    text: find[1],
    voice: narrator(find[1]),
    choices: [
      ['Weiterwühlen', dig],
      ['Deckel zu', 'close'],
    ],
  })
}
function poke(k) {
  const [name, role, lines, picture] = things[k]
  const taps = (w.furniture ??= {})
  const line = lines[(taps[k] || 0) % lines.length]
  taps[k] = (taps[k] || 0) + 1
  save()
  if (k === 'wasser') {
    wateredAt = performance.now()
    cue('item')
  }
  talkBox.open({ name, role, face: picture, text: line, voice: narrator(line) })
}
// Everything here is done: no repeated conversation, only a short note.
function quiet() {
  talkBox.open({
    name: 'Alles erledigt',
    role: names[w.scene],
    face: ticketFace,
    text: 'Hier ist gerade nichts offen. Erledigte Aufträge kannst du am Foodtruck auf dem Kinoplatz wiederholen.',
  })
}
function interact(i) {
  if (i === 'truck') return logbook.truck()
  if (i === 'kiste') {
    const line =
      'In der Kiste liegt alles, was nirgends hingehört. Magst du hineingreifen?'
    return talkBox.open({
      name: 'Krimskrams-Kiste',
      role: 'Fundbüro',
      face: crate,
      text: line,
      voice: narrator(line),
      choices: [
        ['Hineingreifen', dig],
        ['Lieber nicht', 'close'],
      ],
    })
  }
  if (things[i]) return poke(i)
  if (i === 31 && errands.visit('Fundbüro')) return
  if (i === 31) return trail.active() ? trail.clue() : trail.list()
  // Errand stops: the printer, Tarek, the fruit stand and colleagues whose
  // own case is not waiting right now.
  if (i === 'printer') return errands.visit('Drucker')
  if (i === 'tarek') return errands.visit('Tarek')
  if (i === 'terminal') return errands.visit('Terminal')
  if (i === 'ida') return errands.visit('Ida')
  if (i === 'mira') return errands.visit('Mira')
  if (i === 'sam') return errands.visit('Sam')
  if (i === 'monitor') return errands.visit('Monitor')
  if (
    i === 29 &&
    errands.visit(
      'Obststand',
      open.stand ? [['Schicht am Stand', () => play.job()]] : [],
    )
  )
    return
  if (
    i < 4 &&
    !w.scene &&
    !trail.active() &&
    !(
      target() === i &&
      current() &&
      logbook.canStart() &&
      theme(current().id).site === 0
    ) &&
    errands.visit(cast[i])
  )
    return
  if (i >= 40) {
    const key = w.scene + '_' + i
    w.plants ??= {}
    const taps = (w.plants[key] = (w.plants[key] || 0) + 1)
    save()
    return talkBox.open({
      name: taps >= 3 ? 'Sir Blatt' : 'Zimmerpflanze',
      role: taps >= 3 ? 'Leitung Photosynthese' : '',
      face: '<span style="font-size:20px">🌱</span>',
      text: plantLines[Math.min(3, taps - 1)],
      voice: narrator(plantLines[Math.min(3, taps - 1)]),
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
    if (logbook.suggest() === false && play.job() === false) quiet()
    return
  }
  if (i === 29 || i === 32) return play.job(i === 32) === false && quiet()
  if (i >= 20)
    return i < 24
      ? play.travel(i - 20, true)
      : [play.tree, play.team, bed, closet][i - 25]()
  if (trail.visit(i)) return
  if (i === 8) return board.open()
  if (i === 7 || i === 9) {
    const sofa = i === 7
    const lines = sofa ? sofaLines : rackLines
    const taps = (w.furniture ??= {})
    const count = taps[i] || 0
    taps[i] = count + 1
    save()
    return talkBox.open({
      name: sofa ? 'Pausensofa' : 'Serverschrank',
      role: sofa ? 'Studio 11' : 'Technik',
      text: lines[count % lines.length],
      voice: narrator(lines[count % lines.length]),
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
  const past = missions.filter(
    (x) => x.actor === i && theme(x.id).site === 0 && state.done[x.id],
  )
  const old = past.at(-1),
    todo = past.filter((x) => logbook.left(x.id)).at(-1)
  talkBox.open({
    name: cast[i],
    role: roles[i],
    face: face(cast[i]),
    text: old ? old.aftermath : greetings[i],
    voice: old ? old.id + '-aftermath' : recording(i, greetings[i]),
    choices: todo
      ? [
          ['Üben · ' + theme(todo.id).name, 'topic-' + todo.id],
          ['Bis später', 'close'],
        ]
      : [],
  })
}
// The narrator's mark: a cinema ticket, as in the briefing dialogue.
const ticketFace =
  '<svg viewBox="0 0 20 18"><path fill="#f3bd72" d="M1 3h18v12H1z"/><path fill="#493558" d="M0 7h3v4H0zm17 0h3v4h-3zM12 3h1v3h-1zm0 5h1v2h-1zm0 4h1v3h-1zM6 6h2v6H6zM4 8h6v2H4z"/></svg>'
// "Die Geschichte bisher": open, one play button for all recordings, and a
// face for whoever speaks each part.
function backstory(m) {
  const opening = book.scenes[m.id - 1].opening
  const parts = [
    [narrator(opening), ticketFace, 'Erzählung', opening],
    [recorded(m.id + '-line'), face(cast[m.actor]), cast[m.actor], m.line],
  ]
  const clips = parts.map(([clip]) => clip).filter(Boolean)
  return (
    '<section class="backstory" data-parts><h3>Die Geschichte bisher' +
    clipButton(clips.join(' ')) +
    '</h3>' +
    parts
      .map(
        ([clip, art, who, text]) =>
          '<p ' +
          (clip ? 'data-part' : '') +
          '><span class="face" title="' +
          who +
          '" aria-label="' +
          who +
          '">' +
          art +
          '</span><span>' +
          esc(text) +
          '</span></p>',
      )
      .join('') +
    '</section>'
  )
}
const toldStories = new Set()
function briefing(a) {
  if (!logbook.canStart()) return logbook.board()
  m = a
  hide()
  talkBox.open({
    name: 'Kapitel ' + m.chapter,
    role: chapters[m.chapter - 1] + ' · ' + stations[theme(m.id).site],
    face: ticketFace,
    text: book.scenes[m.id - 1].opening,
    voice: narrator(book.scenes[m.id - 1].opening),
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
// types: optional SQL type of each column, shown below its name.
function table(columns, values, types = []) {
  return (
    '<div class="scroll"><table><thead><tr>' +
    columns
      .map(
        (h, i) =>
          '<th' +
          (types[i] ? ' title="' + esc(types[i]) + '"' : '') +
          '>' +
          esc(h) +
          (types[i] ? typeLine(types[i]) : '') +
          '</th>',
      )
      .join('') +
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
// "INTEGER REFERENCES kunde(id) ON DELETE SET NULL" in two short lines.
function typeLine(type) {
  const [, base, pk, ref, rule] = type.match(
    /^(\w+)( PRIMARY KEY)?(?: REFERENCES (\S+))?(?: ON DELETE (.+))?/,
  )
  return (
    '<small>' +
    esc(base) +
    (pk ? ' · PK' : '') +
    (ref ? '<br>→ ' + esc(ref) + (rule ? ' · ' + esc(rule) : '') : '') +
    '</small>'
  )
}
// Relation and its functional dependencies for closure and key tasks.
function relation(t) {
  return (
    '<h3>Relation &amp; Abhängigkeiten</h3><div class="relation"><p><b>Attribute</b> ' +
    esc(t.attrs.join(', ')) +
    '</p><ul>' +
    t.fds
      .map(([left, right]) => '<li>' + esc(left) + ' → ' + esc(right) + '</li>')
      .join('') +
    '</ul></div>'
  )
}
// Chapter 18: the simulated MongoDB collections or InfluxDB measurements.
function consoleData(t, v) {
  const box = (title, size, body) =>
    '<details open class="dataset"><summary><b>' +
    esc(title) +
    '</b><span>' +
    esc(size) +
    '</span></summary>' +
    body +
    '</details>'
  if (t.mongo)
    return (
      '<h3>Sammlungen · Simulation</h3>' +
      collectionTables(t.collections, v)
        .map((c) =>
          box(c.name, c.size + ' Dokumente', table(c.columns, c.values)),
        )
        .join('')
    )
  const state = startState(t.influx, v)
  return (
    '<h3>InfluxDB · Simulation</h3><p class="dim">Datenbanken: ' +
    esc(Object.keys(state.dbs).join(', ')) +
    ' · ausgewählt: ' +
    esc(state.use || 'keine') +
    '</p>' +
    pointTables(state)
      .map((m) =>
        m.name
          ? box(
              m.db + ' · ' + m.name,
              m.values.length + ' Punkte',
              table(m.columns, m.values),
            )
          : '<p class="dim">Datenbank ' + esc(m.db) + ' · noch leer</p>',
      )
      .join('')
  )
}
function schema(t, v) {
  if (t.mongo || t.influx) return consoleData(t, v)
  const seeds = setup(v, t)
  return t.tables
    .map((name) => {
      const [cols, rows] = seeds[name]
      const columns = cols.split(/,\s*(?=\w+\s)/)
      const headers = columns.map((col) => col.split(' ')[0])
      const types = columns.map((col) => col.slice(col.indexOf(' ') + 1))
      return (
        '<details ' +
        (t.tables.length === 1 ? 'open' : '') +
        ' class="dataset"><summary><b>' +
        esc(name) +
        '</b><span>' +
        headers.map((h) => '<code>' + esc(h) + '</code>').join('') +
        '</span></summary>' +
        table(
          headers,
          rows.map((r) =>
            r.map((v, i) =>
              v !== null && types[i]?.startsWith('DATE')
                ? new Date(Math.round(v * 86400000))
                    .toISOString()
                    .slice(0, 16)
                    .replace('T', ' ')
                : v,
            ),
          ),
          types,
        ) +
        '</details>'
      )
    })
    .join('')
}
// One select per line; the hidden #sql field keeps the draft as "Label: Wahl" lines.
function formEditor(t, draft) {
  let chosen = new Map()
  try {
    chosen = parseForm(draft)
  } catch {}
  const key = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase()
  return (
    '<div class="form-task">' +
    t.form
      .map(
        (f, i) =>
          '<label><span>' +
          esc(f.label) +
          '</span><select data-field="' +
          i +
          '" aria-label="' +
          esc(f.label) +
          '"><option value="">wählen …</option>' +
          f.options
            .map(
              (o) =>
                '<option' +
                (chosen.get(key(f.label)) === key(o) ? ' selected' : '') +
                '>' +
                esc(o) +
                '</option>',
            )
            .join('') +
          '</select></label>',
      )
      .join('') +
    '</div><input type="hidden" id="sql" value="' +
    esc(draft) +
    '">'
  )
}
// Note about the part just solved, shown on top of the next one.
let passed = null
function work(a, index = state.steps[a.id] || 0, repeat = false) {
  replay = repeat
  m = a
  step = index
  task = m.steps[step]
  if (a.id === 85 && a.practice === undefined) {
    if (repeat) return examMode.brief()
    return examMode.open()
  }
  // Role jobs and training (loop.js) and errands (courier.js) use the same
  // window as every mission.
  const job = m.job
  const variant = job ? job.variant : +repeat
  id = job
    ? job.id
    : m.practice !== undefined
      ? practiceKey(m.id, m.practice)
      : (repeat ? 'r' : '') + m.id + '-' + step
  const d = state.draft[id] ?? task.start ?? ''
  const taskSpeaker = job
    ? job.speaker
    : m.practice === undefined
      ? speaker(m.id, 'task' + step)
      : task.source !== undefined
        ? speaker(m.id, 'task' + task.source)
        : clipButton(recording(task.who ?? m.actor, task.prompt))
  const choices = task.choices?.slice().sort((a, b) => a.localeCompare(b, 'de'))
  const catalog = m.chapter === 14 || !!task.xml
  const paths = m.chapter === 16
  const autocomplete =
    !task.xml && !task.path && !task.rehearsal && !task.recall && w.skills.tab1
  const material = (title, source, css = 'catalog') =>
    source
      ? '<h3>' +
        title +
        '</h3><pre class="' +
        css +
        '">' +
        esc(source) +
        '</pre>'
      : ''
  const editor = task.form
    ? formEditor(task, d)
    : choices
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
      : '<textarea id="sql" spellcheck="false" autocorrect="off" autocomplete="off" placeholder="' +
        (task.path
          ? 'Schreibe hier deinen ' + task.path + '-Ausdruck …'
          : task.xml
            ? 'Schreibe hier ' + task.xml + ' …'
            : task.fds
              ? 'Schreibe Mengen wie {a, b} …'
              : task.rdm
                ? 'Saal (_name_, plaetze) …'
                : task.json
                  ? '{"titel": "Nachtzug", …}'
                  : task.mongo
                    ? 'db.feedback.find({ … })'
                    : task.influx
                      ? 'SELECT … FROM temperatur'
                      : task.recall
                        ? 'Schreibe hier deinen Merkzettel …'
                        : 'Schreibe hier deine Abfrage …') +
        '">' +
        esc(d) +
        '</textarea>'
  show(
    job
      ? job.place
      : stations[theme(m.id).site] +
          '　/　' +
          (m.practice !== undefined
            ? task.bug
              ? 'Kollegen helfen'
              : 'Nebenmission'
            : paths
              ? 'Archiv · ' + (task.path || 'XML in Oracle')
              : catalog
                ? 'Archiv · XML und DTD'
                : 'SQL-Werkbank'),
    `<div class="grid"><div>
 ${passed?.id === id ? passed.html : ''}<span class="tag">${job ? job.tag : `#${m.id} · ${cast[task.bug ? task.who : m.actor]}　/　Teil ${step + 1} von ${m.steps.length}`}</span>
 <h1>${m.title} ${taskSpeaker}</h1>${job?.intro ? '<p>' + job.intro + '</p>' : ''}${!job && /Ü\d+/.test(book.goals[m.id - 1].refs) ? '<small>Eigene Kursvariante</small>' : ''}${task.bug ? '<p class="talk">' + clipButton(recording(task.who, task.line)) + '„' + esc(task.line) + '“</p>' : ''}<p>${esc(task.prompt)}</p>
 ${task.path ? material(task.label, task.documents[+repeat], 'catalog path-source') : catalog ? material('Idas Notiz', task.text) + material('Beispieldatei', task.sample) + material('Vorgegebene DTD', task.dtd) : task.text ? '<h3>' + (task.heading || task.label || (task.paper ? 'Angabe' : task.json ? (task.start ? 'Sams Datei' : 'Sams Daten') : 'Tareks Notiz')) + '</h3><div class="brief' + (task.json || task.mongo ? ' data' : '') + '">' + esc(task.text) + '</div>' : ''}${task.paper ? '<p class="notice"><b>Papieraufgabe · ' + task.paper + ' Minuten</b> · Zeichne zuerst auf Papier, ohne Lösung und ohne Unterlagen. Trage danach rechts ein, was in deiner Zeichnung steht. Tareks Lösungsvorschlag erscheint nach der Abgabe.</p>' : ''}
 ${m.practice === undefined ? backstory(m) : ''}
 ${task.rehearsal ? '<p class="notice"><b>Generalprobe</b> · ohne Erklärung, Hinweise und Nachschlagen. Die Lösung siehst du nach der Abgabe.</p>' : '<details ' + (!catalog && !paths && (!repeat || task.bug) ? 'open' : '') + '><summary>Kurz erklärt</summary>' + esc(task.lesson) + '</details>'}
 <div${task.rehearsal ? ' hidden' : ''}>${job?.tip ? '<details><summary>Tipp</summary><p>' + esc(job.tip) + '</p></details>' : ''}${row(job?.tip ? '' : btn('help', 'Hinweis'), btn('ref', 'Nachschlagen'), w.skills.phone ? btn('teacher', 'Handy · Herr Kern', true) : '<button disabled title="Im Skilltree unter Hilfe freischalten">🔒 Handy</button>')}<div id="hints"></div></div>
 ${task.fds ? relation(task) : ''}${task.tables.length ? '<h3>Schema &amp; Daten</h3>' : ''}${schema(task, variant)}
 ${task.trace ? '<div id="sim"></div>' : ''}
 <details><summary>Arbeitsnotizen</summary><textarea id="notes" placeholder="Welche Spur hast du gefunden?">${esc(state.notes[m.id] || '')}</textarea></details>
 </div><div><div id="timer"></div>${task.diagram ? diagram(task.diagram, 'Tareks Skizze') : ''}<h3>${choices ? 'Deine Entscheidung' : task.form ? 'Deine Zuordnung' : task.path ? task.path + '-Editor' : task.xml ? task.xml + '-Editor' : task.rdm ? 'Dein Schema' : task.json ? 'Dein JSON' : task.mongo ? 'MongoDB-Konsole' : task.influx ? 'InfluxDB-Konsole' : task.fds ? (task.kind === 'closure' ? 'Deine Hülle' : 'Deine Schlüssel') : task.recall ? 'Merkzettel' : task.bug ? 'Abfrage reparieren' : 'SQL-Editor'}</h3>
 ${editor}
 <small class="dim">${paths ? (task.path ? 'Lokale Simulation · Dokument ist geladen · Reihenfolge wie in der Datei, außer bei Sortierung' : 'Verständnisfrage · keine Oracle-Verbindung') : catalog ? 'XML und DTD · lokale Kurssimulation ohne Oracle' + (task.xml === 'DTD' ? ' · nur Deklarationen, ohne DOCTYPE' : '') : task.recall ? 'Stichwortprüfung und Selbstkontrolle' : choices ? 'Oracle · Verständnisfrage' : task.form ? 'ERM nach Chen · Kursnotation · jede Zeile braucht eine Wahl' : task.rdm ? 'Textform · eine Tabelle pro Zeile · Schlüssel zwischen _Unterstrichen_ · Fremdschlüssel mit #' : task.json ? 'JSON · Schlüssel und Texte in doppelten Anführungszeichen · Reihenfolge der Schlüssel egal' : task.mongo ? 'Simulation einer MongoDB-Shell im Browser · Befehle wie db.feedback.find() · ein Befehl pro Zeile · jeder Lauf startet mit frischen Daten' : task.influx ? 'Simulation einer InfluxDB-1.x-Konsole im Browser · ein Befehl pro Zeile · jeder Lauf startet frisch' : task.fds ? 'Mengenschreibweise · Reihenfolge egal · mehrere Mengen mit ; oder neuer Zeile trennen' : 'Oracle-Lernmodus · SQLite mit Oracle-Funktionen · jeder Lauf startet frisch' + (autocomplete ? ' · Tab ergänzt Namen' : '')}</small>
 ${row(choices || task.recall || task.form ? '' : btn('run', '▷ Ausführen'), btn('submit', 'Abgeben ✓', true), btn('reset', 'Zurücksetzen'))}
 <div id="result" aria-live="polite"><div class="notice">${task.path ? 'Ausführen zeigt Typ und Wert jedes Treffers. Die Abgabe prüft auch eine zweite Datei.' : task.recall ? 'Schreibe frei in eigenen Worten.' : choices ? 'Wähle die passende Aussage.' : task.form ? 'Wähle in jeder Zeile. Die Abgabe nennt dir die erste Zeile, die noch nicht stimmt.' : task.xml === 'DTD' ? 'Ausführen prüft die Beispieldatei. Die Abgabe prüft auch andere Folgen und alle Wertlisten.' : task.xml ? 'Ausführen prüft die XML-Syntax und eine vorgegebene DTD. Die Abgabe vergleicht auch die Daten.' : task.rdm ? 'Ausführen zeigt, wie das Spiel dein Schema liest. Die Abgabe vergleicht Tabellen, Schlüssel und Verweise mit dem Modell.' : task.json ? 'Ausführen prüft die Schreibweise wie JSONLint und zeigt jeden Wert mit Pfad und Typ. Die Abgabe vergleicht die Struktur mit Sams Daten.' : task.mongo ? 'Ausführen zeigt die gefundenen Dokumente als Tabelle, nach einer Änderung die ganze Sammlung. Die Abgabe vergleicht das Ergebnis, auch mit einem zweiten Datensatz.' : task.influx ? 'Ausführen zeigt die Antwort der Datenbank. Die Abgabe vergleicht das Ergebnis oder die Datenbanken am Ende, auch mit einem zweiten Datensatz.' : task.fds ? 'Ausführen zeigt, wie das Spiel deine Mengen liest. Die Abgabe prüft sie gegen die Abhängigkeiten.' : 'Mit Strg + Enter kannst du deine Abfrage testen. Die Abgabe prüft auch einen zweiten Datensatz.'}</div></div>
 </div></div>`,
    true,
  )
  if (m.practice === undefined && !repeat && !toldStories.has(m.id)) {
    toldStories.add(m.id)
    autoPlay($('.backstory .speaker'))
  }
  if (!job?.untimed && (!repeat || m.practice !== undefined))
    clock.start(id, task, job ? job.level : chapterOf(m.id))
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
  if (task.form)
    for (const box of document.querySelectorAll('[data-field]'))
      box.onchange = () => {
        $('#sql').value = task.form
          .map((f, i) => {
            const v = $('[data-field="' + i + '"]').value
            return v ? f.label + ': ' + v : ''
          })
          .filter(Boolean)
          .join('\n')
        $('#sql').dispatchEvent(new Event('input'))
      }
  $('#sql').onkeydown = (e) => {
    if (e.ctrlKey && e.key === 'Enter' && !task.choices && !task.recall)
      run(false)
  }
  if (autocomplete) attach($('#sql'), w, task, setup(0))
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
  // Errands have a free tip instead of hints to buy.
  if (b && n >= 3) b.hidden = true
  else if (b) {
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
  const res = await grade({
    task,
    input,
    submit,
    variant: m.job ? m.job.variant : +replay,
  })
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
  if (
    res.ok &&
    m.practice === undefined &&
    !replay &&
    !task.choices &&
    !task.fds &&
    !task.form &&
    !task.rdm &&
    !task.xml &&
    !task.path &&
    !task.json &&
    !task.mongo &&
    !task.influx
  )
    learnWords(w, input)
  if (res.ok) return resolveStep(res.result)
  if (res.ok === false && !res.reason)
    res.reason = 'Überlege noch einmal, welche Regel hier gilt.'
  // A form's choices are already visible in its selects.
  const result =
    res.result && !task.form ? table(res.result.columns, res.result.values) : ''
  $('#result').innerHTML =
    (res.error
      ? '<div class="error"><b>' +
        (task.fds || task.form || task.rdm || task.xml || task.path || task.json
          ? 'Schreibweise'
          : task.mongo || task.influx
            ? 'Konsole'
            : 'SQL-Fehler') +
        '</b> · ' +
        esc(
          task.fds ||
            task.form ||
            task.rdm ||
            task.xml ||
            task.path ||
            task.json ||
            task.mongo ||
            task.influx
            ? res.error
            : message(res.error),
        ) +
        '</div>'
      : res.reason
        ? '<div class="error"><b>Noch nicht gelöst</b> · ' +
          esc(res.reason) +
          '</div>'
        : '<div class="ok">' +
          (task.xml === 'DTD'
            ? 'Beispieldatei gültig'
            : task.xml
              ? task.dtd
                ? 'Wohlgeformt und gültig'
                : 'Wohlgeformt'
              : task.fds
                ? 'So liest das Spiel deine Mengen'
                : task.rdm
                  ? 'So liest das Spiel dein Schema'
                  : task.json
                    ? 'Gültiges JSON'
                    : res.note || 'Ausgeführt') +
          ' · Bereit zur Abgabe</div>') + result
}
function resolveStep(result) {
  cue('pass')
  // Model solutions the player has not seen yet.
  const proof =
    (task.rehearsal && !task.xml
      ? '<details><summary>Lösung ansehen</summary><pre>' +
        esc(task.answer) +
        '</pre><p>' +
        esc(task.lesson) +
        '</p></details>'
      : '') +
    (task.after
      ? '<h3>Tareks Lösungsvorschlag</h3>' +
        diagram(task.after, 'Lösungsvorschlag') +
        '<p class="dim">Vergleiche mit deiner Zeichnung. Andere Anordnungen und Namen sind in Ordnung, solange Kästen, Rauten und Buchstaben dasselbe sagen.</p>'
      : '') +
    (task.xml || task.path
      ? '<h3>Idas Lösung</h3><pre class="catalog">' +
        esc(task.answer) +
        '</pre>'
      : '') +
    (task.rdm
      ? '<h3>Tareks Lösung</h3>' +
        schemaView(task.answer) +
        '<p class="dim">Die Reihenfolge der Tabellen und Attribute ist egal. Fremdschlüssel dürfen anders heißen, solange der Name der Zieltabelle darin steht.</p>'
      : '') +
    (task.mongo || task.influx
      ? '<h3>Musterlösung</h3><pre class="console">' +
        esc(task.answer) +
        '</pre><p class="dim">Gleichwertige Befehle zählen auch. Die Konsole ist eine Simulation im Browser. Prüfe die Befehle gern in ' +
        (task.mongo ? 'Mongo Playground' : 'einer echten InfluxDB') +
        '.</p>'
      : '') +
    (task.json
      ? '<h3>Sams Datei</h3>' +
        jsonView(task.answer) +
        '<p class="dim">Die Reihenfolge der Schlüssel ist egal. Leerzeichen und Zeilenumbrüche auch.</p>'
      : '')
  const evidence =
    proof +
    (result
      ? '<details><summary>Geprüftes Ergebnis · ' +
        result.values.length +
        ' Zeilen</summary>' +
        table(result.columns, result.values) +
        '</details>'
      : '')
  if (m.job) return m.job.finish(result)
  if (m.practice !== undefined) return logbook.resolve(m, proof)
  let coins = 0,
    late = false
  if (!replay && m.id !== 85) {
    const time = clock.stop(id)
    late = state.late[m.id + '-' + step] = time.late
    coins = stepPay(w, time)
  } else clockId = null
  if (step + 1 < m.steps.length) {
    if (!replay) state.steps[m.id] = step + 1
    save()
    refresh()
    // The next part opens at once, with a short note about the last one.
    const after =
      (task.lessonAfter ? '<p>' + task.lessonAfter + '</p>' : '') + proof
    passed = {
      id: (replay ? 'r' : '') + m.id + '-' + (step + 1),
      html:
        '<div class="passed"><b>✓ ' +
        (m.id === 1 && step === 0 && !replay
          ? 'Gefunden! Mira Maier, Termin 11, Aula.'
          : 'Das stimmt.') +
        '</b>' +
        (coins ? '<span>+' + coins + ' ' + coin + '</span>' : '') +
        (late ? '<small>Über der Zeit, zählt nicht für die XP</small>' : '') +
        '</div>' +
        (after
          ? '<details class="previous"><summary>Lösung zum letzten Teil</summary>' +
            after +
            '</details>'
          : ''),
    }
    work(m, step + 1, replay)
    $('.passed').classList.add('fresh')
    $('#sql').focus({ preventScroll: true })
    if (coins) setTimeout(() => cue('coins'), 350)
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
  // The rewards rise above the head while the story goes on in the dialogue
  // box. No window in between: the next goal stands in the footer.
  reward({ ...gain, coins })
  if (first && m.id === PREMIERE) return credits()
  const handed = m
  const { closing } = book.scenes[handed.id - 1]
  const outlook = () =>
    talkBox.open({
      name: 'Erzählung',
      role: handed.title,
      face: ticketFace,
      text: closing,
      voice: narrator(closing),
      choices: proof ? compare(handed.title, proof) : [],
    })
  hide()
  talkBox.open({
    name: cast[handed.actor],
    role: roles[handed.actor] + ' · Übergabe · ' + handed.title,
    face: face(cast[handed.actor]),
    text: handed.aftermath,
    voice: handed.id + '-aftermath',
    onEnd:
      first && handed.id === LAST
        ? () =>
            chapters[handed.chapter - 1] === ENDING
              ? finale(gain, evidence)
              : sequel(handed, gain, evidence)
        : outlook,
  })
}
// Shows what a task brought above the head, and reads it to screen readers.
function reward(got) {
  pause.reward(got)
  $('#gain').textContent = [
    got.xp && '+' + got.xp + ' XP',
    got.coins && '+' + got.coins + ' Münzen',
    got.wp && '+' + got.wp + ' WP',
  ]
    .filter(Boolean)
    .join(', ')
}
// Answers for a dialogue when there is a model solution to look at.
function compare(title, proof) {
  return [
    ['Weiter', 'close'],
    [
      'Lösung vergleichen',
      () => panel('Lösung · ' + title, proof + btn('close', 'Fertig', true)),
    ],
  ]
}
// After the last case that exists so far: what is done and what comes next.
function sequel(a, gain, evidence) {
  panel(
    stations[theme(a.id).site] + ' · Fortsetzung folgt',
    '<span class="tag">' +
      (gain ? '+' + gain.xp + ' XP · ' + gem + ' +' + gain.wp + ' WP · ' : '') +
      'Kapitel ' +
      a.chapter +
      ' abgeschlossen · ' +
      completed() +
      ' / ' +
      missions.length +
      '</span><h1>Fortsetzung folgt</h1>' +
      handoff(a) +
      (evidence
        ? '<details><summary>Letzte Abgabe ansehen</summary>' +
          evidence +
          '</details>'
        : '') +
      '<p>Du hast „' +
      esc(chapters[a.chapter - 1]) +
      '“ gelöst. Die Festivalwoche geht weiter: Das Feedback der Gäste liegt in MongoDB, und im Technikraum zeigt der neue Monitor die Kurven aus Hannes Kühlraum. Im nächsten Kapitel „Eröffnung — die zweite Generalprobe“ kommt alles zusammen: SQL, ERM auf Papier, Normalformen und XML unter Zeitdruck. Danach eröffnet das Festival, und Sam, Mira, Hanne und Tarek stehen in der Schlange. Das Kapitel ist in Arbeit.</p><p>Bis dahin kannst du jeden Fall wiederholen, Nebenmissionen üben und im Lexikon die TP3-Themen nachlesen.</p>' +
      row(
        btn('close', 'Weiterspielen', true),
        btn('journal', 'Fälle wiederholen'),
        btn('board', 'Themen vor Ort'),
      ),
  )
}
function handoff(a) {
  const next = missions[a.id]
  return (
    '<div class="handoff"><p>' +
    clipButton(narrator(book.scenes[a.id - 1].closing)) +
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
      clipButton(narrator(scene.opening)) +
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
    '<span class="tag">Premiere · Akt II abgeschlossen · ' +
      PREMIERE +
      ' / ' +
      missions.length +
      '</span><h1>Die erste Vorstellung</h1><p class="talk">' +
      speaker(PREMIERE, 'aftermath') +
      missions[PREMIERE - 1].aftermath +
      '</p>' +
      handoff(missions[PREMIERE - 1]) +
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
      '</p><p><b>Akt III · Festivalwoche.</b> Am nächsten Morgen will die halbe Stadt Karten. Ari wartet am Markt mit einer Liste, auf der derselbe Film zwei Preise hat.</p>' +
      row(
        btn('close', 'Im Büro bleiben', true),
        btn('arcade', 'Pausenraum'),
        btn('journal', 'Fälle wiederholen'),
      ),
  )
}
// After the second dress rehearsal: the festival opens and Act III ends.
function finale(gain, evidence = '') {
  const m = missions[LAST - 1]
  panel(
    'Studio 11 · Abspann',
    '<span class="tag">' +
      (gain ? '+' + gain.xp + ' XP · ' + gem + ' +' + gain.wp + ' WP · ' : '') +
      festivalCredits.title +
      ' · ' +
      completed() +
      ' / ' +
      missions.length +
      '</span><h1>Die Eröffnung</h1><p class="talk">' +
      speaker(LAST, 'aftermath') +
      m.aftermath +
      '</p>' +
      handoff(m) +
      (evidence
        ? '<details><summary>Letzte Abgabe ansehen</summary>' +
          evidence +
          '</details>'
        : '') +
      '<p>' +
      clipButton(narrator(closingText)) +
      '<b>' +
      festivalCredits.team[0] +
      '</b><br>' +
      festivalCredits.team.slice(1).join('<br>') +
      '</p><p>' +
      Object.values(state.done).filter((v) => v === 'Selbstständig').length +
      ' Ziele selbstständig gelöst · ' +
      completed() +
      ' / ' +
      missions.length +
      ' Fälle</p><p><b>' +
      festivalCredits.end +
      '</b> ' +
      festivalCredits.note +
      '</p>' +
      row(
        btn('close', 'Im Büro bleiben', true),
        btn('journal', 'Fälle wiederholen'),
        btn('board', 'Themen vor Ort'),
      ),
  )
}
function journal() {
  panel(
    'Falljournal · ' + completed() + ' / ' + missions.length,
    '<h1>Deine Schicht</h1>' +
      (completed()
        ? row(
            btn('page-1', 'Schichtbuch lesen', true),
            btn('page-' + completed(), 'Letzte Seite'),
          )
        : '') +
      (state.done[PREMIERE] ? btn('credits', 'Abspann') : '') +
      (chapters.at(-1) === ENDING && state.done[LAST]
        ? btn('finale', 'Abspann Akt III')
        : '') +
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
    '<button class="back" data-a="book" aria-label="Zurück zur Übersicht" title="Zurück zur Übersicht">←</button><span class="grow">SQL-Lexikon</span>',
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
        btn('book', 'Zurück'),
        btn('close', back ? 'Zur Aufgabe' : 'Schließen'),
        !back && state.done[n]
          ? btn('replay-' + n, 'Wiederholen') +
              btn('topic-' + n, 'Üben · ' + stations[theme(n).site])
          : !back && current()?.id === n
            ? btn('next', 'Zum Fall')
            : '',
      ),
  )
  calm = true
}
function plan() {
  panel(
    'SQL-Lexikon · ' + completed() + ' von ' + missions.length + ' Fällen',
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
      '<p class="dim">◌ markiert verblasste Themen. Eine Nebenmission dazu frischt sie auf und bringt +2 WP. Am Foodtruck auf dem Kinoplatz findest du sie alle.</p>' +
      '<details><summary>Alle ' +
      book.links.length +
      ' Quellen</summary>' +
      book.links.map((l) => sourceLink(l, esc)).join('') +
      '</details>' +
      (back ? btn('close', 'Zurück zur Aufgabe', true) : ''),
  )
  const input = $('#lookup')
  calm = true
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
      <section><i class="mainmark">!</i><div><h2>Hauptmission</h2>Hier geht die Geschichte weiter. Ein neuer Fall bringt bis zu ${mainXP(w, current()?.id || 1)} XP, einen Wissenspunkt ${gem} und pro Teil mindestens 50 Münzen.</div></section>
      <section><i class="sidemark">★</i><div><h2>Nebenmission</h2>Sprich die Figur an oder nutze den Arbeitsplatz. Übungen bringen in der Zeit XP, dazu Münzen und die Chance auf ${gem}. Fürs nächste Level brauchst du mindestens eine Übung nach dem Hauptfall. Rollenaufträge und SELECT-Training bringen Münzen und Rollenfortschritt. Sie zählen nicht fürs nächste Level. Jeder Auftrag geht nur einmal. Ist an einem Ort alles erledigt, verschwindet der Stern.</div></section>
      <section><i class="postmark">✉</i><div><h2>Botengang</h2>Ein Auftrag über mehrere Orte. Folge dem grünen Brief: Abfrage schreiben, ausdrucken, hinbringen. Was du trägst, liegt in der Tasche unten links. Am Ende gibt es Münzen und einen Wissenspunkt.</div></section>
      <section><i>◌</i><div><h2>Foodtruck „Nachschlag“</h2>Er steht auf dem Kinoplatz. Dort wiederholst du Erledigtes und frischst verblasste Themen auf.</div></section>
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
    case 'truck':
      logbook.truck()
      break
    case 'again':
      logbook.topic(+n, true)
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
    case 'finale':
      finale()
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
          // Chromium browsers then hand Esc to the game: a tap closes the
          // open window, holding Esc leaves fullscreen.
          .then(() => navigator.keyboard?.lock?.(['Escape']))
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
          errands.view().scene,
          open.scene,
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
        'Pause · Einstellungen',
        '<div id="sound-settings"></div>' +
          '<h3>Anzeige</h3>' +
          row(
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
            btn('info', 'Spielhilfe'),
          ),
      )
      mixer($('#sound-settings'))
      calm = true
      break
    case 'info':
      panel(
        'Studio 11',
        '<h1>Nachtschicht</h1><p>Du bist neu im Veranstaltungsteam. Sprich mit der Person unter dem Ausrufezeichen, übernimm den Fall und untersuche am PC die Daten. Jeder neue Hauptfall bringt XP, einen Wissenspunkt (' +
          gem +
          ') und pro Teil 50 Münzen (' +
          coin +
          '). Für das nächste Level brauchst du etwas mehr XP als für das letzte und mindestens eine Nebenmission nach dem Fall.</p><p><b>Zeit:</b> Jede Aufgabe hat ein Zeitlimit. Mit mindestens 20 % Restzeit gibt es einen Zeitbonus. Über der Zeit löst du trotzdem, bekommst aber keine XP. <b>Energie:</b> Sie sinkt beim Spielen. Zuhause im Bett füllst du sie in fünf Minuten wieder auf: E legt dich hin, eine beliebige Taste weckt dich.</p><p><b>Skilltree:</b> Der Edelstein oben rechts öffnet ihn. Unter Orte baust du Standorte aus. Unter Crew schaltest du Rollen frei. Ziehe den Baum mit der Maus und zoome mit dem Mausrad. Die Prozentanzeige zeigt den ganzen Baum. Wissenspunkte sind selten, Münzen gibt es für alles. Hinweise, Handy, Kaffee und mehr Zeit schaltest du dort frei. Verblasste Themen (◌) bringen bei einer Wiederholung +2 WP.</p><p>Bewege dich mit WASD oder den Pfeiltasten. Es gibt keine Schnellreise: Türen führen auf den Kinoplatz und zu den anderen Orten. Mit E benutzt du ein Ziel in Reichweite. Ein Klick auf eine Figur oder ein Objekt geht gezielt dorthin. Ein blauer Stern kennzeichnet offene Nebenaufträge. Jeder geht einmal; am Foodtruck auf dem Kinoplatz kannst du Erledigtes wiederholen. Esc schließt Fenster. Ist keines offen, öffnet Esc die Einstellungen und das Spiel macht Pause. Auch im Lexikon stehen Aufgabenzeit und Energie still.</p><p>Deine Entwürfe und dein Fortschritt bleiben in diesem Browser gespeichert.</p><p class="dim"><small>Regen drinnen: <a href="https://opengameart.org/content/rain-and-thunder-loop" target="_blank" rel="noopener noreferrer">Rain and Thunder Loop</a> von DoKashiteru, <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC-BY 3.0</a>. Regen draußen: AMB Rain Loop 2 von Kresiek The Furry, CC0.</small></p>' +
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
