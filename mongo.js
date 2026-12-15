// Chapter 18 "Messwerte": a tiny MongoDB shell, simulated in the browser. It
// runs on in-memory collections and knows only the commands of the course:
// insertOne, insertMany, find (filter, projection, sort, limit), findOne,
// updateOne, updateMany ($set, $unset, $inc), deleteOne, deleteMany and
// countDocuments. The JS-like syntax is parsed by hand, never with eval.
import { documents } from './seeds.js'

const OPS = [
  '$eq',
  '$ne',
  '$gt',
  '$gte',
  '$lt',
  '$lte',
  '$in',
  '$nin',
  '$exists',
]
const UPDATES = ['$set', '$unset', '$inc']
const METHODS = [
  'find',
  'findOne',
  'insertOne',
  'insertMany',
  'updateOne',
  'updateMany',
  'deleteOne',
  'deleteMany',
  'countDocuments',
]
const fail = (message) => {
  throw Error(message)
}

// ---------- Tokens ----------
function tokenize(text) {
  const out = []
  let i = 0
  while (i < text.length) {
    const c = text[i]
    if (/\s/.test(c)) {
      i++
      continue
    }
    if (text.startsWith('//', i)) {
      while (i < text.length && text[i] !== '\n') i++
      continue
    }
    if (text.startsWith('/*', i)) {
      const end = text.indexOf('*/', i + 2)
      i = end < 0 ? text.length : end + 2
      continue
    }
    if (c === '"' || c === "'") {
      let s = '',
        j = i + 1
      while (j < text.length && text[j] !== c) {
        if (text[j] === '\\') j++
        s += text[j++] ?? ''
      }
      if (j >= text.length)
        fail('Ein Text ist nicht geschlossen. Prüfe die Anführungszeichen.')
      out.push({ t: 'str', v: s })
      i = j + 1
      continue
    }
    const num = /^-?\d+(\.\d+)?/.exec(text.slice(i))
    if (num && (c !== '-' || /^[(:,[]$/.test(out.at(-1)?.v ?? '('))) {
      out.push({ t: 'num', v: Number(num[0]) })
      i += num[0].length
      continue
    }
    const name = /^[A-Za-z_$][\w$]*/.exec(text.slice(i))
    if (name) {
      out.push({ t: 'name', v: name[0] })
      i += name[0].length
      continue
    }
    if ('{}[](),:.;='.includes(c)) {
      out.push({ t: 'p', v: c })
      i++
      continue
    }
    fail('Das Zeichen „' + c + '“ versteht die Konsole hier nicht.')
  }
  return out
}

// ---------- Parser ----------
function parser(tokens) {
  let i = 0
  const peek = (k = 0) => tokens[i + k]
  const is = (v, k = 0) => peek(k)?.t === 'p' && peek(k).v === v
  const end = () =>
    fail('Eine Klammer ist nicht geschlossen. Prüfe { }, [ ] und ( ).')
  const next = () => tokens[i++] ?? end()
  const expect = (v, message) => {
    if (!peek()) end()
    if (!is(v)) fail(message)
    i++
  }

  function value() {
    const tok = next()
    if (tok.t === 'p' && tok.v === '{') return object()
    if (tok.t === 'p' && tok.v === '[') return array()
    if (tok.t === 'str' || tok.t === 'num') return tok.v
    if (tok.t === 'name') {
      if (tok.v === 'true') return true
      if (tok.v === 'false') return false
      if (tok.v === 'null') return null
      fail(
        '„' +
          tok.v +
          "“ ist kein Wert. Text steht in Anführungszeichen: '" +
          tok.v +
          "'.",
      )
    }
    if (tok.v === '=')
      fail(
        'Zwischen Feld und Wert steht ein Doppelpunkt, kein =: { sterne: 5 }.',
      )
    fail('An dieser Stelle fehlt ein Wert. Gefunden: „' + tok.v + '“.')
  }
  function object() {
    const out = {}
    while (!is('}')) {
      const key = next()
      if (key.t === 'p')
        fail(
          key.v === ','
            ? 'Zwei Kommas hintereinander. Zwischen den Feldern steht genau ein Komma.'
            : 'Hier erwartet die Konsole einen Feldnamen. Gefunden: „' +
                key.v +
                '“.',
        )
      if (is('.'))
        fail(
          "Ein Pfad mit Punkt steht in Anführungszeichen: '" +
            key.v +
            '.' +
            (peek(1)?.v ?? '…') +
            "'.",
        )
      if (is('='))
        fail(
          'Zwischen Feld und Wert steht ein Doppelpunkt, kein =: { ' +
            key.v +
            ': … }.',
        )
      expect(':', 'Nach dem Feld „' + key.v + '“ fehlt ein Doppelpunkt.')
      out[String(key.v)] = value()
      if (is(',')) i++
      else if (!is('}')) {
        if (!peek()) end()
        fail('Zwischen zwei Feldern fehlt ein Komma.')
      }
    }
    i++
    return out
  }
  function array() {
    const out = []
    while (!is(']')) {
      out.push(value())
      if (is(',')) i++
      else if (!is(']')) {
        if (!peek()) end()
        fail('Zwischen zwei Einträgen einer Liste fehlt ein Komma.')
      }
    }
    i++
    return out
  }
  function args() {
    const out = []
    while (!is(')')) {
      if (!peek()) end()
      if (peek().t === 'name' && (is(':', 1) || is('=', 1)))
        fail(
          'Der Filter steht in geschweiften Klammern: find({ ' +
            peek().v +
            ': … }).',
        )
      out.push(value())
      if (is(',')) i++
      else if (!is(')')) {
        if (!peek()) end()
        fail('Zwischen zwei Argumenten fehlt ein Komma.')
      }
    }
    i++
    return out
  }
  function call() {
    const name = next()
    if (name.t !== 'name') fail('Nach dem Punkt fehlt der Name einer Methode.')
    if (!is('('))
      fail('Nach ' + name.v + ' fehlen die Klammern: ' + name.v + '().')
    i++
    return { method: name.v, args: args() }
  }
  function statement() {
    const head = next()
    if (head.t === 'name' && head.v === 'use' && peek()?.t === 'name')
      return { use: next().v }
    if (head.t === 'name' && head.v === 'show' && peek()?.t === 'name')
      return { show: next().v }
    if (head.t !== 'name' || head.v !== 'db' || !is('.'))
      fail(
        'Ein Befehl beginnt mit db und dem Namen der Sammlung, z. B. db.feedback.find().',
      )
    i++
    const coll = next()
    if (coll.t !== 'name') fail('Nach db. fehlt der Name der Sammlung.')
    if (!is('.'))
      fail('Nach db.' + coll.v + ' fehlt die Methode, z. B. .find().')
    i++
    const first = call()
    const chain = []
    while (is('.')) {
      i++
      chain.push(call())
    }
    return { coll: coll.v, ...first, chain }
  }
  const list = []
  while (peek()) {
    if (is(';')) {
      i++
      continue
    }
    list.push(statement())
  }
  return list
}

export const parseMongo = (text) => parser(tokenize(text))

// ---------- Matching ----------
const kindOf = (v) =>
  v === undefined || v === null
    ? 0
    : typeof v === 'number'
      ? 1
      : typeof v === 'string'
        ? 2
        : Array.isArray(v)
          ? 4
          : typeof v === 'object'
            ? 3
            : 5
const plain = (v) => v && typeof v === 'object' && !Array.isArray(v)
export const canon = (v) =>
  Array.isArray(v)
    ? '[' + v.map(canon).join(',') + ']'
    : plain(v)
      ? '{' +
        Object.keys(v)
          .sort()
          .map((k) => JSON.stringify(k) + ':' + canon(v[k]))
          .join(',') +
        '}'
      : JSON.stringify(v ?? null)
const equal = (a, b) => canon(a) === canon(b)

// Every value found under a dotted path, walking into arrays like MongoDB.
function lookup(doc, path) {
  const walk = (v, keys) => {
    if (!keys.length) return Array.isArray(v) ? [v, ...v] : [v]
    if (Array.isArray(v)) {
      if (/^\d+$/.test(keys[0])) return walk(v[+keys[0]], keys.slice(1))
      return v.flatMap((x) => walk(x, keys))
    }
    if (plain(v) && keys[0] in v) return walk(v[keys[0]], keys.slice(1))
    return []
  }
  return walk(doc, path.split('.'))
}

const order = (a, b) =>
  kindOf(a) !== kindOf(b)
    ? kindOf(a) - kindOf(b)
    : typeof a === 'number' || typeof a === 'string'
      ? a < b
        ? -1
        : a > b
          ? 1
          : 0
      : 0

function operator(values, op, want, field) {
  const comparable = (v) =>
    (typeof v === 'number' && typeof want === 'number') ||
    (typeof v === 'string' && typeof want === 'string')
  switch (op) {
    case '$eq':
      return values.some((v) => equal(v, want))
    case '$ne':
      return !values.some((v) => equal(v, want))
    case '$gt':
      return values.some((v) => comparable(v) && v > want)
    case '$gte':
      return values.some((v) => comparable(v) && v >= want)
    case '$lt':
      return values.some((v) => comparable(v) && v < want)
    case '$lte':
      return values.some((v) => comparable(v) && v <= want)
    case '$in':
    case '$nin': {
      if (!Array.isArray(want))
        fail(
          op +
            ' erwartet eine Liste: { ' +
            field +
            ': { ' +
            op +
            ": ['a', 'b'] } }.",
        )
      const hit = values.some((v) => want.some((w) => equal(v, w)))
      return op === '$in' ? hit : !hit
    }
    case '$exists':
      return values.length > 0 === !!want
  }
  fail(
    'Den Operator „' +
      op +
      '“ kennt die Konsole nicht. Sie kann ' +
      OPS.join(', ') +
      ', $and und $or.',
  )
}

export function matches(doc, filter) {
  if (!plain(filter))
    fail(
      'Ein Filter ist ein Dokument in geschweiften Klammern: { feld: wert }.',
    )
  for (const [key, cond] of Object.entries(filter)) {
    if (key === '$and' || key === '$or' || key === '$nor') {
      if (!Array.isArray(cond) || !cond.length)
        fail(
          key +
            ' erwartet eine Liste von Bedingungen: { ' +
            key +
            ': [ { … }, { … } ] }.',
        )
      const hits = cond.map((c) => matches(doc, c))
      const ok =
        key === '$and'
          ? hits.every(Boolean)
          : key === '$or'
            ? hits.some(Boolean)
            : !hits.some(Boolean)
      if (!ok) return false
      continue
    }
    if (key.startsWith('$'))
      fail(
        OPS.includes(key)
          ? '„' +
              key +
              '“ gehört zu einem Feld: { sterne: { ' +
              key +
              ': 3 } }.'
          : 'Den Operator „' + key + '“ kennt die Konsole nicht.',
      )
    const values = lookup(doc, key)
    if (plain(cond) && Object.keys(cond).some((k) => k.startsWith('$'))) {
      if (!Object.keys(cond).every((k) => k.startsWith('$')))
        fail('Bei „' + key + '“ stehen Operatoren und Felder gemischt.')
      for (const [op, want] of Object.entries(cond))
        if (!operator(values, op, want, key)) return false
      continue
    }
    if (plain(cond)) {
      const bare = Object.keys(cond).find((k) => OPS.includes('$' + k))
      if (bare)
        fail('Meintest du $' + bare + '? Operatoren beginnen mit einem $.')
    }
    // { feld: null } also finds documents without the field.
    const hit =
      cond === null
        ? !values.length || values.some((v) => v === null)
        : values.some((v) => equal(v, cond))
    if (!hit) return false
  }
  return true
}

function project(doc, spec) {
  if (!plain(spec))
    fail('Die Projektion ist ein Dokument: { gast: 1, _id: 0 }.')
  const entries = Object.entries(spec)
  if (!entries.length) return doc
  for (const [k, v] of entries) {
    if (![0, 1, true, false].includes(v))
      fail(
        'In der Projektion steht 1 für zeigen und 0 für ausblenden, bei „' +
          k +
          '“ steht ' +
          JSON.stringify(v) +
          '.',
      )
    if (k.includes('.'))
      fail(
        'Die Konsole zeigt in der Projektion nur ganze Felder wie „' +
          k.split('.')[0] +
          '“.',
      )
  }
  const shown = entries.filter(([k, v]) => k !== '_id' && v)
  const hidden = entries.filter(([k, v]) => k !== '_id' && !v)
  if (shown.length && hidden.length)
    fail(
      'Eine Projektion zeigt Felder mit 1 oder blendet sie mit 0 aus, nicht beides. Nur _id: 0 darf dazukommen.',
    )
  const noId = entries.some(([k, v]) => k === '_id' && !v)
  const out = {}
  if (shown.length) {
    if (!noId && '_id' in doc) out._id = doc._id
    for (const [k] of shown) if (k in doc) out[k] = doc[k]
  } else
    for (const [k, v] of Object.entries(doc))
      if (!(k === '_id' && noId) && !hidden.some(([h]) => h === k)) out[k] = v
  return out
}

function sorter(spec) {
  if (!plain(spec) || !Object.keys(spec).length)
    fail('sort() erwartet ein Dokument wie { sterne: -1 }.')
  for (const [k, v] of Object.entries(spec))
    if (v !== 1 && v !== -1)
      fail(
        'In sort() steht 1 für aufsteigend und -1 für absteigend, bei „' +
          k +
          '“ steht ' +
          JSON.stringify(v) +
          '.',
      )
  return (a, b) => {
    for (const [k, dir] of Object.entries(spec)) {
      const pick = (d) => {
        const vs = lookup(d, k)
        return vs.length ? vs[0] : null
      }
      const c = order(pick(a), pick(b))
      if (c) return c * dir
    }
    return 0
  }
}

function update(doc, spec, method) {
  if (!plain(spec))
    fail(
      method +
        ' braucht als zweites Argument ein Update wie { $set: { feld: wert } }.',
    )
  for (const [op, fields] of Object.entries(spec)) {
    if (!op.startsWith('$')) {
      if (UPDATES.includes('$' + op))
        fail('Vor ' + op + ' fehlt das $: { $' + op + ': { … } }.')
      fail(
        'Ein Update braucht einen Operator wie $set: { $set: { ' +
          op +
          ': … } }. Ohne $set würde MongoDB das ganze Dokument ersetzen.',
      )
    }
    if (!UPDATES.includes(op))
      fail(
        'Den Update-Operator „' +
          op +
          '“ kennt die Konsole nicht. Sie kann ' +
          UPDATES.join(', ') +
          '.',
      )
    if (!plain(fields))
      fail(op + ' erwartet ein Dokument: { ' + op + ': { feld: wert } }.')
    for (const [k, v] of Object.entries(fields)) {
      if (k === '_id') fail('Die _id eines Dokuments lässt sich nicht ändern.')
      if (k.includes('.'))
        fail(
          'Die Konsole ändert nur ganze Felder wie „' + k.split('.')[0] + '“.',
        )
      if (op === '$set') doc[k] = v
      else if (op === '$unset') delete doc[k]
      else {
        if (typeof v !== 'number') fail('$inc erwartet eine Zahl.')
        if (k in doc && typeof doc[k] !== 'number')
          fail('$inc geht nur bei Zahlen, „' + k + '“ ist keine.')
        doc[k] = (doc[k] ?? 0) + v
      }
    }
  }
}

// ---------- Execution ----------
const copy = (v) => JSON.parse(JSON.stringify(v))
const auto = (id) => typeof id === 'string' && id.startsWith('ObjectId(')

// Runs a script. Returns the state and the output of the last command:
// { kind: 'docs' | 'count' | 'write' | 'list', docs, count, note, coll }.
export function runMongo(text, start = documents(0)) {
  const statements = parseMongo(text)
  if (!statements.length) fail('Schreibe zuerst einen Befehl.')
  let dbName = 'festival'
  const dbs = { festival: copy(start) }
  let made = 0,
    out = null
  for (const s of statements) {
    if (s.use) {
      dbName = s.use
      dbs[dbName] ??= {}
      out = { kind: 'note', note: 'Datenbank ' + dbName + ' ausgewählt' }
      continue
    }
    if (s.show) {
      if (s.show !== 'collections' && s.show !== 'dbs')
        fail('show kennt hier collections und dbs.')
      out = {
        kind: 'list',
        list: s.show === 'dbs' ? Object.keys(dbs) : Object.keys(dbs[dbName]),
        note: 'show ' + s.show,
      }
      continue
    }
    const db = dbs[dbName]
    if (!METHODS.includes(s.method))
      fail(
        'Die Methode „' +
          s.method +
          '“ kennt die Konsole nicht. Sie kann ' +
          METHODS.join(', ') +
          '.',
      )
    const write = /^(insert|update|delete)/.test(s.method)
    if (!(s.coll in db) && !s.method.startsWith('insert'))
      fail(
        'Die Sammlung „' +
          s.coll +
          '“ gibt es nicht. Vorhanden: ' +
          (Object.keys(db).join(', ') || 'keine') +
          '. Ein echtes MongoDB fände hier einfach nichts.',
      )
    const docs = (db[s.coll] ??= [])
    const [a, b] = s.args
    if (s.chain.length && s.method !== 'find')
      fail('sort() und limit() hängen nur an find().')
    if (s.method === 'find' || s.method === 'findOne') {
      let found = docs.filter((d) => matches(d, a ?? {}))
      for (const c of s.chain) {
        if (c.method === 'sort') found = [...found].sort(sorter(c.args[0]))
        else if (c.method === 'limit' || c.method === 'skip') {
          const n = c.args[0]
          if (!Number.isInteger(n) || n < 0)
            fail(
              c.method +
                '() erwartet eine ganze Zahl, z. B. ' +
                c.method +
                '(3).',
            )
          found =
            c.method === 'limit'
              ? n
                ? found.slice(0, n)
                : found
              : found.slice(n)
        } else if (c.method !== 'pretty')
          fail(
            'Nach find() kennt die Konsole sort(), limit(), skip() und pretty(), nicht ' +
              c.method +
              '().',
          )
      }
      if (s.method === 'findOne') found = found.slice(0, 1)
      out = {
        kind: 'docs',
        docs: found.map((d) => project(copy(d), b ?? {})),
        sorted: s.chain.some((c) => c.method === 'sort'),
        note:
          found.length +
          (found.length === 1 ? ' Dokument' : ' Dokumente') +
          ' gefunden',
      }
      continue
    }
    if (s.method === 'countDocuments') {
      const n = docs.filter((d) => matches(d, a ?? {})).length
      out = { kind: 'count', count: n, note: 'countDocuments · ' + n }
      continue
    }
    if (
      write &&
      s.method !== 'insertOne' &&
      s.method !== 'insertMany' &&
      a === undefined
    )
      fail(
        s.method +
          ' braucht einen Filter, z. B. ' +
          s.method +
          "({ gast: 'Tom Rauch' }).",
      )
    if (s.method === 'insertOne' || s.method === 'insertMany') {
      let list = a
      if (s.method === 'insertOne') {
        if (Array.isArray(a))
          fail('Für mehrere Dokumente nimm insertMany([ { … }, { … } ]).')
        if (!plain(a))
          fail('insertOne erwartet ein Dokument in geschweiften Klammern.')
        list = [a]
      } else if (!Array.isArray(a) || !a.every(plain))
        fail('insertMany erwartet eine Liste von Dokumenten: [ { … }, { … } ].')
      for (const d of list) {
        for (const k of Object.keys(d))
          if (k.startsWith('$'))
            fail(
              'Feldnamen beginnen nicht mit $. „' + k + '“ ist ein Operator.',
            )
        const doc =
          '_id' in d ? copy(d) : { _id: 'ObjectId(' + ++made + ')', ...copy(d) }
        if (docs.some((x) => equal(x._id, doc._id)))
          fail('E11000: Die _id ' + JSON.stringify(doc._id) + ' gibt es schon.')
        docs.push(doc)
      }
      out = {
        kind: 'write',
        coll: s.coll,
        note: s.method + ' · ' + list.length + ' eingefügt',
      }
      continue
    }
    if (s.method === 'updateOne' || s.method === 'updateMany') {
      if (b === undefined)
        fail(
          s.method +
            ' braucht zwei Teile: Filter und Update, z. B. ' +
            s.method +
            "({ gast: 'Ben Mayer' }, { $set: { antwort: 'Danke' } }).",
        )
      const hits = docs.filter((d) => matches(d, a))
      const chosen = s.method === 'updateOne' ? hits.slice(0, 1) : hits
      for (const d of chosen) update(d, b, s.method)
      if (!chosen.length) update({}, b, s.method)
      out = {
        kind: 'write',
        coll: s.coll,
        note:
          s.method +
          ' · ' +
          hits.length +
          ' gefunden, ' +
          chosen.length +
          ' geändert',
      }
      continue
    }
    // deleteOne, deleteMany
    const hits = docs.filter((d) => matches(d, a))
    const gone = new Set(s.method === 'deleteOne' ? hits.slice(0, 1) : hits)
    db[s.coll] = docs.filter((d) => !gone.has(d))
    out = {
      kind: 'write',
      coll: s.coll,
      note: s.method + ' · ' + gone.size + ' gelöscht',
    }
  }
  return { ...out, db: dbs[dbName], dbs }
}

// ---------- Display ----------
const show = (v) =>
  v === undefined
    ? '–'
    : v === null
      ? 'null'
      : typeof v === 'object'
        ? JSON.stringify(v).replace(/"([^"]+)":/g, '$1: ')
        : v
export function docTable(docs) {
  const columns = []
  for (const d of docs)
    for (const k of Object.keys(d)) if (!columns.includes(k)) columns.push(k)
  return {
    columns: columns.length ? columns : ['(leer)'],
    values: docs.map((d) => columns.map((k) => show(d[k]))),
  }
}
export function resultOf(out) {
  if (out.kind === 'docs') return docTable(out.docs)
  if (out.kind === 'count')
    return { columns: ['Anzahl'], values: [[out.count]] }
  if (out.kind === 'list')
    return { columns: ['Name'], values: out.list.map((n) => [n]) }
  if (out.kind === 'write') return docTable(out.db[out.coll] || [])
  return { columns: ['Meldung'], values: [[out.note]] }
}

// ---------- Grading ----------
const strip = (d) => {
  if (!auto(d._id)) return d
  const { _id, ...rest } = d
  return rest
}
// The first difference between two lists of documents, or null.
function compareDocs(mine, want, ordered) {
  if (mine.length !== want.length)
    return (
      'Du lieferst ' +
      mine.length +
      ' statt ' +
      want.length +
      (want.length === 1 ? ' Dokument.' : ' Dokumente.')
    )
  if (!want.length) return null
  const keys = (list) =>
    [...new Set(list.flatMap((d) => Object.keys(d)))].sort().join(', ')
  if (keys(mine) !== keys(want)) {
    if (
      keys(mine).split(', ').includes('_id') &&
      !keys(want).split(', ').includes('_id')
    )
      return 'Blende _id mit _id: 0 in der Projektion aus.'
    return 'Prüfe die Felder. Gesucht sind: ' + keys(want) + '.'
  }
  if (ordered) {
    if (mine.map(canon).join() === want.map(canon).join()) return null
    const sorted = (l) => l.map(canon).sort().join()
    return sorted(mine) === sorted(want)
      ? 'Die Dokumente stimmen, aber die Reihenfolge nicht. Prüfe sort().'
      : 'Prüfe Filter und Werte.'
  }
  const left = mine.map(canon)
  for (const w of want) {
    const j = left.indexOf(canon(w))
    if (j < 0) {
      const loose = (l) =>
        l
          .map((d) => canon(d).replace(/"/g, ''))
          .sort()
          .join()
      if (loose(mine) === loose(want))
        return 'Prüfe die Typen: Zahlen stehen ohne Anführungszeichen, Text mit.'
      return 'Prüfe Filter und Werte. Mindestens ein Dokument passt noch nicht.'
    }
    left.splice(j, 1)
  }
  return null
}

export function compareMongo(mine, want, task) {
  if (task.state) {
    const a = (mine.db[task.state] || []).map(strip),
      b = (want.db[task.state] || []).map(strip)
    const bare = (l) => l.map(({ _id, ...rest }) => rest)
    if (compareDocs(a, b, false) && !compareDocs(bare(a), bare(b), false))
      return (
        'Die Sammlung ' +
        task.state +
        ' weicht vom Ziel ab. Prüfe die _id. Lass sie bei neuen Dokumenten weg, MongoDB vergibt sie selbst.'
      )
    const d = compareDocs(a, b, false)
    return (
      d &&
      'Die Sammlung ' +
        task.state +
        ' weicht vom Ziel ab. ' +
        d.replace('Du lieferst', 'Sie enthält')
    )
  }
  if (want.kind === 'count') {
    if (mine.kind !== 'count')
      return 'Gefragt ist eine Anzahl. Nimm am Ende countDocuments().'
    return mine.count === want.count
      ? null
      : 'Du zählst ' + mine.count + ' statt ' + want.count + ' Dokumente.'
  }
  if (want.kind === 'docs') {
    if (mine.kind !== 'docs')
      return 'Gefragt sind Dokumente. Am Ende soll find() stehen.'
    return compareDocs(mine.docs, want.docs, want.sorted || !!task.order)
  }
  return canon(mine.list ?? mine.note) === canon(want.list ?? want.note)
    ? null
    : 'Prüfe den Befehl.'
}

export function gradeMongo(task, input, submit, variant = 0) {
  const mine = runMongo(input, documents(variant))
  const result = resultOf(mine)
  if (!submit) return { result, note: mine.note }
  for (const v of [variant, variant ? 0 : 1]) {
    const want = runMongo(task.answer, documents(v))
    const actual = v === variant ? mine : runMongo(input, documents(v))
    const reason = compareMongo(actual, want, task)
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
  return { ok: true, result, note: mine.note }
}

// The collections a task works on, as tables for the data view.
export const collectionTables = (names, v = 0) =>
  names.map((name) => ({
    name,
    ...docTable(documents(v)[name]),
    size: documents(v)[name].length,
  }))
