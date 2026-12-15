// The studio's lost film. One reel per chapter, choices persist across visits.
import { cast } from './campaign.js'
import { arcadeNote as sound, readLine } from './sound.js'
export const scenes = [
  [
    'Die Schachtel',
    'Juna',
    'Unter dem Scanner liegt eine Blechdose mit einem einzigen Bild. Ein Junge steht im Regen vor der Aula. Auf der Rückseite steht „Für den letzten Abend“.',
    'Wir hängen das Bild ans Brett.',
    'Wir zeigen es erst der Familie.',
    'Am Brett erkennt ein Gast den Jungen als den früheren Vorführer.',
    'Ari tippt auf das Foto. „Das ist Papa. In dem Regen hat er die erste Vorstellung ausverkauft.“',
  ],
  [
    'Die Melodie',
    'Milo',
    'Aus der Dose fällt ein Notenblatt. Die letzte Zeile ist leer. Ich könnte sie nachspielen, aber der Synthesizer von damals klingt furchtbar.',
    'Spiel es auf dem alten Gerät.',
    'Mach eine neue Aufnahme.',
    'Ein kratziger Walzer hallt durchs Foyer. Juna summt die fehlende Zeile mit.',
    'Milo nimmt mit dem Mikrofon einen Rhythmus aus Stempeln und Scannerpiepen auf.',
  ],
  [
    'Der Anruf',
    'Ari',
    'Eine Frau aus Amsterdam hört die Melodie im Hintergrund. Sie war die Pianistin. Wir könnten sie für die Premiere einfliegen.',
    'Schick ihr eine Einladung.',
    'Bitte sie um einen Liveanruf.',
    'Sie schickt ein Foto ihrer Bordkarte und schreibt „Erste Reihe, bitte“.',
    'Sie richtet die Kamera auf ihr altes Klavier. Auf dem Deckel steht dieselbe Nummer wie auf der Dose.',
  ],
  [
    'Die zweite Rolle',
    'Nika',
    'Auf dem Transportband ist noch ein Film aufgetaucht. Die Dose trägt eine Warnung. „Erst nach dem Abspann öffnen.“',
    'Wir warten. Versprochen.',
    'Gegen das Licht halten.',
    'Du gibst Juna den Schlüssel zum Archiv. Sie steckt ihn an ihr rosa Band.',
    'Im Licht siehst du die Silhouette eines Kindes mit einer riesigen Kamera.',
  ],
  [
    'Der Katalog',
    'Milo',
    'Der alte Vorführer hat nie Titel verwendet. Die Rollen heißen einfach 1, 2 und 3. Wie nennen wir die restaurierte Fassung?',
    'Die letzte Vorstellung',
    'Bis morgen, Studio 11',
    'Der Setzer zeichnet einen Mond über die Buchstaben.',
    'Auf dem Plakat geht eine kleine Sonne hinter der Aula auf.',
  ],
  [
    'Die fehlende Minute',
    'Juna',
    'Die Tonspur bricht genau da ab, wo Papa in die Kamera schaut. Wir haben nur sein Lachen auf einer zweiten Kassette.',
    'Ein Stück Stille lassen.',
    'Das Lachen einsetzen.',
    'Im Vorführraum wird es für eine Minute so still, dass man Regen auf dem Dach hört.',
    'Ari lacht an derselben Stelle mit. Zwei Generationen im gleichen Takt.',
  ],
  [
    'Die Leinwand',
    'Nika',
    'Wir können die Aufführung in den Hof übertragen. Die Leute von gegenüber würden vom Balkon aus zusehen.',
    'Hofkino einschalten.',
    'Lieber im kleinen Kreis.',
    'Auf fünf Balkonen gehen Lichter an. Irgendjemand stellt einen Topf Popcorn aufs Fensterbrett.',
    'Wir legen Decken in die erste Reihe und lassen den Projektor leiser laufen.',
  ],
  [
    'Das Plakat',
    'Ari',
    'Auf dem Plakat ist noch Platz für eine Zeile. Ich hätte nie geglaubt, dass wir die alte Anlage wieder zum Laufen bringen.',
    'Für die Crew hinter der Leinwand',
    'Für alle, die geblieben sind',
    'Die Technikerin fotografiert das Plakat und schickt es ihrer Nachtschicht.',
    'Die Nachbarn kleben ihre alten Eintrittskarten als Rahmen um den Aushang.',
  ],
  [
    'Der zweite Schlüssel',
    'Juna',
    'Vor dem letzten Test finde ich in Papas Mantel einen kleinen Messingschlüssel. Er passt zum Schalter fürs alte Leuchtschild.',
    'Ich schalte es mit dir ein.',
    'Hol Ari dazu.',
    'Juna legt ihre Hand auf deine. Erst flackert das S, dann strahlt der ganze Schriftzug.',
    'Die Geschwister zählen gleichzeitig bis drei. Das Schild leuchtet zum ersten Mal seit Jahren.',
  ],
  [
    'Nach dem Abspann',
    'Juna',
    'Die letzte Rolle zeigt zwei Kinder, die so tun, als würden sie ein Kino führen. Ari verkauft Bonbons. Ich schiebe eine viel zu große Filmrolle durch den Flur. Papa fragt, wer morgen aufschließt.',
    'Schließ morgen mit mir auf.',
    'Gib den Schlüssel weiter.',
    'Wir hängen einen Zettel ans Brett. Morgen um zehn gibt es eine neue Vorstellung. Eintritt frei.',
    'Juna legt den Schlüssel in den Umschlag für die nächste Schicht. Darauf steht „Für den ersten Abend“.',
  ],
]
const titles = [
  'Lichterpult',
  'Kabelsalat',
  'Requisiten',
  'Filmarchiv',
  'Tonprobe',
  'Leuchtreklame',
]
const rules = [
  'Schalte alle Lampen aus. Ein Druck kippt das Feld und seine direkten Nachbarn. Tipp: Arbeite von oben nach unten. Drücke unter einer brennenden Lampe.',
  'Drehe die Rohrstücke, bis alle Enden einen Anschluss haben. Kein Kabel darf am Rand oder im Leeren enden. Zahlen zeigen offene Enden.',
  'Schiebe die Goldkisten auf die markierten Ziele. Du kannst nur eine Kiste schieben, nie ziehen. Pfeiltasten oder Steuerkreuz. Z macht einen Zug rückgängig.',
  'Finde alle gleichen Bildpaare. Merke dir die Positionen, wenn die Bilder wieder verschwinden.',
  'Merke dir die Folge und spiele sie am Pult nach. Jede Runde wird um einen Ton länger. Fehler starten nur die aktuelle Folge neu.',
  'Rekonstruiere das Motiv. Die Zahlen nennen die Längen der leuchtenden Gruppen einer Zeile oder Spalte. Zwischen Gruppen bleibt mindestens ein Feld dunkel. Ein zweiter Klick setzt eine Markierung.',
]
// Arcade cabinet: marquee, CRT screen and a control deck.
const hues = ['#ffd472', '#6fe3a0', '#ff9a5c', '#b99cff', '#6cc4ff', '#ff7ac8']
const px = (x, y, w, h, c) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" fill="' +
  c +
  '"/>'
