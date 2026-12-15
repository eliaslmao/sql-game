// Chapter 12: tasks answered with one choice per line ("Film: Entitätsmenge")
// and Chen diagrams drawn as SVG (rectangle, diamond, oval, key underlined).

export const KIND = [
  'Entitätsmenge',
  'Beziehungsmenge',
  'Attribut',
  'kein Element',
]
export const SHAPE = [
  'Entitätsmenge',
  'Beziehungsmenge',
  'Attribut',
  'Schlüsselattribut',
]
export const CARD = ['1', 'c', 'm', 'cm']
export const RULE = ['in Ordnung', 'Regelfehler']

// One line of the form: label, options, the right option and an optional
// reason shown when this line is the first wrong one.
export const field = (label, options, answer, why = '') => {
  if (!options.includes(answer)) throw Error('Antwort fehlt: ' + label)
  return { label, options, answer, why }
}
export const formAnswer = (fields) =>
  fields.map((f) => f.label + ': ' + f.answer).join('\n')

const norm = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase()

// "Label: Wahl" per line or separated by semicolons. Returns label → choice.
export function parseForm(input) {
  const out = new Map()
  for (const part of String(input).split(/[;\n]/)) {
    if (!part.trim()) continue
    const i = part.lastIndexOf(':')
    if (i < 0) throw Error('Schreibe jede Zeile als „Begriff: Auswahl“.')
    out.set(norm(part.slice(0, i)), norm(part.slice(i + 1)))
  }
  return out
}

export function gradeForm(task, input, submit) {
  const given = parseForm(input)
  const labels = new Set(task.form.map((f) => norm(f.label)))
  for (const key of given.keys())
    if (!labels.has(key)) throw Error('Unbekannte Zeile „' + key + '“.')
  const result = {
    columns: ['Element', 'Deine Wahl'],
    values: task.form.map((f) => {
      const v = given.get(norm(f.label))
      return [f.label, f.options.find((o) => norm(o) === v) ?? v ?? '–']
    }),
  }
  if (!submit) return { result }
  const open = task.form.filter((f) => !given.get(norm(f.label)))
  if (open.length)
    return {
      ok: false,
      result,
      reason:
        open.length === 1
          ? 'Bei „' + open[0].label + '“ fehlt noch deine Wahl.'
          : 'Bei ' + open.length + ' Zeilen fehlt noch deine Wahl.',
    }
  const wrong = task.form.filter(
    (f) => given.get(norm(f.label)) !== norm(f.answer),
  )
  if (!wrong.length) return { ok: true, result }
  const first = wrong[0]
  return {
    ok: false,
    result,
    reason:
      (wrong.length === 1
        ? 'Eine Zeile stimmt noch nicht.'
        : wrong.length + ' Zeilen stimmen noch nicht.') +
      ' Beginne bei „' +
      first.label +
      '“.' +
      (first.why ? ' ' + first.why : ''),
  }
}

// --- Chen diagrams ---------------------------------------------------------
// spec: { w, h, nodes: [[id, kind, label, x, y, n?]], edges: [[a, b, text?, n?]] }
// kind: E entity, R relationship, A attribute, K key attribute, G is-a triangle.
// Edge text sits near node b, an optional number n near the middle.
const ink = '#302745'
const fills = {
  E: '#ffe6c8',
  R: '#d5f1d8',
  A: '#fffbee',
  K: '#fffbee',
  G: '#ead8ff',
}
const xml = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const width = (label) => 14 + label.length * 7.2

