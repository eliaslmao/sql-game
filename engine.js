import init from 'sql.js/dist/sql-wasm-inline.js'
import { setup, today } from './seeds.js'
import { gradeFD } from './normal.js'
import { gradeForm } from './erm.js'
import { gradeXML } from './xml.js'
import { gradeSchema } from './rdm.js'
import { gradeJSON } from './json.js'
import { gradePath } from './xpath.js'
import { gradeMongo } from './mongo.js'
import { gradeInflux } from './influx.js'
const engine = init()
const ms = 86400000
const date = (n) => new Date(Math.round(n * ms))
const pad = (n) => String(n).padStart(2, '0')
function toChar(n, fmt) {
  if (n == null) return null
  const d = date(n),
    y = d.getUTCFullYear(),
    m = d.getUTCMonth() + 1
  const thu = date(Math.floor(n) + 3 - ((d.getUTCDay() + 6) % 7))
  const week =
    Math.floor((+thu - Date.UTC(thu.getUTCFullYear(), 0, 1)) / ms / 7) + 1
  const parts = {
    YYYY: y,
    MM: pad(m),
    DD: pad(d.getUTCDate()),
    HH24: pad(d.getUTCHours()),
    MI: pad(d.getUTCMinutes()),
    SS: pad(d.getUTCSeconds()),
    IW: pad(week),
    Q: Math.ceil(m / 3),
  }
  return fmt
    .toUpperCase()
    .replace(/YYYY|MM|DD|HH24|MI|SS|IW|Q/g, (t) => parts[t])
}
function toDate(s, fmt) {
  if (!s) return null
  const fields = fmt.toUpperCase().match(/YYYY|MM|DD|HH24|MI|SS/g)
  const numbers = s.match(/\d+/g)
  const {
    YYYY,
    MM = 1,
    DD = 1,
    HH24 = 0,
    MI = 0,
    SS = 0,
  } = Object.fromEntries(fields.map((f, i) => [f, +numbers[i]]))
  const t = Date.UTC(YYYY, MM - 1, DD, HH24, MI, SS) / ms
  if (!Number.isFinite(t) || date(t).getUTCDate() !== DD)
    throw Error('Ungültiges Datum')
  return t
}
const last = (n) =>
  Date.UTC(date(n).getUTCFullYear(), date(n).getUTCMonth() + 1, 0) / ms +
  (n % 1)
