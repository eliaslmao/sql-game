// Chapter 18 "Messwerte": a tiny InfluxDB 1.x console, simulated in the
// browser. It knows CREATE DATABASE, DROP DATABASE, USE, SHOW DATABASES,
// SHOW MEASUREMENTS, SHOW TAG KEYS, SHOW FIELD KEYS, INSERT in line protocol
// and InfluxQL SELECT with WHERE, GROUP BY tag, ORDER BY time and LIMIT.
// Tags are indexed strings that describe a point, fields hold the values.
import { measurements, influxNow } from './seeds.js'

const fail = (message) => {
  throw Error(message)
}
const AGGREGATES = ['mean', 'sum', 'count']
const SELECTORS = ['max', 'min', 'first', 'last']
const UNITS = {
  ns: 1e-6,
  u: 1e-3,
  ms: 1,
  s: 1e3,
  m: 6e4,
  h: 36e5,
  d: 864e5,
  w: 6048e5,
}
export const iso = (ms) => new Date(ms).toISOString().replace('.000', '')

// The start of a task: `dbs` lists the databases, `use` the selected one.
// The database markt holds the seeded measurements, every other one is empty.
export function startState(spec = {}, v = 0) {
  const dbs = { _internal: [] }
  for (const name of spec.dbs || [])
    dbs[name] = name === 'markt' ? measurements(v) : []
  return { dbs, use: spec.use ?? null }
}
const copy = (s) => ({ dbs: JSON.parse(JSON.stringify(s.dbs)), use: s.use })

// ---------- Line protocol ----------
// Split at a separator outside double quotes.
function split(text, sep) {
  const out = []
  let cur = '',
    quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (c === '\\' && i + 1 < text.length) {
      cur += text[++i]
      continue
    }
    if (c === '"') quoted = !quoted
    if (c === sep && !quoted) {
      out.push(cur)
      cur = ''
    } else cur += c
  }
  out.push(cur)
  return out
}

