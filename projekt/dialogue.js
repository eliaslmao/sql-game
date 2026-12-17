// Dialogue box in the office: text types in step with the recorded voice,
// long text is split into pages, and the voice pauses at the end of a page
// until the player continues (Space, Enter, E or a click).
import { voiceTiming } from './voice-timing.js'

// Sentences with their character range: [from, to) without trailing spaces.
export function sentences(text) {
  const out = []
  const re = /[^.!?…]+(?:[.!?…]+[“”"»«')]*|$)\s*/g
  // Keep the indices in the displayed text, including dots in file names.
  const boundaries = text.replace(/(?<=[\p{L}\d])\.(?=[\p{L}\d])/gu, '·')
  for (const m of boundaries.matchAll(re)) {
    const raw = m[0]
    if (!raw.trim()) continue
    out.push([m.index, m.index + raw.trimEnd().length])
  }
  return out
}
// Places the sentence boundaries into the measured pauses of a recording.
// Each boundary takes the pause closest to where it is expected by the
// share of characters, longer pauses preferred, in order. Returns for every
// sentence [start, end] in seconds.
export function align(text, timing) {
  const parts = sentences(text)
  if (!parts.length) return []
  const [, start, end, flat] = timing
  const gaps = []
  for (let i = 0; i + 1 < flat.length; i += 2) gaps.push([flat[i], flat[i + 1]])
  const total = parts.at(-1)[1] - parts[0][0] || 1
  const expect = parts
    .slice(0, -1)
    .map(([, to]) => start + ((end - start) * (to - parts[0][0])) / total)
  const SKIP = 0.9
  let states = new Map([[0, { cost: 0, path: [] }]])
  for (const e of expect) {
    const next = new Map()
    const put = (j, cost, path) => {
      const old = next.get(j)
      if (!old || old.cost > cost) next.set(j, { cost, path })
    }
    for (const [j, s] of states) {
      put(j, s.cost + SKIP, [...s.path, -1])
      for (let g = j; g < gaps.length; g++) {
        const [a, z] = gaps[g]
        put(g + 1, s.cost + Math.abs((a + z) / 2 - e) - 0.4 * (z - a), [
          ...s.path,
          g,
        ])
      }
    }
    states = next
  }
  const best = [...states.values()].sort((a, b) => a.cost - b.cost)[0].path
  const out = []
  let from = start
  parts.forEach((_, i) => {
    if (i === parts.length - 1) return out.push([from, Math.max(from, end)])
    const g = best[i]
    const [a, z] =
      g >= 0 ? gaps[g] : [Math.max(from, expect[i]), Math.max(from, expect[i])]
    out.push([from, Math.max(from, a)])
    from = Math.max(from, z)
  })
  return out
}
// Maps between time and the number of visible characters.
export function clock(text, timing) {
  const parts = sentences(text)
  const times = align(text, timing)
  return {
    chars(t) {
      let shown = 0
      parts.forEach(([from, to], i) => {
        const [a, b] = times[i]
        if (t >= b) shown = to
        else if (t > a)
          shown = Math.max(shown, from + ((to - from) * (t - a)) / (b - a || 1))
      })
      return Math.floor(shown)
    },
    time(c) {
      for (const [i, [from, to]] of parts.entries()) {
        const [a, b] = times[i]
        if (c <= from) return a
        if (c <= to) return a + ((b - a) * (c - from)) / (to - from || 1)
      }
      return times.at(-1)?.[1] ?? 0
    },
  }
}
// Splits text into pages that fit the box. Pages end at sentence ends; only a
// sentence that fills a whole page on its own is cut between words.
export function paginate(text, fits) {
  const pages = []
  let from = null,
    to = null
  const flush = () => {
    if (from !== null) pages.push([from, to])
    from = to = null
  }
  for (const [a, b] of sentences(text)) {
    if (from !== null && fits(text.slice(from, b))) {
      to = b
      continue
    }
    flush()
    if (fits(text.slice(a, b))) {
      from = a
      to = b
      continue
    }
    // Too long for one page: fill pages word by word.
    let i = a
    while (i < b) {
      let j = i
      for (const m of text.slice(i, b).matchAll(/\S+/g)) {
        const k = i + m.index + m[0].length
        if (j > i && !fits(text.slice(i, k))) break
        j = k
      }
      if (j >= b) {
        from = i
        to = b
        break
      }
      pages.push([i, j])
      i = j
      while (text[i] === ' ') i++
    }
  }
  flush()
  return pages
}

const TYPE = 42 // characters per second without a voice
export function dialogue({ root, pause, voice, cue }) {
  const box = document.createElement('div')
  box.id = 'talk'
  box.hidden = true
  box.innerHTML =
    '<div class="talkbox" role="dialog" aria-live="polite"><div class="who"><span class="face"></span><b></b><small></small></div><p class="say"><span class="shown"></span><span class="rest" aria-hidden="true"></span></p><p class="say measure" aria-hidden="true"></p><i class="more" aria-hidden="true">▼</i><div class="choices"></div></div>'
  root.append(box)
  const el = (s) => box.querySelector(s)
  const frameEl = el('.talkbox'),
    say = el('.say'),
    measure = el('.measure'),
    shown = el('.shown'),
    rest = el('.rest'),
    choices = el('.choices')
  let talk = null,
    frame = 0
  function place() {
    const canvas = root.querySelector('canvas')
    if (!canvas) return
    const c = canvas.getBoundingClientRect(),
      r = root.getBoundingClientRect()
    // On a small office the box hangs below it instead of covering it.
    const below = c.height < 300 && r.bottom - c.bottom > 150
    box.classList.toggle('below', below)
    Object.assign(box.style, {
      left: c.left - r.left + 'px',
      top: c.top - r.top + 'px',
      width: c.width + 'px',
      height: c.height + (below ? 150 : 0) + 'px',
    })
  }
  addEventListener('resize', () => {
    if (!talk) return
    place()
    // New width: lay out the pages again and keep the current sentence.
    const at = talk.pages[talk.page][0]
    layout()
    talk.page = Math.max(
      0,
      talk.pages.findLastIndex(([from]) => from <= at),
    )
    show(talk.page)
  })
  function layout() {
    measure.style.width = say.clientWidth + 'px'
    const max = say.clientHeight + 1
    talk.pages = paginate(talk.text, (s) => {
      measure.textContent = s
      return measure.scrollHeight <= max
    })
  }
  function show(i) {
    const t = talk
    t.page = i
    t.done = false
    t.typed = t.pages[i][0]
    frameEl.classList.remove('waiting', 'asking')
    choices.innerHTML = ''
    draw()
    if (t.audio && !t.failed) {
      const begin = t.clock.time(t.pages[i][0])
      if (t.audio.currentTime < begin - 0.15 || i === 0)
        t.audio.currentTime = i ? begin : 0
      t.audio.play().catch(() => (t.failed = true))
    }
  }
  function draw() {
    const t = talk,
      [from, to] = t.pages[t.page],
      upto = Math.max(from, Math.min(to, t.typed))
    shown.textContent = t.text.slice(from, upto).trimStart()
    rest.textContent = t.text.slice(upto, to)
  }
  function finishPage() {
    const t = talk
    t.typed = t.pages[t.page][1]
    t.done = true
    draw()
    const last = t.page === t.pages.length - 1
    if (last && t.choices.length) {
      frameEl.classList.add('asking')
      choices.innerHTML = answers(t.choices)
      choices.querySelector('button').focus({ preventScroll: true })
    } else frameEl.classList.add('waiting')
  }
  const answers = (list) =>
    list
      .map(
        ([label, action], i) =>
          '<button ' +
          (typeof action === 'string'
            ? 'data-a="' + action + '"'
            : 'data-choice="' + i + '"') +
          (i ? '' : ' class="primary"') +
          '>' +
          label +
          '</button>',
      )
      .join('')
  function tick(now) {
    const t = talk
    if (!t) return
    const dt = Math.min(0.1, (now - (t.last || now)) / 1000)
    t.last = now
    const [, to] = t.pages[t.page]
    const voiced = t.audio && !t.failed && t.started
    // The voice stops at the end of the page, even if the text was skipped.
    if (
      voiced &&
      !t.audio.paused &&
      (t.audio.currentTime >= t.clock.time(to) - 0.02 || t.audio.ended)
    ) {
      t.audio.pause()
      if (!t.done) finishPage()
    } else if (!t.done) {
      if (voiced) {
        t.typed = Math.max(t.typed, t.clock.chars(t.audio.currentTime))
        if (t.typed >= to || t.audio.ended) finishPage()
        else draw()
      } else if (!t.audio || t.failed) {
        t.typed += dt * TYPE
        if (t.typed >= to) finishPage()
        else draw()
      }
    }
    frame = requestAnimationFrame(tick)
  }
  function advance() {
    const t = talk
    if (!t) return
    if (!t.done) return finishPage()
    if (t.page + 1 < t.pages.length) {
      cue?.('tap')
      return show(t.page + 1)
    }
    if (t.choices.length) return
    end(true)
  }
  // quiet: another window takes over, so no callback runs.
  function end(finished = false, quiet = false) {
    const t = talk
    if (!t) return
    talk = null
    cancelAnimationFrame(frame)
    t.audio?.pause()
    t.stop?.()
    box.hidden = true
    if (quiet) return
    pause(false)
    root.querySelector('canvas')?.focus({ preventScroll: true })
    if (finished) t.onEnd?.()
    else t.onCancel?.()
  }
  function open({
    name,
    role = '',
    face = '',
    text,
    voice: clip,
    choices: options = [],
    onEnd,
    onCancel,
  }) {
    end(false, true)
    pause(true)
    box.hidden = false
    place()
    el('.face').innerHTML = face
    el('.who b').textContent = name
    el('.who small').textContent = role
    talk = { text, choices: options, onEnd, onCancel: onCancel ?? onEnd }
    // A question keeps the right side free for its answers from the start,
    // so neither the box nor the text moves when they appear.
    frameEl.classList.toggle('question', options.length > 0)
    frameEl.style.setProperty('--options', options.length)
    // The answers sit at the right edge, as wide as the longest one.
    if (options.length) {
      choices.innerHTML = answers(options)
      choices.style.width = 'max-content'
      const wide = Math.ceil(choices.getBoundingClientRect().width) + 1
      choices.style.width = ''
      choices.innerHTML = ''
      frameEl.style.setProperty('--wide', wide + 'px')
    }
    layout()
    // Only recorded clips play. Unvoiced lines run as text.
    const media = clip && voiceTiming[clip] ? voice(clip) : null
    if (media) {
      const t = talk
      t.audio = media.audio
      t.stop = media.stop
      const timing = voiceTiming[clip]
      const fallback = () =>
        (t.clock = clock(text, [
          t.audio.duration || 1,
          0,
          t.audio.duration || 1,
          [],
        ]))
      if (timing) t.clock = clock(text, timing)
      t.audio.onplaying = () => {
        if (!t.clock) fallback()
        t.started = true
      }
      t.audio.onerror = () => (t.failed = true)
      if (!timing) t.clock = clock(text, [1, 0, 1, []])
      t.audio.onloadedmetadata = () => {
        if (!timing) fallback()
      }
    }
    show(0)
    talk.last = 0
    frame = requestAnimationFrame(tick)
  }
  // The mouse moves the same cursor as the keys.
  box.addEventListener('pointermove', (e) =>
    e.target.closest('.choices button')?.focus({ preventScroll: true }),
  )
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-choice]')
    if (b && talk) {
      const fn = talk.choices[+b.dataset.choice][1]
      end(true)
      fn()
      return
    }
    if (e.target.closest('[data-a]')) return
    advance()
  })
  addEventListener(
    'keydown',
    (e) => {
      if (!talk || e.ctrlKey || e.metaKey || e.altKey) return
      if (document.querySelector('dialog[open]')) return
      const k = e.key.toLowerCase()
      if (k === 'escape') {
        e.preventDefault()
        e.stopPropagation()
        return end()
      }
      if (frameEl.classList.contains('asking')) {
        // Options stand one below the other: W/S or the arrows move the
        // cursor, Space, Enter or E picks the marked option.
        const list = [...choices.querySelectorAll('button')]
        const i = list.indexOf(document.activeElement)
        const d = ['arrowup', 'arrowleft', 'w', 'a'].includes(k)
          ? -1
          : ['arrowdown', 'arrowright', 's', 'd'].includes(k)
            ? 1
            : 0
        if (d) {
          e.preventDefault()
          e.stopPropagation()
          list[
            i < 0
              ? d > 0
                ? 0
                : list.length - 1
              : (i + d + list.length) % list.length
          ]?.focus()
          cue?.('tap')
        } else if ([' ', 'enter', 'e'].includes(k) && (i < 0 || k === 'e')) {
          e.preventDefault()
          e.stopPropagation()
          if (!e.repeat) list[Math.max(0, i)]?.click()
        }
        return
      }
      if ([' ', 'enter', 'e'].includes(k)) {
        e.preventDefault()
        e.stopPropagation()
        if (!e.repeat) advance()
      }
    },
    true,
  )
  return { open, end, active: () => !!talk }
}