const svg = (body) =>
  '<svg viewBox="0 0 32 24" shape-rendering="crispEdges" aria-hidden="true">' +
  body +
  '</svg>'
const covers = [
  // Lichterpult: a desk of lamps, some still burning.
  svg(
    px(0, 0, 32, 24, '#1d1838') +
      px(3, 2, 26, 20, '#2c2550') +
      [1, 0, 1, 0, 1, 0, 1, 1, 0]
        .map((on, k) => {
          const x = 6 + (k % 3) * 8,
            y = 4 + Math.floor(k / 3) * 6
          return on
            ? px(x - 1, y - 1, 7, 6, '#ffd47244') +
                px(x, y, 5, 4, '#ffd472') +
                px(x + 1, y + 1, 2, 1, '#fff6d0')
            : px(x, y, 5, 4, '#4a4270')
        })
        .join(''),
  ),
  // Kabelsalat: three crossed cables between plugs.
  svg(
    px(0, 0, 32, 24, '#16233a') +
      [
        ['#f0606f', 'M4 5.5H10V17.5H28'],
        ['#6fe3a0', 'M4 11.5H7V2.5H20V11.5H28'],
        ['#6cc4ff', 'M4 17.5H14V8.5H24V5.5H28'],
      ]
        .map(
          ([c, d]) =>
            '<path d="' +
            d +
            '" stroke="' +
            c +
            '" stroke-width="2" fill="none"/>',
        )
        .join('') +
      [
        [1, 4, '#f0606f'],
        [1, 10, '#6fe3a0'],
        [1, 16, '#6cc4ff'],
        [28, 4, '#6cc4ff'],
        [28, 10, '#6fe3a0'],
        [28, 16, '#f0606f'],
      ]
        .map(
          ([x, y, c]) => px(x, y, 3, 3, '#0b0818') + px(x + 1, y + 1, 1, 1, c),
        )
        .join(''),
  ),
  // Requisiten: crates, a target and the stagehand.
  svg(
    px(0, 0, 32, 24, '#3a2c3f') +
      Array.from({ length: 48 }, (_, k) =>
        (k + Math.floor(k / 8)) % 2
          ? px((k % 8) * 4, Math.floor(k / 8) * 4, 4, 4, '#45354b')
          : '',
      ).join('') +
      px(0, 0, 32, 3, '#6b4f63') +
      px(20, 13, 7, 1, '#ffd472') +
      px(20, 19, 7, 1, '#ffd472') +
      px(20, 13, 1, 7, '#ffd472') +
      px(26, 13, 1, 7, '#ffd472') +
      [
        [9, 8],
        [18, 4],
      ]
        .map(
          ([x, y]) =>
            px(x, y, 7, 7, '#7a4a2a') +
            px(x + 1, y + 1, 5, 5, '#c98a4e') +
            px(x + 3, y + 1, 1, 5, '#7a4a2a') +
            px(x + 1, y + 3, 5, 1, '#7a4a2a'),
        )
        .join('') +
      px(4, 14, 4, 2, '#f0606f') +
      px(5, 16, 3, 3, '#f2c39a') +
      px(4, 19, 4, 3, '#6cc4ff'),
  ),
  // Filmarchiv: memory cards, one matching pair turned over.
  svg(
    px(0, 0, 32, 24, '#1f1a33') +
      Array.from({ length: 8 }, (_, k) => {
        const x = 2 + (k % 4) * 8,
          y = 3 + Math.floor(k / 4) * 10
        return k === 1 || k === 6
          ? px(x, y, 5, 8, '#fff1cf') +
              px(x + 2, y + 2, 1, 4, '#ffb347') +
              px(x + 1, y + 3, 3, 2, '#ffb347')
          : px(x, y, 5, 8, '#6a4fb0') +
              px(x + 1, y + 1, 3, 6, '#8a6fd8') +
              px(x + 2, y + 3, 1, 2, '#6a4fb0')
      }).join(''),
  ),
  // Tonprobe: four sound pads, one lit.
  svg(
    px(0, 0, 32, 24, '#141b33') +
      [
        [5, 2, '#f0606f', '#ff9aa4'],
        [17, 2, '#6fe3a0', '#6fe3a0'],
        [5, 13, '#6cc4ff', '#6cc4ff'],
        [17, 13, '#ffd472', '#ffd472'],
      ]
        .map(([x, y, c, lit], k) =>
          k
            ? px(x, y, 10, 9, c + '88') + px(x + 1, y + 1, 8, 2, c + 'aa')
            : px(x - 1, y - 1, 12, 11, '#f0606f44') +
              px(x, y, 10, 9, lit) +
              px(x + 1, y + 1, 4, 2, '#fff1f2'),
        )
        .join('') +
      px(14, 10, 4, 4, '#141b33'),
  ),
  // Leuchtreklame: a lit pixel heart with its clue bars.
  svg(
    px(0, 0, 32, 24, '#1a1030') +
      '01010111111111101110001000'
        .slice(0, 25)
        .split('')
        .map((v, k) =>
          px(
            12 + (k % 5) * 4,
            4 + Math.floor(k / 5) * 4,
            3,
            3,
            v === '1' ? '#ff7ac8' : '#3a2b55',
          ),
        )
        .join('') +
      [1, 2, 2, 1, 1]
        .map((n, j) => px(10 - n * 3, 5 + j * 4, n * 2, 1, '#fff1cf'))
        .join('') +
      [1, 2, 2, 2, 1]
        .map((n, i) => px(13 + i * 4, 3 - n, 1, n, '#fff1cf'))
        .join(''),
  ),
]
const marquee =
  '<div class="marquee" aria-hidden="true"><span>NACHT·ARCADE</span></div>'
