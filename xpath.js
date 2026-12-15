// Local course subset for data-centric XML. Compile to closures over a focus
// (node, position, size) and variable bindings. Never execute user code.
import { parseXML } from './xml.js'

const escapeXML = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
function tree(xml) {
  let index = 0
  function node(kind, name, value, parent) {
    return {
      kind,
      name,
      value,
      parent,
      index: index++,
      children: [],
      attrs: [],
    }
  }
  function visit(element, parent) {
    const { name, attrs, children, text } = element
    const n = node('Element', name, '', parent)
    for (const [k, v] of attrs) n.attrs.push(node('Attribut', k, v, n))
    // Ignore indentation between records. The course files have no mixed content.
    if (!children.length && text) n.children.push(node('Text', '', text, n))
    for (const child of children) n.children.push(visit(child, n))
    n.value = n.children.map((c) => c.value).join('')
    return n
  }
  const doc = node('Dokument', '', '', null)
  doc.children.push(visit(parseXML(xml), doc))
  doc.value = doc.children[0].value
  return doc
}
function serialize(n) {
  if (n.kind === 'Text') return escapeXML(n.value)
  const attrs = n.attrs
    .map((a) => ' ' + a.name + '="' + escapeXML(a.value) + '"')
    .join('')
  const inner = n.children.map(serialize).join('')
  return n.kind === 'Dokument'
    ? inner
    : '<' + n.name + attrs + '>' + inner + '</' + n.name + '>'
}
const atom = (v) => v?.value ?? v
const truth = (list) => !!list[0]
function compare(a, op, b) {
  let x = atom(a),
    y = atom(b)
  if (
    typeof x === 'number' ||
    typeof y === 'number' ||
    !['=', '!='].includes(op)
  ) {
    x = Number(x)
    y = Number(y)
  }
  switch (op) {
    case '=':
      return x === y
    case '!=':
      return x !== y
    case '>':
      return x > y
    case '<':
      return x < y
    case '>=':
      return x >= y
    case '<=':
      return x <= y
  }
}

