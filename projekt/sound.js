import { voiceTiming } from './voice-timing.js'
// A single offline context mixes the field recording, score and arcade piano.
const defaults = {
  music: 22,
  voice: 72,
  rain: 38,
  effects: 44,
  muted: false,
  style: 'calm',
  autoread: true,
}
const prefs = { ...defaults }
const key = 'nachtschicht-audio-1'
try {
  const saved = JSON.parse(localStorage.getItem(key))
  for (const name of ['music', 'rain', 'effects', 'voice']) {
    if (Number.isFinite(saved?.[name]))
      prefs[name] = Math.min(100, Math.max(0, saved[name]))
  }
  prefs.muted = saved?.muted === true
  if (saved?.autoread === false) prefs.autoread = false
  if (saved?.style === 'beats') prefs.style = 'beats'
} catch {
  /* A private session can still use the mixer. */
}

let ctx,
  master,
  music,
  rain,
  effects,
  weatherFilter,
  outdoorBed,
  indoorBed,
  indoorReady = false,
  footNoise,
  scene = 0,
  studying = false
function gain(output, value = 0) {
  const g = ctx.createGain()
  g.gain.value = value
  g.connect(output)
  return g
}
function fade(param, value, speed = 0.045) {
  param.setTargetAtTime(value, ctx.currentTime, speed)
}
function mix() {
  if (narration) narration.audio.volume = prefs.muted ? 0 : prefs.voice / 100
  if (!master) return
  fade(master.gain, prefs.muted ? 0 : 1, 0.015)
  fade(
    music.gain,
    (prefs.music / 100) * (narration ? 0.22 : studying ? 0.52 : 1),
    0.22,
  )
  fade(effects.gain, prefs.effects / 100)
  fade(
    rain.gain,
    (prefs.rain / 100) *
      [0.56, 1, 0.65, 0.42, 0.72][scene] *
      (narration ? 0.3 : studying ? 0.78 : 1),
    0.18,
  )
  // Indoors the thunder loop plays (already heard through walls), outdoors
  // the open field recording. The filter only shades each room.
  const inside = scene !== 1 && indoorReady
  fade(outdoorBed.gain, inside ? 0 : 1, 0.5)
  fade(indoorBed.gain, inside ? 0.8 : 0, 0.5)
  fade(
    weatherFilter.frequency,
    (inside ? [4200, 7400, 5000, 3000, 6000] : [1550, 7400, 2200, 1150, 2800])[
      scene
    ],
    0.22,
  )
}

// Blend the end of a recording into its opening at equal power, so it can
// loop from `seconds` on without a seam.
async function loadRain(data = window.rainAudio, seconds = 4) {
  const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0))
  const bed = await ctx.decodeAudioData(bytes.buffer)
  const overlap = Math.round(bed.sampleRate * seconds)
  for (let ch = 0; ch < bed.numberOfChannels; ch++) {
    const data = bed.getChannelData(ch)
    for (let i = 0; i < overlap; i++) {
      const j = data.length - overlap + i
      const angle = ((i / overlap) * Math.PI) / 2
      data[j] = data[j] * Math.cos(angle) + data[i] * Math.sin(angle)
    }
  }
  return bed
}
function syntheticRain() {
  const sr = ctx.sampleRate
  const bed = ctx.createBuffer(2, Math.round(sr * 7.7), sr)
  for (let ch = 0; ch < 2; ch++) {
    const data = bed.getChannelData(ch)
    let mid = 0,
      low = 0
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1
      mid += 0.18 * (white - mid)
      low += 0.017 * (mid - low)
      data[i] = 0.028 * white + 0.094 * mid + 0.18 * low
    }
    for (let d = 0; d < 460; d++) {
      const start = Math.floor(Math.random() * data.length)
      const length = Math.floor(sr * (0.012 + Math.random() * 0.067))
      const angle = (Math.PI * 2 * (550 + Math.random() * 2400)) / sr
      const level = 0.012 + 0.084 * Math.random() ** 3
      for (let j = 0; j < length; j++) {
        const u = j / length
        data[(start + j) % data.length] +=
          level *
          Math.min(1, u * 22) *
          (1 - u) ** 4 *
          (Math.sin(j * angle * (1 + u * 0.16)) + 0.45 * (Math.random() - 0.5))
      }
    }
  }
  return bed
}
async function makeRain() {
  weatherFilter = ctx.createBiquadFilter()
  weatherFilter.type = 'lowpass'
  weatherFilter.Q.value = -4
  weatherFilter.frequency.value = 1500
  weatherFilter.connect(rain)
  outdoorBed = gain(weatherFilter, 1)
  indoorBed = gain(weatherFilter, 0)
  const source = ctx.createBufferSource()
  try {
    source.buffer = await loadRain()
    source.loopStart = 4
  } catch {
    source.buffer = syntheticRain()
  }
  source.loop = true
  const intro = gain(outdoorBed)
  source.connect(intro)
  source.start(0, source.loopStart)
  fade(intro.gain, 1, 0.14)
  // Rain and Thunder Loop (DoKashiteru, CC-BY 3.0) for rooms indoors.
  try {
    const inside = ctx.createBufferSource()
    inside.buffer = await loadRain(window.rainIndoor, 1.5)
    inside.loopStart = 1.5
    inside.loop = true
    inside.connect(indoorBed)
    inside.start(0, 1.5)
    indoorReady = true
    mix()
  } catch {
    /* Without it, the field recording plays everywhere. */
  }
}