export function parseLine(line) {
  const parts = split(line.trim(), ' ').filter((p) => p !== '')
  const head = parts[0] || ''
  if (head.endsWith(',') || parts[1]?.startsWith(','))
    fail(
      'Nach dem Komma steht kein Leerzeichen. Measurement und Tags hängen zusammen: temperatur,raum=kuehlraum.',
    )
  if (parts.length < 2 || (parts.length === 2 && /^\d+$/.test(parts[1])))
    fail('Ein Messwert braucht mindestens ein Field, z. B. wert=7.5.')
  if (parts.length > 3)
    fail(
      'Das Line Protocol hat drei Teile mit je einem Leerzeichen dazwischen: measurement,tag=wert field=wert zeitstempel.',
    )
  const [measurement, ...tagParts] = split(head, ',')
  if (!/^[A-Za-z_][\w-]*$/.test(measurement))
    fail('„' + measurement + '“ ist kein gültiger Name für ein Measurement.')
  const tags = {}
  for (const t of tagParts) {
    const [k, v, extra] = t.split('=')
    if (!k || v === undefined || extra !== undefined || v === '')
      fail(
        'Ein Tag steht als name=wert, z. B. raum=kuehlraum. Hier steht „' +
          t +
          '“.',
      )
    if (/^["']/.test(v))
      fail(
        'Tag-Werte stehen im Line Protocol ohne Anführungszeichen: ' +
          k +
          '=' +
          v.replace(/["']/g, '') +
          '.',
      )
    tags[k] = v
  }
  const fields = {}
  for (const f of split(parts[1], ',')) {
    const at = f.indexOf('=')
    if (at < 1)
      fail(
        'Ein Field steht als name=wert, z. B. wert=7.5. Hier steht „' +
          f +
          '“.',
      )
    const k = f.slice(0, at),
      raw = f.slice(at + 1)
    if (k in tags)
      fail(
        '„' + k + '“ ist schon ein Tag. Ein Name ist entweder Tag oder Field.',
      )
    if (/^".*"$/.test(raw)) fields[k] = raw.slice(1, -1)
    else if (/^-?\d+i$/.test(raw)) fields[k] = { int: Number(raw.slice(0, -1)) }
    else if (/^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(raw)) fields[k] = Number(raw)
    else if (/^(t|T|true|True|TRUE)$/.test(raw)) fields[k] = true
    else if (/^(f|F|false|False|FALSE)$/.test(raw)) fields[k] = false
    else if (/^'.*'$/.test(raw))
      fail(
        'Text in einem Field steht in doppelten Anführungszeichen: ' +
          k +
          '="' +
          raw.slice(1, -1) +
          '".',
      )
    else
      fail(
        'Der Wert von „' +
          k +
          '“ ist ungültig. Zahlen stehen ohne Anführungszeichen, Text in doppelten: ' +
          k +
          '="…".',
      )
  }
  let time = influxNow
  if (parts[2] !== undefined) {
    if (!/^-?\d+$/.test(parts[2]))
      fail(
        'Der Zeitstempel ist eine ganze Zahl in Nanosekunden, z. B. 1773432000000000000.',
      )
    time = Number(BigInt(parts[2]) / 1000000n)
  }
  return { measurement, time, tags, fields }
}

const typeOf = (v) =>
  typeof v === 'string'
    ? 'string'
    : typeof v === 'boolean'
      ? 'boolean'
      : v && typeof v === 'object'
        ? 'integer'
        : 'float'
const valueOf = (v) => (v && typeof v === 'object' ? v.int : v)

function write(points, p) {
  for (const [k, v] of Object.entries(p.fields)) {
    const old = points.find(
      (q) => q.measurement === p.measurement && k in q.fields,
    )
    if (old && typeOf(old.fields[k]) !== typeOf(v))
      fail(
        'Typkonflikt: „' +
          k +
          '“ ist in ' +
          p.measurement +
          ' schon ein ' +
          {
            float: 'Kommazahl-Field (z. B. 7.5)',
            integer: 'Ganzzahl-Field (z. B. 7i)',
            string: 'Text-Field',
            boolean: 'Wahrheitswert-Field',
          }[typeOf(old.fields[k])] +
          '. Ein Field behält seinen Typ.',
      )
  }
  for (const k of Object.keys(p.tags))
    if (points.some((q) => q.measurement === p.measurement && k in q.fields))
      fail(
        '„' +
          k +
          '“ ist in ' +
          p.measurement +
          ' schon ein Field. Ein Name ist entweder Tag oder Field.',
      )
  for (const k of Object.keys(p.fields))
    if (points.some((q) => q.measurement === p.measurement && k in q.tags))
      fail(
        '„' +
          k +
          '“ ist in ' +
          p.measurement +
          ' schon ein Tag. Ein Name ist entweder Tag oder Field.',
      )
  const key = (q) =>
    q.measurement + JSON.stringify(Object.entries(q.tags).sort()) + q.time
  const same = points.find((q) => key(q) === key(p))
  // Same measurement, tag set and time: InfluxDB merges the fields.
  if (same) Object.assign(same.fields, p.fields)
  else points.push(p)
}

// ---------- InfluxQL tokens ----------
function tokenize(text) {
  const out = []
  let i = 0
  while (i < text.length) {
    const c = text[i]
    if (/\s/.test(c)) {
      i++
      continue
    }
    if (c === "'" || c === '"') {
      const j = text.indexOf(c, i + 1)
      if (j < 0) fail('Ein Anführungszeichen ist nicht geschlossen.')
      out.push({ t: c === "'" ? 'str' : 'qid', v: text.slice(i + 1, j) })
      i = j + 1
      continue
    }
    const dur = /^\d+(ns|ms|u|s|m|h|d|w)\b/.exec(text.slice(i))
    if (dur) {
      out.push({ t: 'dur', v: parseInt(dur[0]) * UNITS[dur[1]] })
      i += dur[0].length
      continue
    }
    const num = /^\d+(\.\d+)?/.exec(text.slice(i))
    if (num) {
      out.push({ t: 'num', v: Number(num[0]), raw: num[0] })
      i += num[0].length
      continue
    }
    const id = /^[A-Za-z_][\w]*/.exec(text.slice(i))
    if (id) {
      out.push({ t: 'id', v: id[0] })
      i += id[0].length
      continue
    }
    const op = /^(<>|!=|<=|>=|=~|!~|[=<>(),*+\-;.])/.exec(text.slice(i))
    if (op) {
      out.push({ t: 'p', v: op[0] })
      i += op[0].length
      continue
    }
    fail('Das Zeichen „' + c + '“ versteht die Konsole hier nicht.')
  }
  return out
}

// ---------- SELECT ----------
function parseSelect(tokens) {
  let i = 1
  const peek = (k = 0) => tokens[i + k]
  const word = (w, k = 0) =>
    peek(k)?.t === 'id' && peek(k).v.toLowerCase() === w
  const is = (v, k = 0) => peek(k)?.t === 'p' && peek(k).v === v
  const name = (what) => {
    const t = tokens[i++]
    if (!t) fail('Nach ' + what + ' fehlt ein Name.')
    if (t.t === 'id' || t.t === 'qid') return t.v
    if (t.t === 'str')
      fail(
        "Namen stehen ohne oder in doppelten Anführungszeichen. '" +
          t.v +
          "' mit einfachen ist ein Text.",
      )
    fail('Nach ' + what + ' fehlt ein Name. Gefunden: „' + t.v + '“.')
  }
  const items = []
  if (is('*')) {
    i++
    items.push({ star: true })
  } else
    do {
      if (items.length) i++
      if (word('from'))
        fail(
          'Nach SELECT fehlt, was du sehen willst, z. B. SELECT wert FROM temperatur.',
        )
      if (peek()?.t === 'id' && is('(', 1)) {
        const fn = peek().v.toLowerCase()
        i += 2
        if (![...AGGREGATES, ...SELECTORS].includes(fn))
          fail(
            'Die Funktion „' +
              fn +
              '()“ kennt die Konsole nicht. Sie kann mean, max, min, count, sum, first und last.',
          )
        const arg = is('*') ? (i++, '*') : name(fn + '(')
        if (!is(')'))
          fail('Nach ' + fn + '(' + arg + ' fehlt die schließende Klammer.')
        i++
        items.push({ fn, field: arg })
      } else items.push({ field: name('SELECT') })
      if (word('as')) {
        i++
        items.at(-1).as = name('AS')
      }
    } while (is(','))
  if (!word('from'))
    fail(
      'Nach der Auswahl fehlt FROM und das Measurement, z. B. FROM temperatur.',
    )
  i++
  const from = name('FROM')
  let where = null
  if (word('where')) {
    i++
    where = expr()
  }
  const group = []
  if (word('group')) {
    i++
    if (!word('by')) fail('Nach GROUP fehlt BY.')
    i++
    do {
      if (group.length) i++
      if (word('time') && is('(', 1))
        fail(
          'GROUP BY time() kann diese Konsole nicht. Gruppiere hier nach einem Tag wie raum.',
        )
      if (is('*')) {
        i++
        group.push('*')
      } else group.push(name('GROUP BY'))
    } while (is(','))
  }
  let desc = false
  if (word('order')) {
    i++
    if (!word('by')) fail('Nach ORDER fehlt BY.')
    i++
    if (!word('time'))
      fail('In InfluxQL sortierst du nur nach time: ORDER BY time DESC.')
    i++
    if (word('desc') || word('asc'))
      desc = tokens[i++].v.toLowerCase() === 'desc'
  }
  let limit = null
  if (word('limit')) {
    i++
    if (peek()?.t !== 'num' || !Number.isInteger(peek().v))
      fail('Nach LIMIT steht eine ganze Zahl, z. B. LIMIT 3.')
    limit = tokens[i++].v
  }
  if (peek())
    fail(
      word('where') || word('group') || word('order') || word('limit')
        ? 'Die Klauseln stehen in dieser Reihenfolge: SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT.'
        : 'Unerwartet: „' + peek().v + '“.',
    )
  return { items, from, where, group, desc, limit }

  // WHERE: conditions with AND, OR and parentheses.
  function expr() {
    let left = and()
    while (word('or')) {
      i++
      left = { or: [left, and()] }
    }
    return left
  }
  function and() {
    let left = cond()
    while (word('and')) {
      i++
      left = { and: [left, cond()] }
    }
    return left
  }
  function cond() {
    if (is('(')) {
      i++
      const e = expr()
      if (!is(')')) fail('Eine Klammer in WHERE ist nicht geschlossen.')
      i++
      return e
    }
    const left = name('WHERE')
    const op = peek()
    if (
      !op ||
      op.t !== 'p' ||
      !['=', '!=', '<>', '<', '>', '<=', '>='].includes(op.v)
    )
      fail('Nach „' + left + '“ fehlt ein Vergleich wie = oder >.')
    i++
    const t = tokens[i++]
    if (!t) fail('Nach „' + left + ' ' + op.v + '“ fehlt ein Wert.')
    let value
    if (t.t === 'str') value = t.v
    else if (t.t === 'num') value = t.v
    else if (t.t === 'p' && t.v === '-' && peek()?.t === 'num')
      value = -tokens[i++].v
    else if (t.t === 'qid')
      fail(
        'Doppelte Anführungszeichen stehen in InfluxQL für Namen. Werte stehen in einfachen: ' +
          left +
          " = '" +
          t.v +
          "'.",
      )
    else if (
      t.t === 'id' &&
      t.v.toLowerCase() === 'now' &&
      is('(') &&
      is(')', 1)
    ) {
      i += 2
      value = influxNow
      if (is('-') || is('+')) {
        const sign = tokens[i++].v === '-' ? -1 : 1
        const d = tokens[i++]
        if (d?.t !== 'dur')
          fail('Nach now() - steht eine Dauer wie 1h oder 30m.')
        value += sign * d.v
      }
      return { left, op: op.v, value, now: true }
    } else if (t.t === 'id' && /^(true|false)$/i.test(t.v))
      value = t.v.toLowerCase() === 'true'
    else if (t.t === 'id')
      fail(
        'Text steht in einfachen Anführungszeichen: ' +
          left +
          " = '" +
          t.v +
          "'.",
      )
    else fail('Nach „' + left + ' ' + op.v + '“ fehlt ein Wert.')
    return { left, op: op.v, value }
  }
}

const compare = (a, op, b) =>
  op === '='
    ? a === b
    : op === '!=' || op === '<>'
      ? a !== b
      : op === '<'
        ? a < b
        : op === '>'
          ? a > b
          : op === '<='
            ? a <= b
            : a >= b

function timeValue(c) {
  if (c.now || typeof c.value !== 'string')
    return c.now ? c.value : Math.round(c.value / 1e6)
  const t = Date.parse(
    c.value.includes('T') || c.value.endsWith('Z')
      ? c.value
      : c.value.replace(' ', 'T') + 'Z',
  )
  if (Number.isNaN(t))
    fail(
      'Die Zeit „' +
        c.value +
        "“ versteht die Konsole nicht. Schreibe sie wie '2026-03-14T00:00:00Z'.",
    )
  return t
}

function test(p, e, kinds) {
  if (e.and) return test(p, e.and[0], kinds) && test(p, e.and[1], kinds)
  if (e.or) return test(p, e.or[0], kinds) || test(p, e.or[1], kinds)
  if (e.left.toLowerCase() === 'time')
    return compare(p.time, e.op, timeValue(e))
  const kind = kinds[e.left]
  if (!kind)
    fail(
      '„' +
        e.left +
        '“ gibt es in diesem Measurement nicht. ' +
        describe(kinds),
    )
  if (kind === 'tag') {
    if (typeof e.value !== 'string')
      fail(
        '„' +
          e.left +
          '“ ist ein Tag und damit Text. Vergleiche mit einem Text in einfachen Anführungszeichen: ' +
          e.left +
          " = '…'.",
      )
    return compare(p.tags[e.left] ?? '', e.op, e.value)
  }
  const v = valueOf(p.fields[e.left])
  if (v === undefined) return false
  if (typeof e.value === 'string' && typeof v === 'number')
    fail(
      '„' +
        e.left +
        '“ ist ein Field mit Zahlen. Vergleiche ohne Anführungszeichen: ' +
        e.left +
        ' > 8.',
    )
  return compare(v, e.op, e.value)
}

const describe = (kinds) => {
  const of = (k) =>
    Object.keys(kinds)
      .filter((n) => kinds[n] === k)
      .sort()
      .join(', ') || 'keine'
  return 'Tags: ' + of('tag') + '. Fields: ' + of('field') + '.'
}

function kindsOf(points) {
  const kinds = {}
  for (const p of points) {
    for (const k of Object.keys(p.tags)) kinds[k] = 'tag'
    for (const k of Object.keys(p.fields)) kinds[k] = 'field'
  }
  return kinds
}

const round = (v) => (typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v)

function select(q, points) {
  const all = points.filter((p) => p.measurement === q.from)
  if (!all.length) {
    const names = [...new Set(points.map((p) => p.measurement))].sort()
    fail(
      'Das Measurement „' +
        q.from +
        '“ gibt es in dieser Datenbank nicht. Vorhanden: ' +
        (names.join(', ') || 'keine') +
        '.',
    )
  }
  const kinds = kindsOf(all)
  const tagKeys = Object.keys(kinds)
    .filter((k) => kinds[k] === 'tag')
    .sort()
  const fieldKeys = Object.keys(kinds)
    .filter((k) => kinds[k] === 'field')
    .sort()
  const groups = q.group.includes('*') ? tagKeys : q.group
  for (const g of groups) {
    if (kinds[g] === 'field')
      fail(
        '„' +
          g +
          '“ ist ein Field. Gruppieren kannst du nur nach Tags wie ' +
          (tagKeys[0] || 'raum') +
          '.',
      )
    if (!kinds[g])
      fail('„' + g + '“ gibt es in ' + q.from + ' nicht. ' + describe(kinds))
  }
  const fns = q.items.filter((it) => it.fn)
  if (fns.length && fns.length !== q.items.length)
    fail(
      'Mische keine Funktion wie mean() mit einem einfachen Field. Nimm nur Funktionen oder nur Fields.',
    )
  for (const it of q.items) {
    if (it.star || it.field === '*') continue
    if (!kinds[it.field])
      fail(
        '„' +
          it.field +
          '“ gibt es in ' +
          q.from +
          ' nicht. ' +
          describe(kinds),
      )
    if (it.fn && kinds[it.field] === 'tag')
      fail(
        '„' +
          it.field +
          '“ ist ein Tag (indizierter Text). ' +
          it.fn +
          '() rechnet nur mit Fields wie ' +
          (fieldKeys[0] || 'wert') +
          '.',
      )
  }
  if (
    !fns.length &&
    !q.items.some((it) => it.star) &&
    q.items.every((it) => kinds[it.field] === 'tag')
  )
    fail(
      'Wähle mindestens ein Field. ' +
        q.items.map((it) => it.field).join(', ') +
        ' ist ein Tag. Tags beschreiben einen Punkt, Fields sind die Messwerte.',
    )
  const hit = all
    .filter((p) => !q.where || test(p, q.where, kinds))
    .sort((a, b) => a.time - b.time)
  // The lower time bound of WHERE, used as time for aggregates like InfluxDB.
  const bound = (() => {
    const walk = (e) =>
      !e
        ? []
        : e.and
          ? [...walk(e.and[0]), ...walk(e.and[1])]
          : e.left?.toLowerCase() === 'time' && /^>/.test(e.op)
            ? [timeValue(e) + (e.op === '>' ? 1e-6 : 0)]
            : []
    const list = walk(q.where)
    return list.length ? Math.max(...list) : 0
  })()
  const series = new Map()
  for (const p of hit) {
    const key = JSON.stringify(groups.map((g) => p.tags[g] ?? ''))
    if (!series.has(key)) series.set(key, [])
    series.get(key).push(p)
  }
  const keys = [...series.keys()].sort()
  const columns = [...groups]
  const rows = []
  let aggregate = false
  if (fns.length) {
    const names = []
    for (const it of fns) {
      let n = it.as || it.fn
      while (names.includes(n))
        n =
          (it.as || it.fn) +
          '_' +
          names.filter((x) => x.startsWith(it.fn)).length
      names.push(n)
    }
    const single = fns.length === 1 && SELECTORS.includes(fns[0].fn)
    aggregate = !single
    columns.push('time', ...names)
    for (const key of keys) {
      const list = series.get(key)
      const values = []
      let time = Math.floor(bound)
      for (const it of fns) {
        const fields = it.field === '*' ? fieldKeys : [it.field]
        const pts = list.filter((p) =>
          fields.some((f) => p.fields[f] !== undefined),
        )
        const vals = pts.map((p) =>
          valueOf(p.fields[fields.find((f) => p.fields[f] !== undefined)]),
        )
        if (
          ['mean', 'sum'].includes(it.fn) &&
          vals.some((v) => typeof v !== 'number')
        )
          fail(it.fn + '() rechnet nur mit Zahlen.')
        if (!vals.length) {
          values.push(null)
          continue
        }
        if (it.fn === 'count') values.push(vals.length)
        else if (it.fn === 'sum')
          values.push(round(vals.reduce((a, b) => a + b, 0)))
        else if (it.fn === 'mean')
          values.push(round(vals.reduce((a, b) => a + b, 0) / vals.length))
        else {
          const at =
            it.fn === 'first'
              ? 0
              : it.fn === 'last'
                ? vals.length - 1
                : vals.indexOf(
                    it.fn === 'max' ? Math.max(...vals) : Math.min(...vals),
                  )
          values.push(vals[at])
          if (single) time = pts[at].time
        }
      }
      rows.push([...JSON.parse(key), iso(time), ...values])
    }
  } else {
    const chosen = q.items.some((it) => it.star)
      ? [...fieldKeys, ...tagKeys].sort()
      : q.items.map((it) => it.field)
    const names = q.items.some((it) => it.star)
      ? chosen
      : q.items.map((it) => it.as || it.field)
    columns.push('time', ...names)
    for (const key of keys) {
      let list = series
        .get(key)
        .filter((p) =>
          chosen.some((c) => kinds[c] === 'field' && p.fields[c] !== undefined),
        )
      if (q.desc) list = [...list].reverse()
      if (q.limit) list = list.slice(0, q.limit)
      for (const p of list)
        rows.push([
          ...JSON.parse(key),
          iso(p.time),
          ...chosen.map((c) =>
            kinds[c] === 'tag'
              ? (p.tags[c] ?? null)
              : (valueOf(p.fields[c]) ?? null),
          ),
        ])
    }
  }
  return {
    kind: 'rows',
    columns,
    values: rows,
    aggregate,
    ordered: q.desc || q.limit !== null,
  }
}

// ---------- Commands ----------
// Split a line at semicolons outside quotes.
function statements(line) {
  const out = ['']
  let quote = null
  for (const c of line) {
    if (quote) quote = c === quote ? null : quote
    else if (c === '"' || c === "'") quote = c
    else if (c === ';') {
      out.push('')
      continue
    }
    out[out.length - 1] += c
  }
  return out
}

// Runs one command per line (or separated by ;). Returns the state, a log of
// replies and the output of the last query.
export function runInflux(text, state = startState()) {
  const s = copy(state)
  const log = []
  let out = null
  const lines = text
    .split('\n')
    .flatMap(statements)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('--') && !l.startsWith('#'))
  if (!lines.length) fail('Schreibe zuerst einen Befehl.')
  const current = () => {
    if (!s.use)
      fail('Wähle zuerst mit USE eine Datenbank aus, z. B. USE markt.')
    return s.dbs[s.use]
  }
  for (const line of lines) {
    const words = line.split(/\s+/)
    const head = words[0].toLowerCase()
    const name = (w) => (w ?? '').replace(/^"(.*)"$/, '$1')
    if (head === 'insert') {
      const p = parseLine(line.slice(6))
      write(current(), p)
      log.push([line, '1 Punkt in ' + s.use + ' geschrieben'])
      continue
    }
    if (head === 'create' || head === 'drop') {
      if (
        words[1]?.toLowerCase() !== 'database' ||
        !words[2] ||
        words.length > 3
      )
        fail(
          'Schreibe ' +
            words[0].toUpperCase() +
            ' DATABASE und einen Namen, z. B. ' +
            words[0].toUpperCase() +
            ' DATABASE kuehlung.',
        )
      const db = name(words[2])
      if (!/^[A-Za-z_][\w-]*$/.test(db))
        fail('„' + db + '“ ist kein gültiger Name für eine Datenbank.')
      if (head === 'create') s.dbs[db] ??= []
      else {
        delete s.dbs[db]
        if (s.use === db) s.use = null
      }
      log.push([
        line,
        head === 'create'
          ? 'Datenbank ' + db + ' angelegt'
          : 'Datenbank ' + db + ' gelöscht',
      ])
      continue
    }
    if (head === 'use') {
      const db = name(words[1])
      if (!db || words.length > 2)
        fail('Schreibe USE und den Namen der Datenbank, z. B. USE markt.')
      if (!(db in s.dbs))
        fail(
          'Die Datenbank „' +
            db +
            '“ gibt es nicht. Lege sie mit CREATE DATABASE ' +
            db +
            ' an.',
        )
      s.use = db
      log.push([line, 'Using database ' + db])
      continue
    }
    if (head === 'show') {
      const what = words.slice(1).join(' ').toLowerCase()
      if (what === 'databases')
        out = {
          kind: 'rows',
          columns: ['name'],
          values: Object.keys(s.dbs).map((n) => [n]),
        }
      else if (what === 'measurements')
        out = {
          kind: 'rows',
          columns: ['name'],
          values: [...new Set(current().map((p) => p.measurement))]
            .sort()
            .map((n) => [n]),
        }
      else if (/^(tag|field) keys( from \S+)?$/.test(what)) {
        const from = name(words[4])
        const pts = current().filter((p) => !from || p.measurement === from)
        const tag = what.startsWith('tag')
        const pairs = new Map()
        for (const p of pts)
          for (const [k, v] of Object.entries(tag ? p.tags : p.fields))
            pairs.set(p.measurement + '|' + k, tag ? null : typeOf(v))
        out = {
          kind: 'rows',
          columns: tag
            ? ['measurement', 'tagKey']
            : ['measurement', 'fieldKey', 'fieldType'],
          values: [...pairs]
            .sort()
            .map(([key, type]) =>
              tag ? key.split('|') : [...key.split('|'), type],
            ),
        }
      } else
        fail(
          'SHOW kennt hier DATABASES, MEASUREMENTS, TAG KEYS und FIELD KEYS.',
        )
      log.push([line, out.values.length + ' Zeilen'])
      continue
    }
    if (head === 'select') {
      out = select(parseSelect(tokenize(line)), current())
      log.push([line, out.values.length + ' Zeilen'])
      continue
    }
    if (
      /^[A-Za-z_][\w-]*(,\S+)?\s+\S+=/.test(line) &&
      !/^(select|from|where)\b/i.test(line)
    )
      fail('Im CLI beginnt ein Messwert mit INSERT: INSERT ' + line)
    fail(
      'Den Befehl „' +
        words[0] +
        '“ kennt die Konsole nicht. Sie kann CREATE DATABASE, USE, SHOW, INSERT und SELECT.',
    )
  }
  return { state: s, log, out }
}

// ---------- Display ----------
export function resultOf(run) {
  if (run.out) return { columns: run.out.columns, values: run.out.values }
  return { columns: ['Befehl', 'Antwort'], values: run.log }
}
// Points of a database as a table: time, tags, fields.
export function pointTables(state) {
  const tables = []
  for (const [db, points] of Object.entries(state.dbs)) {
    if (db === '_internal') continue
    const names = [...new Set(points.map((p) => p.measurement))].sort()
    if (!names.length) tables.push({ db, name: null })
    for (const name of names) {
      const pts = points
        .filter((p) => p.measurement === name)
        .sort((a, b) => a.time - b.time)
      const kinds = kindsOf(pts)
      const tags = Object.keys(kinds)
        .filter((k) => kinds[k] === 'tag')
        .sort()
      const fields = Object.keys(kinds)
        .filter((k) => kinds[k] === 'field')
        .sort()
      tables.push({
        db,
        name,
        columns: [
          'time',
          ...tags.map((t) => t + ' (Tag)'),
          ...fields.map((f) => f + ' (Field)'),
        ],
        values: pts.map((p) => [
          iso(p.time),
          ...tags.map((t) => p.tags[t] ?? ''),
          ...fields.map((f) => valueOf(p.fields[f]) ?? ''),
        ]),
      })
    }
  }
  return tables
}

// ---------- Grading ----------
const canonPoint = (p) =>
  p.measurement +
  JSON.stringify(Object.entries(p.tags).sort()) +
  JSON.stringify(Object.entries(p.fields).sort()) +
  p.time

function compareState(mine, want, task) {
  const names = (s) => Object.keys(s.dbs).sort().join(', ')
  if (names(mine) !== names(want))
    return (
      'Prüfe die Datenbanken. Erwartet: ' +
      names(want).replace('_internal, ', '').replace('_internal', '') +
      '.'
    )
  if (mine.use !== want.use)
    return want.use
      ? 'Wähle die Datenbank noch mit USE ' + want.use + ' aus.'
      : 'Prüfe, welche Datenbank am Ende ausgewählt ist.'
  for (const db of Object.keys(want.dbs)) {
    const a = mine.dbs[db].map(canonPoint).sort(),
      b = want.dbs[db].map(canonPoint).sort()
    if (a.join() === b.join()) continue
    if (a.length !== b.length)
      return (
        'In ' + db + ' stehen ' + a.length + ' statt ' + b.length + ' Punkte.'
      )
    const loose = (list) =>
      list.map(
        (p) =>
          p.measurement +
          JSON.stringify(Object.entries(p.tags).sort()) +
          JSON.stringify(Object.entries(p.fields).sort()),
      )
    if (loose(mine.dbs[db]).sort().join() === loose(want.dbs[db]).sort().join())
      return 'Prüfe die Zeitstempel. Ohne Zeitstempel nimmt InfluxDB die aktuelle Zeit.'
    const keys = (list) =>
      list
        .map(
          (p) =>
            Object.keys(p.tags).sort() + '|' + Object.keys(p.fields).sort(),
        )
        .sort()
        .join()
    if (keys(mine.dbs[db]) !== keys(want.dbs[db]))
      return 'Prüfe, was Tag und was Field ist. Tags stehen nach dem Komma am Measurement, Fields nach dem Leerzeichen.'
    return 'Prüfe Measurement, Werte und Typen der Punkte in ' + db + '.'
  }
  return null
}

function compareRows(mine, want, task) {
  if (!mine) return 'Am Ende soll eine Abfrage stehen, z. B. SELECT oder SHOW.'
  const drop = (o) => {
    if (!o.aggregate) return o
    const i = o.columns.indexOf('time')
    return {
      ...o,
      columns: o.columns.filter((_, j) => j !== i),
      values: o.values.map((r) => r.filter((_, j) => j !== i)),
    }
  }
  const a = drop(mine),
    b = drop(want)
  if ([...a.columns].sort().join() !== [...b.columns].sort().join())
    return 'Prüfe die Spalten. Erwartet: ' + b.columns.join(', ') + '.'
  if (a.values.length !== b.values.length)
    return (
      'Du lieferst ' +
      a.values.length +
      ' statt ' +
      b.values.length +
      ' Zeilen.'
    )
  const rows = (o) =>
    o.values.map((r) =>
      JSON.stringify(b.columns.map((c) => r[o.columns.indexOf(c)])),
    )
  const x = rows(a),
    y = rows(b)
  if (x.join() === y.join()) return null
  if (
    (want.ordered || task.order) &&
    [...x].sort().join() === [...y].sort().join()
  )
    return 'Die Zeilen stimmen, aber die Reihenfolge nicht. Prüfe ORDER BY time DESC.'
  if (
    !(want.ordered || task.order) &&
    [...x].sort().join() === [...y].sort().join()
  )
    return null
  return 'Prüfe Bedingung, Funktion und Werte.'
}

export function gradeInflux(task, input, submit, variant = 0) {
  const mine = runInflux(input, startState(task.influx, variant))
  const result = resultOf(mine)
  if (!submit) return { result }
  for (const v of [variant, variant ? 0 : 1]) {
    const want = runInflux(task.answer, startState(task.influx, v))
    const actual =
      v === variant ? mine : runInflux(input, startState(task.influx, v))
    const reason = task.state
      ? compareState(actual.state, want.state, task)
      : compareRows(actual.out, want.out, task)
    if (reason)
      return {
        ok: false,
        result,
        reason:
          v !== variant
            ? 'Bei geänderten Daten weicht dein Ergebnis ab. Vermeide fest eingetragene Ergebnisse.'
            : reason,
      }
  }
  return { ok: true, result }
}
