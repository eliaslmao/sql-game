// JSON tasks (chapter 15): the player writes a JSON document. JSON.parse checks
// the syntax like JSONLint would; typical mistakes get a plain German message.
// Then the structure is compared with the expected document. Key order never
// matters. Array order only matters when the task sets `order`.

// Blank out the inside of double-quoted strings, so a scan for mistakes does
// not trip over a comma or a quote inside a text. Positions stay the same.
function outside(text) {
  let out = '',
    inside = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inside) {
      if (c === '\\') {
        out += '  '
        i++
        continue
      }
      if (c === '"') inside = false
      out += c === '"' || c === '\n' ? c : ' '
      continue
    }
    if (c === '"') inside = true
    out += c
  }
  return out
}

const lineOf = (text, at) => text.slice(0, at).split('\n').length

// A readable message for the first typical mistake, or null.
export function jsonMistake(text) {
  const bare = outside(text)
  const at = (re) => {
    const m = re.exec(bare)
    return m && { index: m.index, match: m }
  }
  const quote = at(/'/)
  if (quote)
    return (
      'Zeile ' +
      lineOf(text, quote.index) +
      ': JSON kennt nur doppelte Anführungszeichen. Schreibe "titel" statt \'titel\'.'
    )
  const comma = at(/,\s*[}\]]/)
  if (comma)
    return (
      'Zeile ' +
      lineOf(text, comma.index) +
      ': Nach dem letzten Eintrag eines Objekts oder einer Liste steht kein Komma.'
    )
  const key = at(/[{,]\s*([A-Za-z_][\w-]*)\s*:/)
  if (key)
    return (
      'Zeile ' +
      lineOf(text, key.index + key.match[0].indexOf(key.match[1])) +
      ': Der Schlüssel „' +
      key.match[1] +
      '“ braucht doppelte Anführungszeichen: "' +
      key.match[1] +
      '".'
    )
  const word = at(/\b(True|False|None|NULL|Null|undefined|TRUE|FALSE)\b/)
  if (word)
    return (
      'Zeile ' +
      lineOf(text, word.index) +
      ': „' +
      word.match[1] +
      '“ gibt es in JSON nicht. Die Werte heißen true, false und null, klein geschrieben.'
    )
  const gap = at(/("|\d|true|false|null|[}\]])\s*\n\s*("|\{|\[)/)
  if (gap)
    return (
      'Zeile ' +
      lineOf(text, gap.index) +
      ': Zwischen zwei Einträgen fehlt ein Komma.'
    )
  return null
}

// Parse like JSON.parse, but with a message a beginner can act on.
export function readJSON(text) {
  try {
    return JSON.parse(text)
  } catch (e) {
    const mistake = jsonMistake(text)
    if (mistake) throw Error(mistake)
    // V8 reports "position N", Firefox "line L column C".
    const pos = /position (\d+)/.exec(e.message)
    const line = pos
      ? lineOf(text, Number(pos[1]))
      : Number(/line (\d+)/.exec(e.message)?.[1] || 0)
    throw Error(
      (line ? 'Zeile ' + line + ': ' : '') +
        'Das ist noch kein gültiges JSON. Prüfe Klammern, Kommas und Anführungszeichen.',
    )
  }
}

export const kind = (v) =>
  v === null
    ? 'null'
    : Array.isArray(v)
      ? 'Array'
      : typeof v === 'object'
        ? 'Objekt'
        : typeof v === 'string'
          ? 'Text'
          : typeof v === 'number'
            ? 'Zahl'
            : 'Wahrheitswert'

const join = (path, key) =>
  typeof key === 'number'
    ? path + '[' + key + ']'
    : path
      ? path + '.' + key
      : key
const named = (path) => (path ? '„' + path + '“' : 'Das Dokument')

// One row per value: path, type, value. Shown when the player runs the JSON.
export function flatten(value, path = '', rows = []) {
  if (rows.length >= 80) return rows
  const k = kind(value)
  if (k === 'Objekt') {
    const keys = Object.keys(value)
    rows.push([path || '(Dokument)', k, keys.length + ' Schlüssel'])
    for (const key of keys) flatten(value[key], join(path, key), rows)
  } else if (k === 'Array') {
    rows.push([path || '(Dokument)', k, value.length + ' Einträge'])
    value.forEach((v, i) => flatten(v, join(path, i), rows))
  } else rows.push([path || '(Dokument)', k, JSON.stringify(value)])
  return rows
}

// Canonical text of a value with sorted keys, for comparing list entries.
const canon = (v) =>
  Array.isArray(v)
    ? '[' + v.map(canon).join(',') + ']'
    : v && typeof v === 'object'
      ? '{' +
        Object.keys(v)
          .sort()
          .map((k) => JSON.stringify(k) + ':' + canon(v[k]))
          .join(',') +
        '}'
      : JSON.stringify(v)

// The first difference between the player's value and the expected one.
export function difference(mine, want, path = '', order = false) {
  const a = kind(mine),
    b = kind(want)
  if (a !== b) {
    if (b === 'null')
      return (
        named(path) +
        ' hat keinen Wert. Schreibe dafür null, ohne Anführungszeichen.'
      )
    if (b === 'Zahl' && a === 'Text')
      return (
        named(path) + ' ist eine Zahl. Schreibe sie ohne Anführungszeichen.'
      )
    if (b === 'Wahrheitswert')
      return (
        named(path) +
        ' ist ein Wahrheitswert: true oder false, ohne Anführungszeichen.'
      )
    if (b === 'Text')
      return named(path) + ' ist Text. Setze ihn in doppelte Anführungszeichen.'
    if (b === 'Array')
      return (
        named(path) +
        ' ist eine Liste. Schreibe die Einträge in eckige Klammern [ ].'
      )
    if (b === 'Objekt')
      return (
        named(path) +
        ' ist ein Objekt mit Schlüsseln. Nimm geschweifte Klammern { }.'
      )
    return named(path) + ' sollte vom Typ ' + b + ' sein, nicht ' + a + '.'
  }
  if (b === 'Objekt') {
    for (const key of Object.keys(want))
      if (!(key in mine)) {
        const near = Object.keys(mine).find(
          (k) => k.toLowerCase() === key.toLowerCase(),
        )
        return near
          ? 'Schreibe den Schlüssel „' +
              near +
              '“ genau so wie verlangt: „' +
              key +
              '“.'
          : (path ? 'In ' + named(path) : 'Im Dokument') +
              ' fehlt der Schlüssel „' +
              key +
              '“.'
      }
    for (const key of Object.keys(mine))
      if (!(key in want))
        return (
          'Der Schlüssel „' +
          key +
          '“' +
          (path ? ' in ' + named(path) : '') +
          ' ist hier nicht gefragt.'
        )
    for (const key of Object.keys(want)) {
      const d = difference(mine[key], want[key], join(path, key), order)
      if (d) return d
    }
    return null
  }
  if (b === 'Array') {
    if (mine.length !== want.length)
      return (
        named(path) +
        ' hat ' +
        mine.length +
        (mine.length === 1 ? ' Eintrag' : ' Einträge') +
        ', gesucht sind ' +
        want.length +
        '.'
      )
    if (order)
      for (let i = 0; i < want.length; i++) {
        const d = difference(mine[i], want[i], join(path, i), order)
        if (d) return d
      }
    else {
      // Pair equal entries first, then explain the first entry left over.
      const left = mine.map((v, i) => ({ v, i }))
      const missing = []
      for (const w of want) {
        const j = left.findIndex((x) => canon(x.v) === canon(w))
        if (j >= 0) left.splice(j, 1)
        else missing.push(w)
      }
      if (missing.length) {
        const [first] = left
        return (
          difference(first.v, missing[0], join(path, first.i), order) ||
          named(join(path, first.i)) + ' passt zu keinem gesuchten Eintrag.'
        )
      }
    }
    return null
  }
  if (mine !== want)
    return (
      'Der Wert von ' +
      named(path) +
      ' passt nicht zu den Daten. Vergleiche ihn mit der Tabelle.'
    )
  return null
}

export function gradeJSON(task, input, submit) {
  const value = readJSON(input)
  const result = { columns: ['Pfad', 'Typ', 'Wert'], values: flatten(value) }
  if (!submit) return { result }
  const reason = difference(value, JSON.parse(task.answer), '', !!task.order)
  return reason ? { ok: false, result, reason } : { ok: true, result }
}

const html = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  )

// The expected document, indented, for the solution view.
export const jsonView = (text) =>
  '<pre class="json">' +
  html(JSON.stringify(JSON.parse(text), null, 2)) +
  '</pre>'
