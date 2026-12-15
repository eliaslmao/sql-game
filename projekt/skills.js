import { coin, gem } from './coin.js'
export const heroes = ['Elias', 'Juna', 'Nika', 'Milo']
export const specialties = [
  'SELECT · Spalten & Filter',
  'COUNT · SUM · Gruppieren',
  'JOIN · Tabellen verbinden',
  'Unterabfragen · Vergleiche',
]
export const branches = [
  ['Energie', '#ffb86b'],
  ['Zeit', '#7fe3ff'],
  ['Bewegung', '#84cbff'],
  ['Editor', '#b9a6ff'],
  ['Hilfe', '#70edc0'],
  ['Ertrag', '#ffd76b'],
  ['Crew', '#fa9cc3'],
]
// [key, name, WP, Münzen, ab Level, Voraussetzung, Ast, Wirkung, Symbol]
export const nodes = [
  [
    'start',
    'Nachtschicht',
    0,
    0,
    1,
    null,
    -1,
    'Ziehe die Karte und zoome mit dem Mausrad. Klicke auf eine Fähigkeit, um ihre nächsten Stufen zu erkunden.',
    'start',
  ],
  [
    'kon1',
    'Kondition I',
    2,
    60,
    4,
    'start',
    0,
    'Deine Energie reicht für 45 statt 30 Minuten.',
    'battery',
  ],
  [
    'kon2',
    'Kondition II',
    4,
    150,
    15,
    'kon1',
    0,
    'Energie für 60 Minuten.',
    'battery',
  ],
  [
    'kon3',
    'Kondition III',
    7,
    300,
    30,
    'kon2',
    0,
    'Energie für 75 Minuten.',
    'battery',
  ],
  [
    'kon4',
    'Kondition IV',
    10,
    500,
    50,
    'kon3',
    0,
    'Energie für 90 Minuten am Stück.',
    'battery',
  ],
  [
    'coffee',
    'Kaffeemaschine',
    2,
    40,
    5,
    'start',
    0,
    'Kaffee an der Maschine in Studio 11: +10 Minuten Energie für 15 Münzen. Zwei Tassen pro Nacht.',
    'cup',
  ],
  [
    'brew1',
    'Starker Kaffee I',
    3,
    80,
    12,
    'coffee',
    0,
    'Jede Tasse gibt 15 Minuten Energie.',
    'flame',
  ],
  [
    'brew2',
    'Starker Kaffee II',
    6,
    200,
    35,
    'brew1',
    0,
    'Jede Tasse gibt 20 Minuten Energie.',
    'flame',
  ],
  [
    'refill1',
    'Nachschenken I',
    4,
    100,
    20,
    'coffee',
    0,
    'Drei Tassen pro Nacht.',
    'refill',
  ],
  [
    'refill2',
    'Nachschenken II',
    8,
    250,
    50,
    'refill1',
    0,
    'Vier Tassen pro Nacht.',
    'refill',
  ],
  [
    'espresso1',
    'Espresso',
    4,
    120,
    25,
    'coffee',
    0,
    'Nach einem Kaffee hast du bei der nächsten gelösten Aufgabe 10 % Chance auf +1 WP.',
    'bean',
  ],
  [
    'espresso2',
    'Doppelter Espresso',
    8,
    250,
    55,
    'espresso1',
    0,
    'Die Chance steigt auf 20 %.',
    'bean',
  ],
  [
    'time1',
    'Zeitpolster I',
    0,
    50,
    1,
    'start',
    1,
    '+20 % Zeit für jede Aufgabe.',
    'clock',
  ],
  [
    'time2',
    'Zeitpolster II',
    1,
    120,
    10,
    'time1',
    1,
    '+40 % Zeit für jede Aufgabe.',
    'clock',
  ],
  [
    'time3',
    'Zeitpolster III',
    3,
    250,
    25,
    'time2',
    1,
    '+60 % Zeit für jede Aufgabe.',
    'clock',
  ],
  [
    'time4',
    'Zeitpolster IV',
    4,
    400,
    40,
    'time3',
    1,
    '+80 % Zeit für jede Aufgabe.',
    'clock',
  ],
  [
    'time5',
    'Zeitpolster V',
    6,
    600,
    55,
    'time4',
    1,
    'Doppelte Zeit für jede Aufgabe.',
    'clock',
  ],
  [
    'flow',
    'Flow',
    8,
    700,
    65,
    'time5',
    1,
    'Solange du tippst, läuft die Uhr 25 % langsamer.',
    'wave',
  ],
  [
    'freeze1',
    'Zeitstopp',
    3,
    150,
    20,
    'time2',
    1,
    'Einmal pro Aufgabe hältst du die Uhr 10 Sekunden an.',
    'snow',
  ],
  [
    'freeze2',
    'Langer Zeitstopp',
    5,
    300,
    40,
    'freeze1',
    1,
    'Der Zeitstopp dauert 20 Sekunden.',
    'snow',
  ],
  [
    'freeze3',
    'Zweite Ladung',
    6,
    450,
    55,
    'freeze2',
    1,
    'Zwei Zeitstopps pro Aufgabe.',
    'snow',
  ],
  [
    'serie1',
    'Tempo-Serie I',
    3,
    100,
    15,
    'time1',
    1,
    'Schnelle Lösungen in Folge (≥ 20 % Restzeit) geben je +2 Münzen mehr, bis +10.',
    'dash',
  ],
  [
    'serie2',
    'Tempo-Serie II',
    6,
    250,
    35,
    'serie1',
    1,
    'Die Serie steigt bis +20 Münzen.',
    'dash',
  ],
  [
    'shoes',
    'Laufschuhe',
    1,
    30,
    1,
    'start',
    2,
    'Du läufst mit vollem Tempo statt mit 80 %.',
    'shoes',
  ],
  [
    'sprint',
    'Sprint',
    2,
    60,
    8,
    'shoes',
    2,
    'Halte Shift: 150 % Tempo, doppelter Energieverbrauch beim Gehen.',
    'dash',
  ],
  [
    'light',
    'Leichtfüßig',
    5,
    200,
    35,
    'sprint',
    2,
    'Sprinten kostet nicht mehr Energie als Gehen.',
    'feather',
  ],
  [
    'endure',
    'Ausdauer',
    3,
    120,
    18,
    'shoes',
    2,
    'Gehen kostet nur noch halb so viel Energie.',
    'heart',
  ],
  [
    'stride',
    'Siebenmeilen',
    4,
    160,
    30,
    'shoes',
    2,
    'Dein Grundtempo steigt auf 120 %.',
    'shoes',
  ],
  [
    'tab1',
    'Tab · Tabellen',
    2,
    50,
    6,
    'start',
    3,
    'Tippe zwei Buchstaben eines Tabellennamens und ergänze ihn mit Tab. In der Prüfung aus.',
    'snippet',
  ],
  [
    'tab2',
    'Tab · Spalten',
    4,
    120,
    15,
    'tab1',
    3,
    'Tab ergänzt auch Spaltennamen der Tabellen dieser Aufgabe.',
    'fields',
  ],
  [
    'tab3',
    'Tab · Glossar',
    7,
    250,
    30,
    'tab2',
    3,
    'Tab ergänzt Schlüsselwörter, die du schon in einem Hauptfall selbst abgegeben hast.',
    'doc',
  ],
  [
    'think',
    'Denkanstoß',
    1,
    0,
    1,
    'start',
    4,
    'Schaltet die Denkfrage frei. Jede kostet 10 Münzen.',
    'bulb',
  ],
  [
    'schema',
    'Schema-Hinweis',
    2,
    40,
    4,
    'think',
    4,
    'Schaltet den konkreten Tipp zum Schema frei. Je 20 Münzen.',
    'fields',
  ],
  [
    'example',
    'Beispiel',
    4,
    80,
    10,
    'schema',
    4,
    'Schaltet ein unabhängiges SQL-Beispiel frei. Je 40 Münzen.',
    'doc',
  ],
  [
    'solution',
    'Musterlösung',
    5,
    120,
    14,
    'example',
    4,
    'Nach einem eigenen Versuch kannst du die Musterlösung kaufen. Je 80 Münzen, die Aufgabe bringt dann keine WP.',
    'key',
  ],
  [
    'sale1',
    'Sonderangebot I',
    3,
    120,
    20,
    'schema',
    4,
    'Hinweise kosten 20 % weniger.',
    'tag',
  ],
  [
    'sale2',
    'Sonderangebot II',
    6,
    300,
    45,
    'sale1',
    4,
    'Hinweise kosten 40 % weniger.',
    'tag',
  ],
  [
    'vmain',
    'Gutschein · Hauptfall',
    5,
    150,
    25,
    'example',
    4,
    'Ein Hinweis pro Hauptfall ist gratis.',
    'ticket',
  ],
  [
    'vside',
    'Gutschein · Nebenmission',
    8,
    300,
    45,
    'vmain',
    4,
    'Ein Hinweis pro Nebenmission ist gratis.',
    'ticket',
  ],
  [
    'phone',
    'Handy',
    1,
    60,
    3,
    'start',
    4,
    'Du kannst Herrn Kern eine Nachricht pro Aufgabe schreiben.',
    'phone',
  ],
  [
    'mem3',
    'Speicher · 3',
    3,
    120,
    15,
    'phone',
    4,
    'Drei Nachrichten pro Aufgabe.',
    'chip',
  ],
  [
    'mem5',
    'Speicher · 5',
    5,
    250,
    30,
    'mem3',
    4,
    'Fünf Nachrichten pro Aufgabe.',
    'chip',
  ],
  [
    'mem8',
    'Speicher · 8',
    8,
    400,
    50,
    'mem5',
    4,
    'Acht Nachrichten pro Aufgabe.',
    'chip',
  ],
  [
    'wd1',
    'Wissensdurst I',
    3,
    80,
    5,
    'start',
    5,
    'WP-Chance pro gelöster Nebenaufgabe: 35 % statt 25 %.',
    'crystal',
  ],
  [
    'wd2',
    'Wissensdurst II',
    5,
    150,
    15,
    'wd1',
    5,
    'WP-Chance 45 %.',
    'crystal',
  ],
  [
    'wd3',
    'Wissensdurst III',
    7,
    250,
    25,
    'wd2',
    5,
    'WP-Chance 60 %.',
    'crystal',
  ],
  [
    'wd4',
    'Wissensdurst IV',
    9,
    400,
    40,
    'wd3',
    5,
    'WP-Chance 75 %.',
    'crystal',
  ],
  [
    'wd5',
    'Wissensdurst V',
    11,
    550,
    52,
    'wd4',
    5,
    'WP-Chance 90 %.',
    'crystal',
  ],
  [
    'wd6',
    'Wissensdurst VI',
    13,
    700,
    62,
    'wd5',
    5,
    'Jede gelöste Nebenaufgabe bringt sicher 1 WP.',
    'crystal',
  ],
  [
    'overflow',
    'Überfluss',
    16,
    900,
    72,
    'wd6',
    5,
    '1 WP sicher und 20 % Chance auf ein zweites.',
    'chest',
  ],
  ['coin1', 'Kleingeld I', 2, 60, 3, 'start', 5, '+10 % Münzen.', 'coin'],
  ['coin2', 'Kleingeld II', 3, 150, 20, 'coin1', 5, '+20 % Münzen.', 'coin'],
  ['coin3', 'Kleingeld III', 5, 300, 40, 'coin2', 5, '+30 % Münzen.', 'coin'],
  [
    'neugier1',
    'Neugier I',
    2,
    50,
    4,
    'start',
    5,
    '+3 XP pro Nebenmission.',
    'spark',
  ],
  [
    'neugier2',
    'Neugier II',
    4,
    150,
    20,
    'neugier1',
    5,
    '+6 XP pro Nebenmission.',
    'spark',
  ],
  [
    'neugier3',
    'Neugier III',
    7,
    300,
    40,
    'neugier2',
    5,
    '+10 XP pro Nebenmission.',
    'spark',
  ],
  [
    'fokus',
    'Fokus',
    4,
    120,
    12,
    'neugier1',
    5,
    '+10 XP pro Hauptfall.',
    'focus',
  ],
  [
    'juna',
    'Juna',
    6,
    150,
    13,
    'start',
    6,
    'Spiele Juna und hilf im Vorverkauf mit Summen und Gruppen.',
    'juna',
  ],
  [
    'nika',
    'Nika',
    10,
    300,
    21,
    'juna',
    6,
    'Spiele Nika und verbinde Tabellen für die Technik.',
    'nika',
  ],
  [
    'milo',
    'Milo',
    14,
    500,
    33,
    'nika',
    6,
    'Spiele Milo und untersuche mit Unterabfragen die Produktion.',
    'milo',
  ],
]
export const node = (k) => nodes.find((n) => n[0] === k)
export const owned = (w, k) => k === 'start' || !!w.skills[k]
export const tier = (w, keys) => keys.filter((k) => w.skills[k]).length
export const crewKeys = ['start', 'juna', 'nika', 'milo']
export const unlocked = (w, i) => owned(w, crewKeys[i])
// Skills above the own level keep their effect and price secret.
export const secret = (w, k, lv) => !owned(w, k) && lv < node(k)[4]
// Why a node cannot be bought yet, or '' if it can.
export function blocker(w, k, lv) {
  const [, , wp, coins, min, parent] = node(k)
  if (owned(w, k)) return 'Aktiv'
  if (!owned(w, parent)) return 'Zuerst ' + node(parent)[1]
  if (lv < min) return 'Ab Level ' + min
  if (w.cash < wp) return 'Noch ' + (wp - w.cash) + ' WP'
  if (w.coins < coins) return 'Noch ' + (coins - w.coins) + ' Münzen'
  return ''
}
export function buySkill(w, k, lv = 86) {
  const skill = node(k)
  if (!skill || blocker(w, k, lv)) return false
  w.cash -= skill[2]
  w.coins -= skill[3]
  w.skills[k] = true
  return true
}
// Places in steps from the middle, [right, down]. Every branch has its own
// corner: a hub with straight rows that lead away from it.
export const positions = { start: [0, 0] }
for (const [x, y, dx, dy, keys] of [
  // Energie, up left
  [-2, -1, -1, 0, 'kon1 kon2 kon3 kon4'],
  [-2, -3, -1, 0, 'coffee refill1 refill2'],
  [-3, -4, -1, 0, 'brew1 brew2'],
  [-3, -2, -1, 0, 'espresso1 espresso2'],
  // Editor, straight up
  [0, -2, 0, -1, 'tab1 tab2 tab3'],
  // Zeit, up right
  [2, -2, 1, 0, 'time1 time2 time3 time4 time5'],
  [6, -1, 0, 0, 'flow'],
  [4, -3, 1, 0, 'freeze1 freeze2 freeze3'],
  [3, -1, 1, 0, 'serie1 serie2'],
  // Hilfe, right and down right
  [2, 0, 1, 0, 'phone mem3 mem5 mem8'],
  [2, 2, 1, 0, 'think schema example solution'],
  [4, 1, 1, 0, 'sale1 sale2'],
  [5, 3, 1, 0, 'vmain vside'],
  // Bewegung, straight down
  [0, 2, 0, 1, 'shoes endure'],
  [-1, 3, 0, 1, 'sprint light'],
  [1, 3, 0, 0, 'stride'],
  // Ertrag, left and down left
  [-2, 0, -1, 0, 'wd1 wd2 wd3 wd4 wd5'],
  [-6, 1, 0, 1, 'wd6 overflow'],
  [-2, 1, -1, 0, 'coin1 coin2 coin3'],
  [-2, 2, -1, 0, 'neugier1 neugier2 neugier3'],
  [-3, 3, 0, 0, 'fokus'],
])
  keys
    .split(' ')
    .forEach((key, i) => (positions[key] = [x + i * dx, y + i * dy]))