function envelope(to, at, level, attack, duration) {
  const g = gain(to)
  g.gain.setValueAtTime(0, at)
  g.gain.linearRampToValueAtTime(level, at + attack)
  g.gain.exponentialRampToValueAtTime(0.00001, at + duration)
  return g
}
function tone(to, hz, at, level, attack, duration, shape = 'sine') {
  const o = ctx.createOscillator()
  o.type = shape
  o.frequency.value = hz
  o.connect(envelope(to, at, level, attack, duration))
  o.start(at)
  o.stop(at + duration + 0.01)
}
// Slow, open voicings. Keep space between phrases and let the keys ring out.
const score = [
  [38, 57, 61, 64],
  [33, 56, 59, 64],
  [35, 54, 57, 62],
  [30, 52, 57, 61],
  [31, 54, 59, 62],
  [38, 54, 57, 64],
  [40, 55, 59, 62],
  [33, 52, 59, 62],
]
const phrases = [
  [69, null, 66, 64],
  [null, 64, 69, null],
  [66, 62, null, 61],
  [null, null, null, null],
  [59, 62, 69, null],
  [null, 66, 64, 62],
  [67, null, 64, 59],
  [61, 64, null, null],
]
const hz = (n) => 440 * 2 ** ((n - 69) / 12)
// Three pieces share a key so each can lead into the next.
const pieces = [
  {
    chords: [0, 1, 2, 3, 4, 5, 6, 7],
    bridge: [4, 6, 3, 2, 4, 2, 6, 7],
    bpm: 80,
  },
  {
    chords: [4, 3, 2, 5, 6, 3, 4, 7],
    bridge: [2, 3, 4, 5, 2, 1, 6, 7],
    bpm: 84,
  },
  {
    chords: [2, 4, 0, 1, 2, 3, 6, 7],
    bridge: [6, 4, 3, 2, 4, 6, 7, 0],
    bpm: 76,
  },
]
let nextBar = 0,
  bar = 0,
  band