const end = (n) => Math.floor(last(n)) === Math.floor(n)
function addMonths(n, m) {
  const d = date(n),
    start = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m, 1) / ms + (n % 1)
  return end(n)
    ? last(start)
    : Math.min(last(start), start + d.getUTCDate() - 1)
}
function monthsBetween(a, b) {
  const x = date(a),
    y = date(b)
  const days = x.getUTCDate() - y.getUTCDate()
  return (
    (x.getUTCFullYear() - y.getUTCFullYear()) * 12 +
    x.getUTCMonth() -
    y.getUTCMonth() +
    (!days || (end(a) && end(b)) ? 0 : (days + (a % 1) - (b % 1)) / 31)
  )
}
function populate(db, task, v) {
  const seeds = setup(v, task)
  db.run('PRAGMA foreign_keys=ON')
  for (const [name, fn] of Object.entries({
    TO_CHAR: toChar,
    TO_DATE: toDate,
    ADD_MONTHS: addMonths,
    LAST_DAY: last,
    MONTHS_BETWEEN: monthsBetween,
    TRUNC: (x) => Math.trunc(x),
    CONCAT: (a, b) => (a ?? '') + String(b ?? ''),
    UPPER: (s) => s?.toUpperCase() ?? null,
    LOWER: (s) => s?.toLowerCase() ?? null,
  }))
    if (!(task.nativeCase && ['UPPER', 'LOWER'].includes(name)))
      db.create_function(name, fn)
  for (const name of new Set(['dual', ...task.tables])) {
    const [cols, rows] = seeds[name]
    db.run('CREATE TABLE ' + name + ' (' + cols + ')')
    for (const row of rows)
      db.run(
        'INSERT INTO ' + name + ' VALUES (' + row.map(() => '?') + ')',
        row,
      )
  }
  if (task.before) db.run(task.before)
}
function translate(input) {
  // Preserve quoted literals and identifiers while adapting the course dialect.
  const quoted = []
  let sql = input.replace(
    /'(?:''|[^'])*'|"(?:""|[^"])*"|--[^\n]*|\/\*[\s\S]*?\*\//g,
    (s) =>
      s.startsWith('/') || s.startsWith('--')
        ? ' '
        : '§' + (quoted.push(s) - 1) + '§',
  )
  if (
    /\b(attach|detach|pragma|vacuum|load_extension|sqlite_schema|sqlite_master)\b/i.test(
      sql,
    )
  )
    throw Error('Verwende die Tabellen im Schema.')
  if (/\b(limit|except|year\s*\(|ifnull\s*\()/i.test(sql))
    throw Error(
      'Prüfe den Oracle-Dialekt. Nutze MINUS, TO_CHAR oder NVL statt Funktionen anderer Systeme.',
    )
  sql = sql
    .replace(/\bMINUS\b/gi, ' EXCEPT ')
    .replace(/\bSYSDATE\b/gi, String(today))
    .replace(/\bNVL\s*\(/gi, 'IFNULL(')
    .replace(/\bDATE\s+(§\d+§)/gi, "TO_DATE($1,'YYYY-MM-DD')")
    .replace(
      /([\w.]+)\s*(>=|<=|<>|!=|=|<|>)\s*(ANY|ALL)\s*\(\s*SELECT\s+(\w+)\s+(FROM\s+[^()]+)\)/gi,
      (_, col, op, quant, src, from) => {
        const all = quant.toUpperCase() === 'ALL'
        const cmp = all
          ? {
              '>': '<=',
              '<': '>=',
              '=': '<>',
              '<>': '=',
              '!=': '=',
              '>=': '<',
              '<=': '>',
            }[op]
          : op
        const set = '(SELECT ' + src + ' AS __val ' + from + ')'
        return (
          '(CASE WHEN EXISTS (SELECT 1 FROM ' +
          set +
          ' WHERE ' +
          col +
          cmp +
          '__val) THEN ' +
          (all ? 0 : 1) +
          ' WHEN EXISTS (SELECT 1 FROM ' +
          set +
          ' WHERE __val IS NULL OR ' +
          col +
          ' IS NULL) THEN NULL ELSE ' +
          (all ? 1 : 0) +
          ' END)'
        )
      },
    )
    .replace(/\//g, ' * 1.0 / ')
    .replace(
      /\bINSERT\s+ALL\s+([\s\S]*?)SELECT\s+\*\s+FROM\s+dual\b/gi,
      (_, s) =>
        s
          .trim()
          .split(/\s+(?=INTO\b)/i)
          .map((t) => 'INSERT ' + t)
          .join(';'),
    )
    .replace(/\bROLLBACK\s+TO\s+SAVEPOINT\b/gi, 'ROLLBACK TO')
  return sql.replace(/§(\d+)§/g, (_, i) => quoted[i])
}
const sortRows = (rows, ordered) =>
  ordered
    ? rows
    : rows
        .slice()
        .sort((x, y) => JSON.stringify(x).localeCompare(JSON.stringify(y)))
function same(a, b, task) {
  if (!a || !b || JSON.stringify(a.audit) !== JSON.stringify(b.audit))
    return false
  if (
    a.columns.length !== b.columns.length ||
    a.values.length !== b.values.length
  )
    return false
  if (
    task.headers &&
    a.columns.join().toLowerCase() !== b.columns.join().toLowerCase()
  )
    return false
  return (
    JSON.stringify(sortRows(a.values, task.order)) ===
    JSON.stringify(sortRows(b.values, task.order))
  )
}
async function exec(task, input, v, inspect = false) {
  const db = new (await engine).Database()
  try {
    populate(db, task, v)
    const sql = translate(input)
    if (/\bON\s+UPDATE\s+CASCADE\b/i.test(sql))
      throw Error('Oracle kennt kein ON UPDATE CASCADE.')
    if (!task.check && !/^\s*(select|with)\b/i.test(sql))
      throw Error('Hier ist eine Abfrage mit SELECT gefragt.')
    let result,
      count = 0
    for (const stmt of db.iterateStatements(sql)) {
      if (++count > 1 && !task.check)
        throw Error('Bitte gib eine einzelne Abfrage ab.')
      const columns = stmt.getColumnNames(),
        values = []
      while (stmt.step()) {
        if (values.length >= 500)
          throw Error('Über 500 Zeilen. Prüfe deine Verknüpfungen.')
        values.push(stmt.get())
      }
      if (columns.length) result = { columns, values }
    }
    if (!result && !task.check) throw Error('Es fehlt eine Ergebnistabelle.')
    if (inspect && result) return result
    if (task.check)
      result = db.exec(task.check)[0] ?? { columns: [], values: [] }
    if (task.schema) {
      result.audit = []
      for (const name of task.schema) {
        const read = (q) => db.exec(q)[0]?.values || []
        const cols = read('PRAGMA table_info(' + name + ')').map(
          ([idx, col, type, nn, def, pk]) => [
            col.toLowerCase(),
            type.toUpperCase().replace(/\s/g, ''),
            pk ? 1 : nn,
            pk,
          ],
        )
        const keys = read('PRAGMA foreign_key_list(' + name + ')')
          .map((x) => x.slice(2, 7).join('|').toLowerCase())
          .sort()
        const unique = read('PRAGMA index_list(' + name + ')')
          .filter((x) => x[3] === 'u')
          .map((x) =>
            read('PRAGMA index_info("' + x[1].replaceAll('"', '""') + '")')
              .map((y) => y[2].toLowerCase())
              .join(),
          )
          .sort()
        result.audit.push({ cols, keys, unique })
      }
      for (const probe of task.probes || []) {
        db.run('SAVEPOINT probe')
        try {
          db.run(probe)
          result.audit.push(true)
        } catch {
          result.audit.push(false)
        }
        db.run('ROLLBACK TO probe; RELEASE probe')
      }
    }
    if (task.audit)
      result.audit = [
        result.audit,
        task.audit.map((name) =>
          sortRows(db.exec('SELECT * FROM ' + name)[0]?.values || [], false),
        ),
      ]
    if (task.views)
      result.audit.push(
        db.exec(
          "SELECT lower(name) FROM sqlite_master WHERE type='view' ORDER BY 1",
        )[0]?.values || [],
      )
    return result
  } finally {
    db.close()
  }
}
export async function evaluate({ task, input, submit = false, variant = 0 }) {
  if (task.path) return gradePath(task, input, submit, variant)
  if (task.xml) return gradeXML(task, input, submit)
  if (!input.trim())
    throw Error(
      task.choices || task.form
        ? 'Wähle zuerst eine Antwort.'
        : task.fds
          ? 'Schreibe zuerst deine Antwort.'
          : task.rdm
            ? 'Schreibe zuerst dein Schema.'
            : task.json
              ? 'Schreibe zuerst dein JSON.'
              : task.mongo || task.influx
                ? 'Schreibe zuerst einen Befehl.'
                : 'Schreibe zuerst deine Abfrage.',
    )
  if (task.fds) return gradeFD(task, input, submit)
  if (task.form) return gradeForm(task, input, submit)
  if (task.rdm) return gradeSchema(task, input, submit)
  if (task.json) return gradeJSON(task, input, submit)
  if (task.mongo) return gradeMongo(task, input, submit, variant)
  if (task.influx) return gradeInflux(task, input, submit, variant)
  if (task.alter) {
    const [add, disable, ...rest] = input
      .trim()
      .replace(/;$/, '')
      .split(';')
      .map((s) => s.trim().replace(/\s+/g, ' '))
    const created =
      /^alter table sitz add constraint pos check *\( *(nr *> *0|0 *< *nr) *\)$/i.test(
        add,
      )
    const off =
      created && /^alter table sitz disable constraint pos$/i.test(disable)
    return {
      ok: submit && off && !rest.length,
      reason:
        'Prüfe zuerst ADD CONSTRAINT mit der positiven Nummer und danach DISABLE CONSTRAINT pos.',
      result: {
        columns: ['Regel', 'Status'],
        values: [['pos', off ? 'DISABLED' : created ? 'ENABLED' : 'Fehlt']],
      },
    }
  }
  if (task.recall && task.words) {
    // Chapter 19: each topic needs a number of different matching terms.
    const text = input.toLowerCase()
    const missing = task.words
      .filter(
        ([, pattern, n]) =>
          new Set(text.match(new RegExp(pattern, 'gi'))).size < n,
      )
      .map(([topic]) => topic)
    if (input.length < 200) missing.push('längere Erklärungen')
    return {
      ok: !missing.length,
      reason: missing.length
        ? 'Dein Merkzettel ist noch dünn bei: ' + missing.join(', ') + '.'
        : '',
    }
  }
  if (task.recall) {
    const words = [
      /\b(trunc|add_months|last_day|sysdate|months_between|substr|to_char|upper|lower)\b/gi,
      /\b(inner|full|left|right|cross|self|outer)\b/gi,
    ]
    const ok =
      words.every(
        (r, i) => new Set(input.toLowerCase().match(r)).size >= i + 2,
      ) &&
      [/\bminus\b/i, /to_date/i, /from\s+dual/i].every((r) => r.test(input)) &&
      input.length >= 100
    return {
      ok,
      reason:
        'Prüfe, ob du alle Themen inklusive FROM und Testtabelle erwähnt und kurz erklärt hast.',
    }
  }
  if (task.choices) return { ok: input === task.answer }
  const result = await exec(task, input, variant, !submit)
  if (!submit) return { result }
  for (const v of [variant, variant ? 0 : 1]) {
    const expected = await exec(task, task.answer, v)
    const actual = v === variant ? result : await exec(task, input, v)
    if (!same(actual, expected, task)) {
      if (JSON.stringify(actual?.audit) !== JSON.stringify(expected.audit))
        return {
          ok: false,
          result,
          reason: task.schema
            ? 'Prüfe Spaltentypen, Schlüssel, Pflichtfelder und erlaubte Werte. Ein Testeintrag verhält sich anders.'
            : 'Die Tabellen weichen vom Ziel ab. Prüfe auch die Zeilen, die unverändert bleiben sollen.',
        }
      let reason =
        'Prüfe Werte, Duplikate' + (task.order ? ' und Reihenfolge' : '') + '.'
      if (!actual || actual.columns.length !== expected.columns.length)
        reason = 'Erwartet werden ' + expected.columns.length + ' Spalten.'
      else if (actual.values.length !== expected.values.length)
        reason =
          'Du lieferst ' +
          actual.values.length +
          ' statt ' +
          expected.values.length +
          ' Zeilen.'
      else if (task.headers) reason = 'Prüfe Werte und Spaltennamen.'
      return {
        ok: false,
        result,
        reason:
          v !== variant
            ? 'Bei geänderten Daten weicht dein Ergebnis ab. Vermeide fest eingetragene Ergebnisse.'
            : reason,
      }
    }
  }
  if (
    task.require &&
    !new RegExp(task.require, 'i').test(
      input
        .replace(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'/g, ' ')
        .replace(/\s+/g, ' '),
    )
  )
    return {
      ok: false,
      result,
      reason:
        task.requireHint ||
        'Das Ergebnis passt. Verwende noch die im Auftrag geforderte Technik.',
    }
  return { ok: true, result }
}