const cabinet = (hue, head, screen, deck) =>
  '<div class="cabinet" style="--hue:' +
  hue +
  '">' +
  marquee +
  '<div class="bezel"><div class="crt"><div class="crt-head">' +
  head +
  '</div>' +
  screen +
  '</div></div><div class="deck"><span class="stick" aria-hidden="true"></span><div class="keys">' +
  deck +
  '</div></div></div>'
const knob = (action, label, color = '#f0606f') =>
  '<button class="knob" style="--k:' +
  color +
  '" data-a="' +
  action +
  '">' +
  label +
  '</button>'
const gifts = [
  'Plakat am Sofa',
  'Neue Kappenfarbe',
  'Goldene Lichterkette',
  'Foyer-Pflanze',
  'Filmpreis am PC',
]
const icons = [
  '☀',
  '☾',
  '♬',
  '✿',
  '⚑',
  '✈',
  '⚓',
  '◆',
  '✦',
  '☂',
  '♞',
  '☕',
  '⚡',
  '☁',
  '♥',
  '♣',
  '♦',
  '♠',
  '⚙',
  '♫',
  '★',
  '✉',
  '☎',
  '◎',
]
const plus = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
]
const dirs = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
]
const sum = (a) => a.reduce((x, y) => x + y, 0)
function random(n) {
  return () => {
    n = (n * 16807) % 2147483647
    return n / 2147483647
  }
}
function shuffle(a, rng) {
  const copy = a.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
const rotate = (i) => (i >> 3) | ((i << 1) & 15)
function groups(arr) {
  return (
    arr
      .join('')
      .split(/0+/)
      .filter(Boolean)
      .map((s) => s.length)
      .join(' ') || '0'
  )
}
export function board(kind, level) {
  const rng = random(level * 941 + kind * 113 + 97)
  const n = [
    3 + Math.min(3, Math.floor(level / 5)),
    4 + Math.floor(level / 5),
    7 + Math.floor(level / 7),
    4 + 2 * Math.floor(level / 10),
    3,
    5 + Math.floor(level / 4),
  ][kind]
  const indices = Array.from({ length: n * n }, (_, i) => i)
  const near = (i, dx, dy) =>
    (i % n) + dx < 0 ||
    (i % n) + dx >= n ||
    Math.floor(i / n) + dy < 0 ||
    Math.floor(i / n) + dy >= n
      ? -1
      : i + dx + dy * n
  let cells = indices.map(() => 0),
    solution = [],
    actor,
    boxes,
    goals,
    history = [],
    found = [],
    shown = [],
    sequence = [],
    round = 3
  const flip = (i) => {
    for (const [x, y] of [[0, 0], ...plus]) {
      const k = near(i, x, y)
      if (k >= 0) cells[k] ^= 1
    }
  }
  const clues = (data) => [
    indices.slice(0, n).map((i) => groups(data.slice(i * n, i * n + n))),
    indices
      .slice(0, n)
      .map((i) => groups(indices.slice(0, n).map((j) => data[j * n + i]))),
  ]
  if (kind === 0) {
    solution = shuffle(indices, rng).slice(0, 3 + level)
    solution.forEach(flip)
    if (!sum(cells)) {
      flip(0)
      solution.push(0)
    }
  }
  if (kind === 1) {
    for (const i of indices) {
      for (const d of [1, 2]) {
        const j = near(i, ...dirs[d])
        if (j >= 0 && (rng() < 0.54 || !cells[i])) {
          cells[i] |= 1 << d
          cells[j] |= 1 << ((d + 2) % 4)
        }
      }
      if (!cells[i]) {
        const d = i % n ? 3 : 0,
          j = near(i, ...dirs[d])
        cells[i] |= 1 << d
        cells[j] |= 1 << ((d + 2) % 4)
      }
    }
    cells.forEach((v, i) => {
      const count = Math.floor(rng() * 4)
      for (let z = 0; z < count; z++) cells[i] = rotate(cells[i])
      for (let z = count; z > 0 && z < 4; z++) solution.push(i)
    })
  }
  if (kind === 2) {
    // Reverse a legal sequence of pushes from a solved warehouse.
    cells = indices.map((i) =>
      i % n === 0 || i % n === n - 1 || i < n || i >= n * n - n ? 1 : 0,
    )
    const open = shuffle(
      indices.filter((i) => !cells[i]),
      rng,
    )
    actor = open[0]
    goals = open.slice(1, 3 + Math.floor(level / 6))
    boxes = goals.slice()
    for (const i of open.slice(10, 12 + Math.floor(level / 4))) cells[i] = 1
    for (let turn = 0; turn < 150 + level * 35; turn++) {
      const options = shuffle(
        dirs
          .map(([x, y], d) => ({
            d,
            j: near(actor, x, y),
            k: near(actor, -x, -y),
          }))
          .filter(({ j }) => !cells[j] && !boxes.includes(j)),
        rng,
      )
      if (!options.length) break
      const pull = options.find(({ k }) => boxes.includes(k))
      const { d, j, k } = pull && rng() < 0.52 ? pull : options[0]
      if (boxes.includes(k) && rng() < 0.65) boxes[boxes.indexOf(k)] = actor
      actor = j
      solution.unshift((d + 2) % 4)
    }
    if (boxes.every((b) => goals.includes(b))) {
      cells = indices.map((i) =>
        i % n === 0 || i % n === n - 1 || i < n || i >= n * n - n ? 1 : 0,
      )
      actor = n * 2 + 1
      boxes = [n * 2 + 2, n * 3 + 2]
      goals = [n * 2 + 4, n * 3 + 4]
      solution = [1, 1, 3, 3, 2, 1, 1]
    }
  }
  if (kind === 3) {
    const half = shuffle(icons, rng).slice(0, (n * n) / 2)
    cells = shuffle([...half, ...half], rng)
    solution = half.flatMap((x) => [cells.indexOf(x), cells.lastIndexOf(x)])
  }
  if (kind === 4) {
    sequence = Array.from({ length: 5 + Math.floor(level / 2) }, () =>
      Math.floor(rng() * 9),
    )
    solution = sequence.flatMap((_, i) =>
      i < 2 ? [] : sequence.slice(0, i + 1),
    )
  }
  if (kind === 5) {
    solution = indices.filter(() => rng() < 0.54)
  }
  const target = clues(indices.map((i) => +solution.includes(i)))
  const gaps = (i) =>
    sum(
      dirs.map(([x, y], d) =>
        Number(
          !!(cells[i] & (1 << d)) &&
            !(cells[near(i, x, y)] & (1 << ((d + 2) % 4))),
        ),
      ),
    )
  function play(i) {
    if (kind === 0) flip(i)
    if (kind === 1) cells[i] = rotate(cells[i])
    if (kind === 2) {
      if (i === -1) {
        if (history.length) [actor, boxes] = history.pop()
        return
      }
      const [dx, dy] = dirs[i],
        j = near(actor, dx, dy),
        k = near(j, dx, dy)
      if (cells[j] || (boxes.includes(j) && (cells[k] || boxes.includes(k))))
        return
      history.push([actor, boxes.slice()])
      if (boxes.includes(j)) boxes[boxes.indexOf(j)] = k
      actor = j
    }
    if (kind === 3) {
      if (shown.length === 2) shown = []
      if (found.includes(i) || shown.includes(i)) return
      shown.push(i)
      if (shown.length === 2 && cells[shown[0]] === cells[i]) {
        found.push(...shown)
        shown = []
      }
    }
    if (kind === 4) {
      if (sequence[shown.length] !== i) {
        shown = []
        return 'miss'
      }
      shown.push(i)
      if (shown.length === round) {
        shown = []
        round++
        return 'next'
      }
    }
    if (kind === 5) cells[i] = (cells[i] + 1) % 3
  }
  const solved = () =>
    [
      () => !sum(cells),
      () => !sum(indices.map(gaps)),
      () => boxes.every((b) => goals.includes(b)),
      () => found.length === n * n,
      () => round > sequence.length,
      () =>
        JSON.stringify(clues(cells.map((x) => +(x === 1)))) ===
        JSON.stringify(target),
    ][kind]()
  function tile(i) {
    if (kind === 0) return [cells[i] ? 'on' : '', cells[i] ? '✦' : '·']
    if (kind === 1)
      return [gaps(i) ? 'broken' : 'wired', ' ╵╶└╷│┌├╴┘─┴┐┤┬┼'[cells[i]]]
    if (kind === 2)
      return [
        cells[i] ? 'wall' : goals.includes(i) ? 'on' : '',
        actor === i
          ? '♟'
          : boxes.includes(i)
            ? '▣'
            : goals.includes(i)
              ? '×'
              : '',
      ]
    if (kind === 3)
      return [
        found.includes(i) ? 'wired' : shown.includes(i) ? 'on' : '',
        found.includes(i) || shown.includes(i) ? cells[i] : '?',
      ]
    if (kind === 4) return ['note', String(i + 1)]
    return [cells[i] === 1 ? 'on' : '', cells[i] === 2 ? '×' : '']
  }
  function render() {
    const hints = kind === 5
    return (
      '<div class="puzzle" style="--n:' +
      n +
      ';' +
      (hints ? 'grid-template-columns:68px repeat(' + n + ',1fr)' : '') +
      '">' +
      (hints
        ? '<span></span>' +
          target[1]
            .map((s) => '<small>' + s.split(' ').join('<br>') + '</small>')
            .join('')
        : '') +
      indices
        .map((i) => {
          const [cls, content] = tile(i)
          return (
            (hints && i % n === 0
              ? '<small>' + target[0][i / n] + '</small>'
              : '') +
            '<button class="' +
            cls +
            '" data-square="' +
            i +
            '" aria-label="Feld ' +
            (i + 1) +
            '" ' +
            (kind === 2 ? 'disabled' : '') +
            '>' +
            content +
            '</button>'
          )
        })
        .join('') +
      '</div>'
    )
  }
  return {
    solution,
    play,
    solved,
    render,
    clear: () => {
      if (shown.length === 2) shown = []
    },
    tone: () => sequence.slice(0, round),
    status: () =>
      [
        'Noch ' + sum(cells) + ' Lichter',
        sum(indices.map(gaps)) + ' offene Enden',
        history.length + ' Züge',
        found.length / 2 + ' von ' + (n * n) / 2 + ' Paaren',
        'Folge ' + round + ' / ' + sequence.length,
        'Leuchtende Felder · ' + cells.filter((x) => x === 1).length,
      ][kind],
  }
}
export function breakRoom({ state, save, panel, btn, row, chapter, refresh }) {
  const s = state.side
  let game = null,
    kind,
    level,
    locked = false,
    timers = []
  const won = () => Object.keys(s).filter((k) => k.startsWith('board')).length
  const films = () => Object.keys(s).filter((k) => k.startsWith('film')).length
  const cancel = () => {
    timers.forEach(clearTimeout)
    timers = []
    locked = false
    game = null
  }
  const later = (fn, ms) => timers.push(setTimeout(fn, ms))
  const solved = (n) =>
    Array.from({ length: 20 }, (_, l) => (s['board' + n + '-' + l] ? 1 : 0))
  const focusFirst = (sel) =>
    requestAnimationFrame(() => document.querySelector(sel)?.focus())
  function home() {
    cancel()
    panel(
      'Spielautomat',
      cabinet(
        hues[0],
        '<b>WÄHLE DEIN SPIEL</b><span>★ ' + won() + ' / 120</span>',
        '<div class="carts">' +
          titles
            .map((t, i) => {
              const got = solved(i)
              return (
                '<button class="cart" style="--hue:' +
                hues[i] +
                '" data-a="fun-list-' +
                i +
                '"><span class="cover">' +
                covers[i] +
                '</span><b>' +
                t +
                '</b><span class="lv">LEVEL ' +
                sum(got) +
                ' / 20</span><span class="pips">' +
                got
                  .map((v) => '<i' + (v ? ' class="on"' : '') + '></i>')
                  .join('') +
                '</span></button>'
              )
            })
            .join('') +
          '</div><p class="blink">▶ DRÜCKE START ◀</p>',
        knob('fun-film', 'FILMROLLE', '#ffd472'),
      ),
    )
    focusFirst('.carts button')
  }
  function list(n) {
    cancel()
    kind = n
    const got = solved(n)
    panel(
      'Spielautomat',
      cabinet(
        hues[n],
        '<b>' +
          titles[n].toUpperCase() +
          '</b><span>LEVEL ' +
          sum(got) +
          ' / 20</span>',
        '<div class="pick"><span class="cover">' +
          covers[n] +
          '</span><div class="levels">' +
          got
            .map(
              (v, l) =>
                '<button ' +
                (Math.floor(l / 2) >= chapter()
                  ? 'disabled aria-label="Gesperrt bis zum nächsten Kapitel"'
                  : '') +
                (v ? ' class="done"' : '') +
                ' data-a="fun-start-' +
                l +
                '">' +
                (v ? '★' : '') +
                (l + 1) +
                '</button>',
            )
            .join('') +
          '</div></div><p class="blink">WÄHLE EIN LEVEL</p>',
        knob('fun-home', '◀ SPIELE', '#6cc4ff') +
          knob('fun-film', 'FILMROLLE', '#ffd472'),
      ),
    )
    focusFirst('.levels button:not(:disabled)')
  }
  function paint() {
    const el = document.querySelector('#board')
    if (!el) return cancel()
    el.innerHTML = game.render()
    document.querySelector('#status').textContent = game.status()
  }
  function listen() {
    if (locked) return
    locked = true
    game.tone().forEach((i, j) => {
      later(
        () => {
          sound(i)
          document
            .querySelector('[data-square="' + i + '"]')
            ?.classList.add('on')
        },
        300 + j * 540,
      )
      later(
        () =>
          document
            .querySelector('[data-square="' + i + '"]')
            ?.classList.remove('on'),
        680 + j * 540,
      )
    })
    later(
      () => {
        locked = false
        const el = document.querySelector('#status')
        if (el) el.textContent = 'Jetzt du!'
      },
      game.tone().length * 540 + 200,
    )
  }
  function start(n) {
    cancel()
    level = n
    game = board(kind, n)
    panel(
      'Spielautomat',
      cabinet(
        hues[kind],
        '<b>' +
          titles[kind].toUpperCase() +
          '</b><span>LEVEL ' +
          (level + 1) +
          '</span>',
        '<b id="status"></b><div id="board"></div><p class="rule">' +
          rules[kind] +
          '</p>',
        (kind === 2
          ? '<span class="dpad">' +
            ['↑', '→', '↓', '←', '↶']
              .map(
                (v, i) =>
                  '<button data-a="fun-move-' +
                  i +
                  '" aria-label="' +
                  ['Hoch', 'Rechts', 'Runter', 'Links', 'Zug zurück'][i] +
                  '">' +
                  v +
                  '</button>',
              )
              .join('') +
            '</span>'
          : '') +
          knob('fun-list-' + kind, '◀ LEVEL', '#6cc4ff') +
          knob('fun-start-' + level, 'NEU', '#f0606f') +
          (kind === 4 ? knob('fun-listen', 'ANHÖREN', '#6fe3a0') : ''),
      ),
    )
    paint()
    if (kind === 4) listen()
  }
  function move(i) {
    if (!game || locked) return
    const signal = game.play(i)
    paint()
    if (game.solved()) {
      const key = 'board' + kind + '-' + level
      const fresh = !s[key]
      const film = Math.floor(level / 2),
        unlocked = !open(film)
      s[key] = true
      save()
      refresh()
      cancel()
      panel(
        'Spielautomat',
        cabinet(
          hues[kind],
          '<b>' +
            titles[kind].toUpperCase() +
            '</b><span>★ ' +
            won() +
            ' / 120</span>',
          '<div class="win"><h1>LEVEL ' +
            (level + 1) +
            ' GESCHAFFT!</h1><p>' +
            (fresh
              ? 'Ein neuer Stern im Pausenraum.'
              : 'Schon wieder gelöst. Stark!') +
            '</p>' +
            (unlocked
              ? '<p class="prize">🎬 Neue Filmszene ' +
                (film + 1) +
                ': ' +
                scenes[film][0] +
                '</p>'
              : '') +
            '</div>',
          knob('fun-scene-' + film, 'ZUM FILM', '#ffd472') +
            knob('fun-list-' + kind, '◀ LEVEL', '#6cc4ff') +
            knob('fun-home', 'SPIELE', '#6fe3a0'),
        ),
      )
    } else if (kind === 3) {
      if (document.querySelectorAll('#board .on').length === 2) {
        locked = true
        later(() => {
          game.clear()
          paint()
          locked = false
        }, 850)
      }
    } else if (kind === 4) {
      sound(i)
      if (signal) {
        document.querySelector('#status').textContent =
          signal === 'miss' ? 'Noch einmal.' : 'Nächste Runde!'
        listen()
      }
    }
  }
  const open = (i) =>
    titles.some(
      (_, k) =>
        s['board' + k + '-' + i * 2] || s['board' + k + '-' + (i * 2 + 1)],
    )
  function scene(i, gift = '') {
    const [title, name, line, a, b, end1, end2] = scenes[i]
    const chosen = s['film' + i]
    panel(
      name + ' · Szene ' + (i + 1),
      (gift ? '<p class="prize">Neu in Studio 11: ' + gift + '</p>' : '') +
        '<h1>' +
        title +
        '</h1><p class="talk">' +
        readLine(line, cast.indexOf(name)) +
        line +
        '</p>' +
        (chosen
          ? '<b>' +
            readLine(chosen === 1 ? a : b) +
            (chosen === 1 ? a : b) +
            '</b><p>' +
            readLine(chosen === 1 ? end1 : end2) +
            (chosen === 1 ? end1 : end2) +
            '</p>'
          : row(
              btn('fun-pick-' + i + '-1', a, true),
              btn('fun-pick-' + i + '-2', b),
            )) +
        row(btn('fun-film', 'Alle Szenen')),
    )
  }
  function handle(action) {
    const [, cmd, num, choice] = action.split('-'),
      n = +num
    if (cmd === 'home') home()
    if (cmd === 'list') list(n)
    if (cmd === 'start') start(n)
    if (cmd === 'listen') listen()
    if (cmd === 'move') move(n === 4 ? -1 : n)
    if (cmd === 'film')
      panel(
        'Kaffeeküche',
        '<h1>Die vergessene Rolle</h1>' +
          scenes
            .map(
              ([name], i) =>
                '<button class="entry" data-a="fun-scene-' +
                i +
                '" ' +
                (open(i) ? '' : 'disabled') +
                '>' +
                (s['film' + i] ? '✓ ' : '') +
                (i + 1) +
                ' · ' +
                name +
                (open(i)
                  ? ''
                  : '　/　Stufe ' + (i * 2 + 1) + ' oder ' + (i * 2 + 2)) +
                '</button>',
            )
            .join('') +
          btn('fun-home', 'Zum Automaten'),
      )
    if (cmd === 'scene' && open(n)) scene(n)
    if (cmd === 'pick' && open(n)) {
      const before = films()
      s['film' + n] = +choice
      save()
      refresh()
      const after = films()
      scene(n, after > before && after % 2 ? gifts[(after - 1) / 2] || '' : '')
    }
    if (cmd === 'gifts')
      panel(
        'Vitrine',
        '<h1>Erinnerungen</h1>' +
          gifts
            .map(
              (g, i) =>
                '<p>' +
                (films() >= i * 2 + 1 ? '✓ ' : '') +
                g +
                ' · ' +
                (i * 2 + 1) +
                ' Filmszenen</p>',
            )
            .join('') +
          btn('fun-home', 'Zurück'),
      )
  }
  document.addEventListener('keydown', (e) => {
    if (
      !game ||
      kind !== 2 ||
      e.target.closest?.('.mixer') ||
      !document.querySelector('#board')
    )
      return
    const i = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'z'].indexOf(
      e.key,
    )
    if (i >= 0) {
      e.preventDefault()
      move(i === 4 ? -1 : i)
    }
  })
  document.addEventListener('click', (e) => {
    if (e.target.dataset.square !== undefined && kind !== 2)
      move(+e.target.dataset.square)
    const a = e.target.closest?.('[data-a]')?.dataset.a
    if (a?.startsWith('fun-')) handle(a)
  })
  // Arrow keys move the selection over cartridges and level tiles.
  document.addEventListener('keydown', (e) => {
    const grid = document.querySelector('.cabinet :is(.carts, .levels)')
    const step = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: 'up',
      ArrowDown: 'down',
    }[e.key]
    if (!grid || !step || e.target.closest?.('.mixer')) return
    const items = [...grid.querySelectorAll('button:not(:disabled)')]
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length
    const all = [...grid.querySelectorAll('button')]
    const at = Math.max(0, all.indexOf(document.activeElement))
    let next = at + (step === 'up' ? -cols : step === 'down' ? cols : step)
    next = Math.max(0, Math.min(all.length - 1, next))
    const target = all[next]
    e.preventDefault()
    ;(items.includes(target) ? target : items[items.length - 1])?.focus()
  })
  return { home, cancel, films, won, coffee: () => handle('fun-film') }
}