function switchMusic() {
  if (!ctx) return
  if (band) fade(band.gain, 0, 0.24)
  band = gain(music)
  fade(band.gain, 1, 0.35)
  bar = 0
  nextBar = ctx.currentTime + 0.08
  compose()
}
function compose() {
  if (ctx.state !== 'running' || prefs.muted || !prefs.music) return
  if (nextBar < ctx.currentTime) nextBar = ctx.currentTime + 0.07
  if (nextBar > ctx.currentTime + 0.5) return
  const beats = prefs.style === 'beats'
  const bars = beats ? 48 : 16
  const part = bar % bars
  const piece = pieces[Math.floor(bar / bars) % pieces.length]
  const section = Math.floor(part / 8)
  const bridge = beats ? section === 2 || section === 4 : section === 1
  const index = (bridge ? piece.bridge : piece.chords)[part % 8]
  if (beats) {
    const beat = 60 / piece.bpm
    groove(index, beat, part)
    nextBar += 4 * beat
  } else {
    ambient(index, section)
    nextBar += (8 * 60) / 64
  }
  bar++
}
function brush(at, freq, level, length) {
  const noise = ctx.createBufferSource()
  noise.buffer = footNoise
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = freq
  filter.Q.value = 0.85
  noise.connect(filter).connect(envelope(band, at, level, 0.004, length))
  noise.start(at, Math.random() * 0.18, length)
}
function groove(index, beat, part) {
  const [bass, ...keys] = score[index]
  const at = (pos) => nextBar + pos * beat
  const sparse =
    (part >= 4 && part < 8) || (part >= 24 && part < 28) || part >= 46
  const piano = (note, time, volume) => {
    tone(band, hz(note), time, volume, 0.022, 3.8)
    tone(band, hz(note) * 2.004, time, volume * 0.23, 0.012, 1.65)
    tone(band, hz(note) * 3, time, volume * 0.065, 0.009, 0.65)
  }
  keys.forEach((n, i) => piano(n, at(0.03 + i * 0.026), 0.043))
  tone(band, hz(bass), nextBar, 0.083, 0.04, 5)
  if (part % 4 !== 3) {
    const offset = part % 2 ? 2.56 : 1.56
    keys.slice(0, 2).forEach((n, i) => piano(n, at(offset + i * 0.03), 0.024))
    if (!sparse) tone(band, hz(bass + 12), at(2.55), 0.035, 0.035, 1.8)
  }
  if (part % 8 < 6) {
    const notes = phrases[index]
    for (const i of [part % 2, 2 + (part % 2)])
      if (notes[i] && (i < 2 || !sparse))
        piano(notes[i], at(i < 2 ? 0.56 : 3.05), 0.03)
  }
  if (sparse) return
  for (const pos of [0, part % 4 === 2 ? 2.55 : 2]) {
    const time = at(pos)
    const kick = ctx.createOscillator()
    kick.frequency.setValueAtTime(116, time)
    kick.frequency.exponentialRampToValueAtTime(50, time + 0.085)
    kick.connect(envelope(band, time, 0.125, 0.007, 0.42))
    kick.start(time)
    kick.stop(time + 0.43)
  }
  for (const pos of [1, 3]) {
    const time = at(pos + 0.034)
    brush(time, 1450, 0.095, 0.21)
    tone(band, 183, time, 0.035, 0.006, 0.19)
  }
  for (let i = 0; i < 8; i++) {
    if (part % 8 === 7 && i > 4) break
    brush(
      at(i / 2 + (i % 2 ? 0.055 : 0)),
      6100,
      (i % 2 ? 0.019 : 0.033) * (0.9 + Math.random() * 0.2),
      0.092,
    )
  }
}
function ambient(index, section) {
  const beat = 60 / 64,
    chord = score[index]
  chord.forEach((note, i) => {
    tone(band, hz(note), nextBar + i * 0.09, i ? 0.046 : 0.067, 1.35, 10.4)
    tone(band, hz(note) * 2.003, nextBar + i * 0.09, 0.009, 1.6, 8.5)
  })
  const notes = phrases[index]
  notes.forEach((note, i) => {
    if (note === null || (section && i % 2 === 0)) return
    const time = nextBar + beat * [0.5, 2, 4, 5.5][i]
    tone(band, hz(note), time, 0.048, 0.045, 4.7)
    tone(band, hz(note) * 2, time, 0.009, 0.025, 1.55)
  })
}
function start() {
  if (document.hidden || prefs.muted || ctx?.state === 'running') return
  try {
    if (!ctx) {
      ctx = new AudioContext()
      master = gain(ctx.destination)
      music = gain(master)
      effects = gain(master)
      rain = gain(master)
      footNoise = ctx.createBuffer(
        1,
        Math.floor(ctx.sampleRate * 0.5),
        ctx.sampleRate,
      )
      const data = footNoise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
      makeRain()
      switchMusic()
      mix()
      setInterval(compose, 250)
    }
    ctx
      .resume()
      .then(compose)
      .catch(() => {})
  } catch {
    /* Browsers without Web Audio remain playable. */
  }
}
if (typeof document !== 'undefined') {
  for (const evt of ['pointerdown', 'keydown', 'click'])
    document.addEventListener(evt, start, true)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopVoice()
    if (document.hidden) ctx?.suspend().catch(() => {})
    else if (ctx) start()
  })
  document.addEventListener(
    'click',
    (e) => {
      const action = e.target.closest('button')?.dataset.a
      if (
        [
          'menu',
          'accept',
          'teacher',
          'book',
          'journal',
          'help',
          'ref',
          'run',
          'next',
        ].includes(action)
      )
        cue('tap')
    },
    true,
  )
}
export function focusSound(value) {
  studying = value
  mix()
}
export function locationSound(value) {
  scene = value
  mix()
}
// Rewards: [frequency, start, level, length, shape]. Two bright coin notes, a
// glassy sparkle for knowledge points and a fanfare with a closing chord.
const jingles = {
  coins: [
    [988, 0, 0.034, 0.12, 'square'],
    [1319, 0.08, 0.034, 0.5, 'square'],
    [2637, 0.08, 0.014, 0.35, 'sine'],
  ],
  wp: [
    ...[1047, 1319, 1568, 2093, 2637].map((hz, i) => [
      hz,
      i * 0.06,
      0.06,
      0.65,
      'sine',
    ]),
    [1047, 0.02, 0.03, 0.8, 'triangle'],
    [3136, 0.34, 0.025, 0.8, 'sine'],
  ],
  levelup: [
    ...[523, 659, 784].map((hz, i) => [hz, i * 0.1, 0.1, 0.22, 'triangle']),
    ...[523, 659, 784].map((hz, i) => [hz, i * 0.1, 0.02, 0.16, 'square']),
    ...[523, 659, 784, 1047].map((hz) => [hz, 0.32, 0.075, 1.5, 'triangle']),
    [1047, 0.32, 0.022, 0.7, 'square'],
    [131, 0.32, 0.12, 1.2, 'sine'],
    ...[1568, 2093, 2637, 3136].map((hz, i) => [
      hz,
      0.5 + i * 0.08,
      0.03,
      0.7,
      'sine',
    ]),
  ],
}
export function cue(event) {
  if (!effects || prefs.muted || !prefs.effects) return
  if (jingles[event]) {
    for (const [hz, at, level, length, shape] of jingles[event])
      tone(effects, hz, ctx.currentTime + at, level, 0.006, length, shape)
    return
  }
  const notes = {
    tap: [490],
    door: [247, 370],
    pass: [392, 494, 587],
    coin: [587, 784],
    retry: [294, 247],
    // A printer rattling, then a pick-up for things put in the bag.
    print: [196, 220, 196, 220, 196, 220, 262],
    item: [523, 659, 784],
  }[event]
  const short = event === 'tap' || event === 'print'
  notes.forEach((freq, i) =>
    tone(
      effects,
      freq,
      ctx.currentTime + i * (event === 'print' ? 0.07 : 0.095),
      short ? 0.046 : 0.072,
      0.008,
      short ? 0.08 : 0.42,
    ),
  )
}
export function arcadeNote(i) {
  if (effects && !prefs.muted && prefs.effects)
    tone(
      effects,
      hz(57 + [0, 2, 4, 5, 7, 9, 11, 12, 14][i]),
      ctx.currentTime,
      0.15,
      0.004,
      0.35,
      'triangle',
    )
}
export function stepSound(foot = 1) {
  if (!effects || prefs.muted || !prefs.effects) return
  const at = ctx.currentTime + 0.012 * Math.random()
  const weight = 0.96 + foot * 0.055 + (Math.random() - 0.5) * 0.25
  const length = 0.128 + 0.042 * Math.random()
  const source = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter()
  source.buffer = footNoise
  filter.type = 'bandpass'
  filter.frequency.value =
    [630, 3100, 920, 1300, 1650][scene] *
    (0.85 + Math.random() * 0.3 - foot * 0.04)
  filter.Q.value = 0.75
  source.playbackRate.value = 0.88 + 0.18 * Math.random()
  source
    .connect(filter)
    .connect(
      envelope(
        effects,
        at,
        0.21 * weight,
        0.006 + Math.random() * 0.008,
        length,
      ),
    )
  source.start(at, Math.random() * 0.18)
  tone(
    effects,
    (scene === 2 ? 140 : 105) + Math.random() * 15 - foot * 4,
    at,
    0.084 * weight,
    0.01,
    length * 0.76,
  )
}