const captions = [
  [-5.3, -3],
  [2.6, -3.2],
  [1.15, 4],
  [1.15, -4],
  [3.2, 3.2],
  [-4.7, 3],
]
// The same names on upright screens, already turned.
const uprightCaptions = [
  [3, -5.3],
  [3.2, 2.6],
  [-3.4, -2.05],
  [3.1, 1],
  [-3.2, 3.2],
  [-3, -4.7],
]
// Size of the tree in steps.
const COLS = 12
const ROWS = 8
const shapes = {
  lock: 'M4 1h8v1h1v5h1v8H2V7h1V2h1zM5 3v4h6V3zM7 9v2h-1v2h4v-2H9V9z',
  start:
    'M1 3h5v1h2v1h1V4h2V3h5v11h-5v1h-2v1H7v-1H5v-1H1z M3 5v7h3v1h1V6H6V5z M10 6v7h1v-1h3V5h-3v1z',
  spark:
    'M7 1h2v4h2v2h4v2h-4v2H9v4H7v-4H5V9H1V7h4V5h2zM12 1h2v3h-2zM2 12h2v2H2z',
  focus:
    'M4 1h8v2h2v2h2v6h-2v2h-2v2H4v-2H2v-2H0V5h2V3h2zM5 4v1H3v6h2v1h6v-1h2V5h-2V4zM6 6h4v4H6z',
  crystal: 'M3 2h10l3 5-8 9-8-9zM4 4L3 6h3l1-2zM8 13l2-5H6zM9 4l1 2h3l-1-2z',
  chest: 'M2 3h12v2h2v9H0V5h2zM2 6v2h4V6zm8 0v2h4V6zm-3 3v3h2V9z',
  shoes: 'M6 2h7v7h2v2h1v3H2v-3h4zM8 5v2h3V5zM0 5h4v2H0zm1 3h3v2H1z',
  dash: 'M1 2h3l6 6-6 6H1l6-6zm6 0h3l6 6-6 6H7l6-6z',
  snippet: 'M5 3h2v2L4 8l3 3v2H5L0 8zm6 0 5 5-5 5H9v-2l3-3-3-3V3z',
  fields: 'M1 2h14v12H1zM3 6v2h3V6zm5 0v2h5V6zm-5 4v2h3v-2zm5 0v2h5v-2z',
  juna: 'M5 2h6v2h2v3h2v5h-3v-2h-2v3h2v2H4v-2h2v-3H4v2H1V7h2V4h2zM5 6v3h6V6z',
  nika: 'M4 1h8v2h2v3h2v5h-3v2h-2v2H5v-2H3v-2H0V6h2V3h2zM2 6v3h5V6zm7 0v3h5V6zm-3 5v1h4v-1z',
  milo: 'M2 1h3v2h2V1h3v2h3v2h2v5h-2v2h-2v2H5v-2H3v-2H1V4h1zM4 6v4h8V6zM6 11v1h4v-1z',
  battery: 'M1 4h12v2h2v4h-2v2H1zM3 6v4h3V6zm4 0v4h3V6z',
  cup: 'M2 5h10v2h2v4h-2v2H3v-2H2zM12 8v2h1V8zM4 1h1v3H4zm3 0h1v3H7zm3 0h1v3h-1zM1 14h13v1H1z',
  flame:
    'M7 1h2v2h1v2h1v2h1v5h-1v1h-1v1H5v-1H4v-1H3V8h1V6h1V5h1V3h1zM7 9v3h2V9z',
  refill: 'M2 6h9v2h2v4h-2v2H3v-2H2zM12 1h2v2h2v2h-2v2h-2V5h-2V3h2z',
  bean: 'M5 2h6v2h2v8h-2v2H5v-2H3V4h2zM7 4v2H6v4h1v2h1V8h1V4z',
  clock:
    'M2 1h12v3h-1v2h-1v1h-1v2h1v1h1v2h1v3H2v-3h1v-2h1V9h1V7H4V6H3V4H2zM4 3v1h8V3zM5 12v1h6v-1z',
  wave: 'M0 4h3v1h2v1h2V5h2V4h3v1h2v1h2v2h-2V7h-2V6H9v1H7v1H5V7H3V6H0zm0 6h3v1h2v1h2v-1h2v-1h3v1h2v1h2v2h-2v-1h-2v-1H9v1H7v1H5v-1H3v-1H0z',
  snow: 'M7 0h2v4h2V2h2v3h-2v2h4v2h-4v2h2v3h-2v-2H9v4H7v-4H5v2H3v-3h2V9H1V7h4V5H3V2h2v2h2z',
  feather:
    'M12 1h3v3h-1v2h-1v2h-1v1h-2v1H8v1H6v1H5v1H4v1H3v1H1v-2h1v-1h1v-1h1v-1h1V9h1V7h1V5h1V4h2V2h2z',
  heart:
    'M2 3h4v1h1v1h2V4h1V3h4v1h1v5h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3V9H2V8H1V4h1z',
  doc: 'M3 1h7l3 3v11H3zM5 5v1h4V5zm0 3v1h6V8zm0 3v1h6v-1z',
  bulb: 'M5 1h6v1h2v2h1v4h-1v2h-2v2H5v-2H3V8H2V4h1V2h2zM5 13h6v1H5zm1 2h4v1H6z',
  key: 'M1 5h6v2h8v2h-2v2h-2V9H7v2H1zM3 7v2h2V7z',
  tag: 'M1 1h7l7 7-7 7-7-7zM3 3v2h2V3z',
  ticket: 'M1 3h14v3h-1v4h1v3H1v-3h1V6H1zM7 5v6h2V5z',
  phone: 'M4 0h8v1h1v14h-1v1H4v-1H3V1h1zM5 2v10h6V2zm2 11v1h2v-1z',
  chip: 'M4 2h8v1h2v2h-2v2h2v2h-2v2h2v2h-2v1H4v-1H2v-2h2V9H2V7h2V5H2V3h2zM6 5v6h4V5z',
  coin: 'M5 1h6v1h2v2h1v8h-1v2h-2v1H5v-1H3v-2H2V4h1V2h2zM7 4v1H6v2h1v1h2v1H6v2h1v1h2v-1h1V9H9V8H7V7h3V5H9V4z',
}
export function icon(k) {
  return (
    '<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><path fill-rule="evenodd" fill="currentColor" d="' +
    shapes[node(k)?.[8] || k] +
    '"/></svg>'
  )
}
const tint = (n) => (n[6] < 0 ? '#ffe18b' : branches[n[6]][1])
export const cost = (n, token = coin, mark = gem) =>
  [n[2] ? n[2] + ' ' + mark : '', n[3] ? n[3] + ' ' + token : '']
    .filter(Boolean)
    .join(' ')