function shape([, kind, label, x, y]) {
  const w = width(label)
  const t =
    '<text x="' +
    x +
    '" y="' +
    (y + 4.5) +
    '"' +
    (kind === 'K' ? ' text-decoration="underline"' : '') +
    '>' +
    xml(label) +
    '</text>'
  const fill = ' fill="' + fills[kind] + '"'
  if (kind === 'E')
    return (
      '<rect x="' +
      (x - w / 2) +
      '" y="' +
      (y - 14) +
      '" width="' +
      w +
      '" height="28"' +
      fill +
      '/>' +
      t
    )
  if (kind === 'R') {
    const a = w / 2 + 12
    return (
      '<polygon points="' +
      (x - a) +
      ',' +
      y +
      ' ' +
      x +
      ',' +
      (y - 20) +
      ' ' +
      (x + a) +
      ',' +
      y +
      ' ' +
      x +
      ',' +
      (y + 20) +
      '"' +
      fill +
      '/>' +
      t
    )
  }
  if (kind === 'G')
    return (
      '<polygon points="' +
      x +
      ',' +
      (y - 16) +
      ' ' +
      (x + 26) +
      ',' +
      (y + 14) +
      ' ' +
      (x - 26) +
      ',' +
      (y + 14) +
      '"' +
      fill +
      '/><text x="' +
      x +
      '" y="' +
      (y + 10) +
      '" font-size="10">' +
      xml(label) +
      '</text>'
    )
  return (
    '<ellipse cx="' +
    x +
    '" cy="' +
    y +
    '" rx="' +
    (w / 2 + 2) +
    '" ry="13"' +
    fill +
    '/>' +
    t
  )
}
const badge = (x, y, n) =>
  '<g class="badge"><circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="9" fill="' +
  ink +
  '"/><text x="' +
  x +
  '" y="' +
  (y + 4) +
  '" fill="#fffbee" font-size="11">' +
  n +
  '</text></g>'

export function diagram(spec, title = 'Skizze') {
  const at = new Map(spec.nodes.map((n) => [n[0], n]))
  // Letters and numbers go on top of the shapes so no box can hide them.
  let marks = ''
  const lines = spec.edges
    .map(([a, b, text, n, via]) => {
      let [, , , x1, y1] = at.get(a)
      const [, kind, label, x2, y2] = at.get(b)
      let out = ''
      // Bend points let a recursive relationship reach the same box twice.
      const bends = !via ? [] : typeof via[0] === 'number' ? [via] : via
      for (const [bx, by] of bends) {
        out +=
          '<line x1="' +
          x1 +
          '" y1="' +
          y1 +
          '" x2="' +
          bx +
          '" y2="' +
          by +
          '"/>'
        x1 = bx
        y1 = by
      }
      out +=
        '<line x1="' +
        x1 +
        '" y1="' +
        y1 +
        '" x2="' +
        x2 +
        '" y2="' +
        y2 +
        '"/>'
      if (text) {
        // Just outside node b along the line, shifted to one side of it.
        const len = Math.hypot(x2 - x1, y2 - y1) || 1,
          ux = (x2 - x1) / len,
          uy = (y2 - y1) / len
        const reach =
          Math.abs(ux) * (width(label) / 2 + 8 + text.length * 4) +
          Math.abs(uy) * ((kind === 'G' ? 16 : 14) + 9)
        let nx = -uy,
          ny = ux
        if (ny > 0 || (ny === 0 && nx < 0)) {
          nx = -nx
          ny = -ny
        }
        const tx = x2 - ux * reach + nx * (6 + text.length * 3.6),
          ty = y2 - uy * reach + ny * 9 + 4
        marks +=
          '<text class="card" x="' +
          tx.toFixed(1) +
          '" y="' +
          ty.toFixed(1) +
          '">' +
          xml(text) +
          '</text>'
      }
      if (n) marks += badge((x1 + x2) / 2, (y1 + y2) / 2, n)
      return out
    })
    .join('')
  const shapes = spec.nodes
    .map(
      (node) =>
        shape(node) +
        (node[5]
          ? badge(node[3] - width(node[2]) / 2 - 4, node[4] - 16, node[5])
          : ''),
    )
    .join('')
  return (
    '<figure class="erm"><svg viewBox="0 0 ' +
    spec.w +
    ' ' +
    spec.h +
    '" role="img" aria-label="' +
    xml(title) +
    '" stroke="' +
    ink +
    '" stroke-width="1.6" font-size="13" text-anchor="middle">' +
    '<g>' +
    lines +
    '</g><g>' +
    shapes +
    '</g><g>' +
    marks +
    '</g></svg></figure>'
  )
}