function compile(source, language) {
  if (source.length > 4000)
    throw Error('Die Simulation erlaubt höchstens 4000 Zeichen.')
  const lex =
    /\s+|\/\/|\.\.|:=|>=|<=|!=|[\/.*@()[\],=<>]|\$?[\p{L}_][\p{L}\d_.-]*|\d+(?:\.\d+)?|"[^"]*"|'[^']*'/uy
  const tokens = []
  let pos = 0,
    i = 0,
    budget = 100000
  function fail(reason, at = tokens[i]?.at ?? source.length) {
    const lines = source.slice(0, at).split('\n')
    throw Error(
      'Zeile ' +
        lines.length +
        ', Spalte ' +
        (lines.at(-1).length + 1) +
        ' · ' +
        reason,
    )
  }
  while (pos < source.length) {
    const t = lex.exec(source)?.[0]
    if (!t)
      fail(
        'Prüfe das Zeichen „' + source[pos] + '“ und die Anführungszeichen.',
        pos,
      )
    if (t.trim()) tokens.push({ value: t, at: pos })
    if (tokens.length > 400) fail('Kürze den Ausdruck für die Simulation.', pos)
    pos = lex.lastIndex
  }
  function spend(n = 1) {
    budget -= n
    if (budget < 0)
      throw Error('Zu viele Zwischenergebnisse. Grenze den Pfad früher ein.')
  }
  const peek = () => tokens[i]?.value
  const pop = () => tokens[i++]?.value
  const take = (s) => peek() === s && !!pop()
  const need = (s) => take(s) || fail('Hier fehlt „' + s + '“.')
  const name = () =>
    /^[\p{L}_]/u.test(peek() || '')
      ? pop()
      : fail('Erwarte einen Element- oder Attributnamen.')
  const variable = () =>
    peek()?.startsWith('$') ? pop() : fail('Variablen beginnen mit $.')
  const bound = new Set()
  const doc = (c) => [c.doc]
  const focus = (c) => [c.node]
  function filters() {
    const tests = []
    while (take('[')) {
      tests.push(expression())
      need(']')
    }
    return (list, c) => {
      for (const test of tests)
        list = list.filter((node, k, all) => {
          spend()
          const res = test({ ...c, node, position: k + 1, size: all.length })
          return typeof res[0] === 'number' ? res[0] === k + 1 : truth(res)
        })
      return list
    }
  }
  function step(base, deep) {
    let select
    if (take('..')) select = (n) => (n.parent ? [n.parent] : [])
    else if (take('.')) select = (n) => [n]
    else if (peek() === 'text' && tokens[i + 1]?.value === '(') {
      pop()
      need('(')
      need(')')
      select = (n) => n.children.filter((v) => v.kind === 'Text')
    } else {
      const attr = take('@')
      const key = take('*') ? '*' : name()
      select = (n) =>
        (attr ? n.attrs : n.children).filter(
          (v) => v.kind !== 'Text' && (key === '*' || v.name === key),
        )
    }
    const filter = filters()
    return (c) => {
      const found = new Set()
      function visit(n) {
        spend()
        if (!n?.kind)
          throw Error('Ein Pfad braucht einen Knoten als Ausgangspunkt.')
        for (const v of filter(select(n), c)) found.add(v)
        if (deep) for (const child of n.children) visit(child)
      }
      for (const n of base(c)) visit(n)
      return [...found].sort((a, b) => a.index - b.index)
    }
  }
  function call() {
    const fn = peek()
    if (!['position', 'last', 'count', 'sum'].includes(fn))
      fail('Die Simulation kennt die Funktion „' + fn + '“ nicht.')
    pop()
    need('(')
    if (fn === 'position' || fn === 'last') {
      need(')')
      return (c) => [fn === 'position' ? c.position : c.size]
    }
    const path = expression()
    need(')')
    return (c) => {
      const list = path(c)
      if (fn === 'count') return [list.length]
      const total = list.reduce((n, item) => n + Number(atom(item)), 0)
      if (!Number.isFinite(total))
        throw Error('sum() braucht Zahlen. Prüfe, welche Knoten du addierst.')
      return [total]
    }
  }
  function path() {
    const first = peek()
    let base
    if (take('(')) {
      const parts = [expression()]
      if (language === 'XQuery') while (take(',')) parts.push(expression())
      need(')')
      base = (c) => parts.flatMap((f) => f(c))
    } else if (first?.startsWith('$')) {
      if (!bound.has(first))
        fail('Die Variable ' + first + ' ist noch nicht gebunden.')
      pop()
      base = (c) => c.vars.get(first)
    } else if (/^['"]/.test(first)) {
      const value = pop().slice(1, -1)
      base = () => [value]
    } else if (/^\d/.test(first)) {
      const value = Number(pop())
      base = () => [value]
    } else if (
      first !== 'text' &&
      tokens[i + 1]?.value === '(' &&
      /^[\p{L}_]/u.test(first)
    )
      base = call()
    else if (take('//')) base = step(doc, true)
    else if (take('/')) base = peek() === undefined ? doc : step(doc, false)
    else base = step(focus, false)
    if (peek() === '[') {
      const initial = base,
        filter = filters()
      base = (c) => filter(initial(c), c)
    }
    while (peek() === '/' || peek() === '//') base = step(base, pop() === '//')
    return base
  }
  function comparison() {
    const left = path()
    if (!['=', '!=', '<', '>', '<=', '>='].includes(peek())) return left
    const op = pop(),
      right = path()
    return (c) => {
      const a = left(c),
        b = right(c)
      spend(a.length * b.length)
      return [a.some((x) => b.some((y) => compare(x, op, y)))]
    }
  }
  function conjunction() {
    const terms = [comparison()]
    while (take('and')) terms.push(comparison())
    return terms.length === 1
      ? terms[0]
      : (c) => [terms.every((f) => truth(f(c)))]
  }
  function expression() {
    const terms = [conjunction()]
    while (take('or')) terms.push(conjunction())
    return terms.length === 1
      ? terms[0]
      : (c) => [terms.some((f) => truth(f(c)))]
  }
  function flwor() {
    need('for')
    const key = variable()
    need('in')
    const items = expression()
    bound.add(key)
    const bindings = []
    while (take('let')) {
      const k = variable()
      need(':=')
      bindings.push([k, expression()])
      bound.add(k)
    }
    const where = take('where') ? expression() : null
    let sort,
      dir = 1
    if (take('order')) {
      need('by')
      sort = expression()
      if (take('descending')) dir = -1
      else take('ascending')
    }
    need('return')
    const output = expression()
    return (c) => {
      const rows = []
      for (const v of items(c)) {
        const row = { ...c, vars: new Map([[key, [v]]]) }
        for (const [k, f] of bindings) row.vars.set(k, f(row))
        if (where && !truth(where(row))) continue
        const keys = sort ? sort(row) : []
        if (keys.length > 1)
          throw Error(
            'order by braucht pro Durchlauf höchstens einen Sortierwert.',
          )
        rows.push({ row, key: atom(keys[0]) })
      }
      if (sort)
        rows.sort(
          (a, b) => dir * (a.key === b.key ? 0 : a.key < b.key ? -1 : 1),
        )
      return rows.flatMap(({ row }) => output(row))
    }
  }
  if (!tokens.length) fail('Gib zuerst einen Ausdruck ein.')
  const run = language === 'XQuery' && peek() === 'for' ? flwor() : expression()
  if (peek())
    fail('Unerwartet „' + peek() + '“. Prüfe den Pfad und die Klammern.')
  return (root) => {
    budget = 100000
    return run({ doc: root, node: root, position: 1, size: 1 })
  }
}
function result(items) {
  return {
    columns: ['Typ', 'Treffer'],
    values: items.map((v) => {
      if (v.kind === 'Element' || v.kind === 'Dokument')
        return [v.kind, serialize(v)]
      if (v.kind === 'Attribut') return ['@' + v.name, v.value]
      if (v.kind === 'Text') return ['Text', v.value]
      return [
        typeof v === 'number'
          ? 'Zahl'
          : typeof v === 'boolean'
            ? 'Wahrheitswert'
            : 'Zeichenfolge',
        v,
      ]
    }),
  }
}
export function evaluatePath(xml, source, language = 'XPath') {
  return result(compile(source, language)(tree(xml)))
}
export function gradePath(task, input, submit, variant = 0) {
  const run = compile(input, task.path)
  const root = tree(task.documents[variant])
  const actual = result(run(root))
  if (!submit) return { result: actual }
  const expected = compile(task.answer, task.path)
  for (const index of [variant, 1 - variant]) {
    const doc = index === variant ? root : tree(task.documents[index])
    const got = index === variant ? actual.values : result(run(doc)).values
    const want = result(expected(doc)).values
    const at = want.findIndex(
      (v, k) => v[0] !== got[k]?.[0] || v[1] !== got[k]?.[1],
    )
    if (got.length === want.length && at === -1) continue
    const reason =
      index !== variant
        ? 'Bei geänderten Daten weicht dein Ergebnis ab. Prüfe feste Werte, Filter und Sortierung.'
        : !got.length
          ? 'Kein Treffer. Prüfe die Ebene und die Groß- und Kleinschreibung.'
          : got.length !== want.length
            ? 'Dein Ausdruck liefert ' +
              got.length +
              ' Treffer. Gesucht sind ' +
              want.length +
              '. Prüfe Filter und Wiederholungen.'
            : got[at][0] !== want[at][0]
              ? 'Treffer ' +
                (at + 1) +
                ' hat den Typ ' +
                got[at][0] +
                '. Gesucht ist ' +
                want[at][0] +
                '.'
              : 'Treffer ' +
                (at + 1) +
                ' weicht ab. Prüfe Werte und Reihenfolge.'
    return { ok: false, result: actual, reason }
  }
  return { ok: true, result: actual }
}