// Without a host the mixer opens as its own window; the settings embed it.
// Whether a quest reads its backstory aloud when it opens.
export const autoRead = () => prefs.autoread && !prefs.muted && prefs.voice > 0
const speakerIcon = (muted) =>
  '<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><path fill="currentColor" d="M1 5h3l4-3h1v12H8l-4-3H1z"/>' +
  (muted
    ? '<path fill="currentColor" d="M10 5h2v1h1v1h-1v2h1v1h-1v1h-2v-1h1V9h-1V7h1V6h-1zM13 5h2v1h-2zm0 5h2v1h-2z"/>'
    : '<path fill="currentColor" d="M11 6h1v4h-1zM13 4h1v1h1v6h-1v1h-1v-1h1V5h-1z"/>') +
  '</svg>'
// Volume sliders, a speaker that mutes everything and a reset. In the
// settings (host given) it is rendered inline; otherwise as its own window.
export function mixer(host) {
  const ui = host || document.createElement('dialog')
  ui.classList.add('mixer')
  if (host) ui.classList.add('inline')
  ui.setAttribute('aria-label', 'Ton einstellen')
  const labels = {
    music: 'Musik',
    voice: 'Stimmen',
    rain: 'Regen',
    effects: 'Schritte & Effekte',
  }
  const head = '<button id="mute" class="mute" type="button"></button>'
  ui.innerHTML =
    (host
      ? '<h3 class="mixhead">Ton & Musik' + head + '</h3><div>'
      : '<div class="bar">Ton & Atmosphäre<button aria-label="Tonfenster schließen">×</button></div><div class="pad"><p class="mixhead">Im Gebäude klingt der Regen gedämpft. Beim Lernen wird die Musik leiser.' +
        head +
        '</p><div class="styles" role="group" aria-label="Spielmusik"><button data-style="calm">Ruhig · 64 BPM</button><button data-style="beats">Lo-Fi · 76–84 BPM</button></div>') +
    Object.entries(labels)
      .map(
        ([id, label]) =>
          '<label>' +
          label +
          '<input type="range" min="0" max="100" name="' +
          id +
          '" value="' +
          prefs[id] +
          '"><output>' +
          prefs[id] +
          ' %</output></label>',
      )
      .join('') +
    '<label class="toggle"><input type="checkbox" id="autoread"><span>Vorgeschichte bei Quests automatisch vorlesen</span></label>' +
    '<div class="row"><button id="default">Zurücksetzen</button></div><small role="status"></small>' +
    (host
      ? '</div>'
      : '<details><summary>Spotify separat öffnen</summary><p>Beim Öffnen wird nur die Spielmusik auf 0 gesetzt. Starte die Playlist in Spotify. Für die Spielmusik wähle oben wieder einen Stil.</p><a href="https://open.spotify.com/playlist/37i9dQZF1DX2PQDq3PdrHQ?utm_source=openai&amp;utm_medium=chatgpt&amp;go=1&amp;nap_web=1&amp;request_id=59b3a2e6-1f5a-42fa-ab34-9b1e1707567d" target="_blank" rel="noopener noreferrer">lofi sleep ↗</a> · <a href="https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn?utm_source=openai&amp;utm_medium=chatgpt&amp;go=1&amp;nap_web=1&amp;request_id=3bf57d0e-17ec-4a68-b4b5-1171733b8165" target="_blank" rel="noopener noreferrer">lofi beats ↗</a></details></div>')
  if (!host) document.body.append(ui)
  const mute = ui.querySelector('#mute')
  const auto = ui.querySelector('#autoread')
  function display() {
    for (const btn of ui.querySelectorAll('[data-style]'))
      btn.setAttribute(
        'aria-pressed',
        String(btn.dataset.style === prefs.style && prefs.music > 0),
      )
    mute.innerHTML = speakerIcon(prefs.muted)
    mute.setAttribute('aria-pressed', String(prefs.muted))
    mute.setAttribute(
      'aria-label',
      prefs.muted ? 'Ton einschalten' : 'Stummschalten',
    )
    mute.title = prefs.muted ? 'Ton einschalten' : 'Stummschalten'
    ui.classList.toggle('muted', prefs.muted)
    auto.checked = prefs.autoread
    for (const input of ui.querySelectorAll('input[type=range]')) {
      input.value = prefs[input.name]
      input.style.setProperty('--v', input.value + '%')
      input.nextElementSibling.textContent = input.value + ' %'
    }
  }
  function change(values) {
    const previous = prefs.style
    Object.assign(prefs, values)
    if (previous !== prefs.style) switchMusic()
    start()
    mix()
    display()
    try {
      localStorage.setItem(key, JSON.stringify(prefs))
    } catch {
      ui.querySelector('small').textContent =
        'Einstellung gilt nur für diese Sitzung.'
    }
  }
  for (const btn of ui.querySelectorAll('[data-style]'))
    btn.onclick = () =>
      change({
        style: btn.dataset.style,
        music: prefs.music || defaults.music,
        muted: false,
      })
  for (const a of ui.querySelectorAll('a'))
    a.onclick = () => change({ music: 0 })
  ui.oninput = (e) => {
    if (e.target.type === 'range') change({ [e.target.name]: +e.target.value })
  }
  ui.onchange = (e) => {
    if (e.target.name === 'effects') cue('pass')
    if (e.target === auto) change({ autoread: auto.checked })
  }
  mute.onclick = () => change({ muted: !prefs.muted })
  ui.querySelector('#default').onclick = () =>
    change({ ...defaults, style: prefs.style })
  display()
  if (host) return
  ui.querySelector('.bar button').onclick = () => ui.close()
  ui.onclose = () => ui.remove()
  ui.showModal()
}
let narration = null
// Only prerecorded dialogue found at build time gets a play button.
export function recording(who, line) {
  return globalThis.book?.voices?.[who + '|' + line]
}
export function readLine(line, who = 4) {
  return clipButton(recording(who, line))
}
// Hide the button when no measured recording is available.
export const recorded = (clip) => (voiceTiming[clip] ? clip : null)
export function speaker(id, part = 'line') {
  return clipButton(recorded(id + '-' + part))
}
export function clipButton(clip) {
  if (!clip) return ''
  return (
    '<button class="speaker" type="button" aria-label="Vorlesen" title="Vorlesen" data-voice="' +
    clip +
    '"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14" stroke="currentColor" stroke-width="2" fill="none"/></svg></button><small class="voiceStatus" role="status"></small>'
  )
}
// Clips that played to the end, so a story heard a moment ago in the
// dialogue box is not read again automatically.
const heard = new Map()
const recent = (clip) => Date.now() - (heard.get(clip) || 0) < 10 * 60e3
export function stopVoice() {
  if (!narration) return
  const { audio, button, lines } = narration
  narration = null
  audio.pause()
  for (const line of lines || []) line.classList.remove('speaking')
  if (button) {
    button.setAttribute('aria-label', 'Vorlesen')
    button.title = 'Vorlesen'
    button.classList.remove('playing')
  }
  mix()
}
// A recording for the dialogue box. Music and rain duck while it is open.
export function voiceClip(name) {
  stopVoice()
  if (prefs.muted || !prefs.voice) return null
  const audio = new Audio('./voices/' + name + '.mp3')
  audio.preload = 'auto'
  audio.addEventListener('ended', () => heard.set(name, Date.now()))
  narration = { audio, button: null }
  mix()
  return {
    audio,
    stop() {
      if (narration?.audio === audio) stopVoice()
      else audio.pause()
    },
  }
}
// Plays a button's clips one after another. In a block marked data-parts,
// the line being read (data-part, same order) is highlighted.
function playClips(button, status) {
  const clips = button.dataset.voice.split(' ')
  const lines = [
    ...(button.closest('[data-parts]')?.querySelectorAll('[data-part]') || []),
  ]
  let i = 0
  button.setAttribute('aria-label', 'Vorlesen stoppen')
  button.title = 'Vorlesen stoppen'
  button.classList.add('playing')
  const next = () => {
    lines.forEach((line, j) => line.classList.toggle('speaking', j === i))
    const audio = new Audio('./voices/' + clips[i] + '.mp3')
    narration = { button, audio, lines }
    mix()
    audio.onended = () => {
      if (narration?.audio !== audio) return
      heard.set(clips[i], Date.now())
      if (++i < clips.length) next()
      else stopVoice()
    }
    audio.play().catch(() => {
      if (narration?.audio !== audio) return
      // A missing part is skipped; the rest of the story still plays.
      if (++i < clips.length) return next()
      stopVoice()
      if (status)
        status.textContent =
          'Aufnahme nicht verfügbar. Prüfe den Ordner dist/voices.'
    })
  }
  next()
}
// Reads a quest's backstory when it opens, if the setting is on and the
// same recordings did not just play in full.
export function autoPlay(button) {
  if (!button || !autoRead() || narration) return
  if (button.dataset.voice.split(' ').every(recent)) return
  playClips(button, button.nextElementSibling)
}
if (typeof document !== 'undefined')
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-voice]')
    if (!button) return
    const stop = narration?.button === button
    stopVoice()
    const status = button.nextElementSibling
    status.textContent = ''
    if (stop) return
    if (prefs.muted || !prefs.voice) {
      status.textContent = 'Aktiviere die Stimmen unter Ton & Musik.'
      return
    }
    playClips(button, status)
  })
