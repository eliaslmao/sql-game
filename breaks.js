// The studio's lost film. One reel per chapter, choices persist across visits.
import { arcadeNote as sound } from './sound.js'
const scenes = [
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
  const title = () => titles[kind] + ' · ' + (level + 1)
  function home() {
    cancel()
    panel(
      'Pausenraum · Freiwillig',
      '<h1>Nach dem Abspann</h1><p>Eine alte Filmrolle, ein Familiengeheimnis und zehn Gespräche. Schließe pro Kapitel eine der beiden Stufen eines Spiels ab, um das Gespräch in der Kaffeeküche zu öffnen.</p><h3>' +
        won() +
        ' / 120 Spiele　·　' +
        films() +
        ' / 10 Filmszenen</h3>' +
        row(
          btn('fun-film', 'Kaffeeküche', true),
          btn('fun-gifts', 'Souvenirs'),
        ) +
        titles
          .map(
            (t, i) =>
              '<button class="entry" data-a="fun-list-' +
              i +
              '">' +
              t +
              '　·　' +
              Array.from({ length: 20 }, (_, l) =>
                s['board' + i + '-' + l] ? 1 : 0,
              ).reduce((a, b) => a + b, 0) +
              ' / 20</button>',
          )
          .join(''),
    )
  }
  function list(n) {
    cancel()
    kind = n
    panel(
      'Spielautomat',
      '<h1>' +
        titles[n] +
        '</h1><p>' +
        rules[n] +
        '</p>' +
        row(
          ...Array.from(
            { length: 20 },
            (_, l) =>
              '<button ' +
              (Math.floor(l / 2) >= chapter() ? 'disabled' : '') +
              ' data-a="fun-start-' +
              l +
              '">' +
              (s['board' + n + '-' + l] ? '✓ ' : '') +
              (l + 1) +
              '</button>',
          ),
        ) +
        '<p>Jedes Kapitel öffnet zwei Stufen. Frühere Spiele bleiben verfügbar.</p>' +
        btn('fun-home', 'Zurück'),
    )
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
      title(),
      '<p>' +
        rules[kind] +
        '</p><b id="status"></b><div id="board"></div>' +
        (kind === 2
          ? row(
              ...['↑', '→', '↓', '←', 'Zurück'].map((v, i) =>
                btn('fun-move-' + i, v),
              ),
            )
          : '') +
        row(
          btn('fun-list-' + kind, 'Stufen'),
          btn('fun-start-' + level, 'Neu starten'),
          kind === 4 ? btn('fun-listen', 'Anhören', true) : '',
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
      s[key] = true
      save()
      refresh()
      cancel()
      panel(
        title(),
        '<h1>Geschafft!</h1><p>' +
          (fresh ? 'Ein neuer Stern im Pausenraum. ' : '') +
          'Du hast ' +
          won() +
          ' Stufen gelöst.</p>' +
          row(
            btn('fun-scene-' + Math.floor(level / 2), 'Zum Film', true),
            btn('fun-list-' + kind, 'Andere Stufe'),
            btn('fun-home', 'Pausenraum'),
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
  function scene(i) {
    const [title, name, line, a, b, end1, end2] = scenes[i]
    const chosen = s['film' + i]
    panel(
      name + ' · Szene ' + (i + 1),
      '<h1>' +
        title +
        '</h1><p class="talk">' +
        line +
        '</p>' +
        (chosen
          ? '<b>' +
            (chosen === 1 ? a : b) +
            '</b><p>' +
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
      s['film' + n] = +choice
      save()
      refresh()
      scene(n)
    }
    if (cmd === 'gifts')
      panel(
        'Vitrine',
        '<h1>Erinnerungen</h1>' +
          [
            'Plakat am Sofa',
            'Neue Kappenfarbe',
            'Goldene Lichterkette',
            'Foyer-Pflanze',
            'Filmpreis am PC',
          ]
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
    if (e.target.dataset.a?.startsWith('fun-')) handle(e.target.dataset.a)
  })
  return { home, cancel, films, won, coffee: () => handle('fun-film') }
}