export function skillWindow(w, lv, tab, body) {
  const tabs = [
    ['tree', 'Skills'],
    ['upgrades', 'Orte'],
    ['team', 'Crew'],
  ]
  return `<div class="cosmos"><div class="skytabs">
 <div role="group" aria-label="Ansicht">${tabs.map(([a, name]) => `<button data-a="${a}" aria-pressed="${tab === a}">${name}</button>`).join('')}</div>
 <div class="balances"><span>${gem} ${w.cash} WP</span><span>${coin} ${w.coins}</span><span>Level ${lv}</span></div>
 </div>${body}</div>`
}
export function treeHTML(w, lv) {
  const skills = nodes.filter((n) => n[6] !== 6)
  const edges = skills
    .slice(1)
    .map((n) => {
      return (
        '<line data-from="' +
        n[5] +
        '" data-to="' +
        n[0] +
        '" stroke="' +
        (owned(w, n[0]) ? tint(n) : owned(w, n[5]) ? '#9283af' : '#494560') +
        '" stroke-width="2.5" vector-effect="non-scaling-stroke" />'
      )
    })
    .join('')
  const buttons = skills
    .map((n) => {
      const [k, name, , , min, parent] = n
      const have = owned(w, k),
        hidden = secret(w, k, lv),
        open = !have && owned(w, parent) && lv >= min,
        affordable = open && !blocker(w, k, lv)
      return (
        '<button class="star ' +
        (have ? 'lit' : open ? 'open' : 'sealed') +
        (affordable ? ' ready' : '') +
        (hidden ? ' secret' : '') +
        '" style="--tint:' +
        tint(n) +
        '" data-node="' +
        k +
        '" aria-label="' +
        name +
        ' · ' +
        (have
          ? 'aktiv'
          : hidden
            ? 'gesperrt, ab Level ' + min
            : cost(n, 'Münzen', 'WP')) +
        '">' +
        icon(hidden ? 'lock' : k) +
        (have ? '<i>✓</i>' : hidden ? '<i>Level ' + min + '</i>' : '') +
        '</button>'
      )
    })
    .join('')
  const labels = branches
    .slice(0, 6)
    .map(
      ([name, color], b) =>
        '<b class="region" data-caption="' +
        b +
        '" style="color:' +
        color +
        '">' +
        name +
        '</b>',
    )
    .join('')
  return skillWindow(
    w,
    lv,
    'tree',
    '<div class="treepane"><div class="panbar"><button data-zoom="out" aria-label="Verkleinern">−</button><button data-zoom="fit" title="Gesamter Baum"></button><button data-zoom="in" aria-label="Vergrößern">+</button><button data-zoom="home">Mitte</button></div><div class="skywrap" tabindex="0" aria-label="Skilltree verschieben mit Pfeiltasten oder Ziehen"><div class="sky"><svg class="edges" viewBox="0 0 100 100" preserveAspectRatio="none">' +
      edges +
      '</svg>' +
      buttons +
      labels +
      '</div></div><div class="skillinfo" id="skillTip" hidden aria-live="polite"></div></div>',
  )
}
export function wireTree(w, lv, initial = 'start') {
  const sky = document.querySelector('.sky')
  const info = document.querySelector('.skillinfo')
  const pane = sky.parentElement
  let anchor,
    pinned = false
  function hide() {
    anchor?.removeAttribute('aria-describedby')
    anchor?.setAttribute('aria-pressed', 'false')
    info.hidden = true
    anchor = null
    pinned = false
  }
  function position() {
    if (!anchor) return
    const a = anchor.getBoundingClientRect(),
      b = pane.getBoundingClientRect()
    const width = info.offsetWidth,
      height = info.offsetHeight
    const x = a.x - b.x,
      y = a.y - b.y
    const right = x + a.width + 12,
      left = x - width - 12
    const beside = right + width <= b.width - 6 || left >= 6
    const tx = beside
      ? right + width <= b.width - 6
        ? right
        : left
      : x + (a.width - width) / 2
    const ty = beside
      ? y + (a.height - height) / 2
      : y + a.height + height + 14 < b.height
        ? y + a.height + 10
        : y - height - 10
    info.style.left = Math.max(6, Math.min(tx, b.width - width - 6)) + 'px'
    info.style.top = Math.max(6, Math.min(ty, b.height - height - 6)) + 'px'
  }
  const camera = panZoom(pane, sky, initial, hide)
  function display(button, pin = false) {
    hide()
    anchor = button
    pinned = pin
    const k = button.dataset.node,
      n = node(k),
      [, name, , , min, parent, , desc] = n
    const have = owned(w, k),
      why = blocker(w, k, lv)
    const hidden = secret(w, k, lv)
    const links = k === 'start' ? [] : nodes.filter((child) => child[5] === k)
    const action = have
      ? '<strong>Aktiv</strong>'
      : why
        ? '<strong>' + why + '</strong>'
        : pin
          ? '<button data-a="skill-' +
            k +
            '">' +
            cost(n) +
            ' einsetzen</button>'
          : '<strong>Zum Freischalten anklicken</strong>'
    info.style.setProperty('--tint', tint(n))
    info.classList.toggle('pinned', pin)
    info.classList.toggle('secret', hidden)
    info.innerHTML = `${pin ? '<button type="button" class="dismiss" aria-label="Hinweis schließen">×</button>' : ''}<div class="skillname">${icon(hidden ? 'lock' : k)}<b>${name}</b></div>
    ${
      hidden
        ? '<strong>Freigeschaltet ab Level ' + min + '</strong>'
        : '<p>' +
          desc +
          '</p>' +
          (have || k === 'start'
            ? ''
            : '<div class="price">' + cost(n) + '</div>') +
          action
    }
    ${pin && parent ? '<div class="future"><button data-look="' + parent + '">← ' + node(parent)[1] + '</button>' + links.map((child) => '<button data-look="' + child[0] + '">' + child[1] + ' →</button>').join('') + '</div>' : ''}`
    info.hidden = false
    button.setAttribute('aria-describedby', info.id)
    button.setAttribute('aria-pressed', String(pin))
    position()
  }
  const find = (k) => sky.querySelector('[data-node="' + k + '"]')
  for (const button of sky.querySelectorAll('button')) {
    button.onpointerenter = (e) => {
      if (!pinned && e.pointerType === 'mouse' && !camera.dragging())
        display(button)
    }
    button.onpointerleave = () => {
      if (!pinned && anchor === button) hide()
    }
    button.onfocus = () => {
      if (!camera.dragging() && button.matches(':focus-visible')) {
        camera.reveal(button.dataset.node)
        display(button)
      }
    }
    button.onblur = () => {
      if (!pinned && anchor === button) hide()
    }
    button.onclick = () => {
      if (pinned && anchor === button) return hide()
      camera.reveal(button.dataset.node)
      display(button, true)
    }
  }
  pane.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('[data-node]')) hide()
  })
  pane.parentElement.onkeydown = (e) => {
    if (e.key === 'Escape' && pinned) {
      e.preventDefault()
      anchor.focus({ preventScroll: true })
      hide()
    } else if (
      e.key === 'Tab' &&
      !e.shiftKey &&
      pinned &&
      e.target === anchor
    ) {
      const first = info.querySelector('button[data-a],button[data-look]')
      if (first) {
        e.preventDefault()
        first.focus()
      }
    }
  }
  info.onclick = (e) => {
    if (e.target.closest('.dismiss')) return hide()
    const k = e.target.closest('[data-look]')?.dataset.look
    if (!k) return
    camera.center(k)
    const button = find(k)
    button.focus({ preventScroll: true })
    display(button, true)
  }
  new ResizeObserver(position).observe(pane)
}
// At the smallest zoom the whole tree fits with room to spare. The stars reach
// further than the window, so the view can still be moved a little. On upright
// screens the tree turns by 90 degrees.
const MIN_ZOOM = 0.34
const MAX_ZOOM = 1.5
// The last view. Buying a skill redraws the tree without moving the camera.
let last
function panZoom(pane, sky, initial, hide) {
  const scaleLabel = document.querySelector('[data-zoom=fit]')
  let z = 0.75,
    dx = 0,
    dy = 0,
    width = 0,
    height = 0,
    upright = false,
    moved = false
  const pointers = new Map()
  let stepX = 0,
    stepY = 0
  const turn = ([x, y]) => (upright ? [-y, x] : [x, y])
  const place = (at) => {
    const [x, y] = at
    return [50 + ((x * stepX) / width) * 100, 50 + ((y * stepY) / height) * 100]
  }
  function layout() {
    const w = pane.clientWidth / MIN_ZOOM,
      h = pane.clientHeight / MIN_ZOOM
    upright = w < h
    const [cols, rows] = upright ? [ROWS, COLS] : [COLS, ROWS]
    stepX = Math.max(132, (w * 0.74) / cols)
    stepY = Math.max(120, (h * 0.72) / rows)
    width = Math.max(w * 1.35, cols * stepX + 560)
    height = Math.max(h * 1.35, rows * stepY + 560)
    sky.style.width = width + 'px'
    sky.style.height = height + 'px'
    const put = (el, at) => {
      const [x, y] = place(at)
      el.style.left = x + '%'
      el.style.top = y + '%'
    }
    for (const el of sky.querySelectorAll('[data-node]'))
      put(el, turn(positions[el.dataset.node]))
    for (const el of sky.querySelectorAll('[data-caption]'))
      put(el, (upright ? uprightCaptions : captions)[el.dataset.caption])
    for (const el of sky.querySelectorAll('line'))
      for (const [end, k] of [
        [1, el.dataset.from],
        [2, el.dataset.to],
      ]) {
        const [x, y] = place(turn(positions[k]))
        el.setAttribute('x' + end, x)
        el.setAttribute('y' + end, y)
      }
  }
  const draw = () => {
    hide()
    sky.style.setProperty(
      '--label-size',
      Math.min(upright ? 40 : 50, Math.max(24, 17 / z)) + 'px',
    )
    sky.style.setProperty(
      '--badge-size',
      Math.min(upright ? 27 : 32, Math.max(15, 11 / z)) + 'px',
    )
    const mx = Math.max(0, (width * z - pane.clientWidth) / 2),
      my = Math.max(0, (height * z - pane.clientHeight) / 2)
    dx = Math.max(-mx, Math.min(mx, dx))
    dy = Math.max(-my, Math.min(my, dy))
    sky.style.transform =
      'translate(-50%,-50%) translate(' +
      dx +
      'px,' +
      dy +
      'px) scale(' +
      z +
      ')'
    scaleLabel.textContent = Math.round(z * 100) + '%'
    last = { z, dx, dy }
  }
  // Distance of a skill from the middle of the sky, in unscaled pixels.
  const offset = (k) => {
    const [x, y] = turn(positions[k])
    return [x * stepX, y * stepY]
  }
  const center = (k) => {
    const [x, y] = offset(k)
    dx = -x * z
    dy = -y * z
    draw()
  }
  const reveal = (k) => {
    const [x, y] = offset(k)
    if (
      Math.abs(x * z + dx) > pane.clientWidth / 2 - 32 ||
      Math.abs(y * z + dy) > pane.clientHeight / 2 - 32
    )
      center(k)
  }
  const zoom = (factor, x = 0, y = 0) => {
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z * factor))
    dx = x + ((dx - x) * next) / z
    dy = y + ((dy - y) * next) / z
    z = next
    draw()
  }
  for (const button of document.querySelectorAll('[data-zoom]'))
    button.onclick = () => {
      const a = button.dataset.zoom
      if (a === 'fit') {
        z = MIN_ZOOM
        center('start')
      } else if (a === 'home') {
        z = 0.75
        center('start')
      } else zoom(a === 'in' ? 1.25 : 0.8)
    }
  const relative = (e) => {
    const b = pane.getBoundingClientRect()
    return [e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height / 2]
  }
  pane.onwheel = (e) => {
    e.preventDefault()
    zoom(
      Math.exp(-Math.max(-200, Math.min(200, e.deltaY)) * 0.002),
      ...relative(e),
    )
  }
  pane.onpointerdown = (e) => {
    if (e.button !== 0) return
    if (!pointers.size) moved = false

    pointers.set(e.pointerId, relative(e))
  }
  pane.onpointermove = (e) => {
    const old = pointers.get(e.pointerId)
    if (!old) return
    const next = relative(e),
      a = next[0] - old[0],
      b = next[1] - old[1]
    if (!moved && Math.hypot(a, b) < 4) return
    moved = true
    pane.setPointerCapture(e.pointerId)
    const other = [...pointers.values()].find((p) => p !== old)
    if (other) {
      const dist = (p) => Math.hypot(p[0] - other[0], p[1] - other[1])
      zoom(dist(next) / Math.max(1, dist(old)), ...other)
    } else {
      dx += a
      dy += b
      draw()
    }
    pointers.set(e.pointerId, next)
  }
  const forget = (e) => pointers.delete(e.pointerId)
  pane.onpointerup = pane.onpointercancel = pane.onlostpointercapture = forget
  pane.onpointerleave = (e) => {
    if (!pane.hasPointerCapture(e.pointerId)) forget(e)
  }
  pane.addEventListener(
    'click',
    (e) => {
      if (moved && e.detail) {
        e.stopPropagation()
        moved = false
      }
    },
    true,
  )
  pane.onkeydown = (e) => {
    const diff = {
      ArrowLeft: [60, 0],
      ArrowRight: [-60, 0],
      ArrowUp: [0, 60],
      ArrowDown: [0, -60],
    }[e.key]
    if (diff) {
      e.preventDefault()
      dx += diff[0]
      dy += diff[1]
      draw()
    }
    if (e.key === '+' || e.key === '-') zoom(e.key === '+' ? 1.25 : 0.8)
  }
  pane.onscroll = () => {
    pane.scrollLeft = pane.scrollTop = 0
  }
  const kept = initial === 'start' ? null : last
  layout()
  if (kept) {
    ;({ z, dx, dy } = kept)
    draw()
    reveal(initial)
  } else center(initial)
  let size = pane.clientWidth + 'x' + pane.clientHeight
  new ResizeObserver(() => {
    const now = pane.clientWidth + 'x' + pane.clientHeight
    if (now === size || !pane.clientWidth) return
    size = now
    layout()
    draw()
  }).observe(pane)
  return { center, reveal, dragging: () => pointers.size > 0 }
}
