// Local course simulation. XML documents and DTD fragments are separate inputs.
// Never resolve external resources or interpret markup as HTML.
const namePattern = /[:_\p{L}][:_\p{L}\p{N}.\-\p{M}·]*/uy
const spaces = /[ \t\r\n]+/y
const entities = new Map(
  Object.entries({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }),
)
const invalid = /[^\t\n\r\x20-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/u

function reader(source) {
  let pos = 0
  const fail = (why, at = pos) => {
    const lines = source.slice(0, at).split('\n')
    throw Error(
      'Zeile ' +
        lines.length +
        ', Spalte ' +
        (lines.at(-1).length + 1) +
        ' · ' +
        why,
    )
  }
  if (source.length > 32000) fail('Die Übung erlaubt höchstens 32 000 Zeichen.')
  function take(s) {
    if (!source.startsWith(s, pos)) return false
    pos += s.length
    return true
  }
  function expect(s) {
    if (!take(s)) fail('Hier fehlt „' + s + '“.')
  }
  function scan(pattern) {
    pattern.lastIndex = pos
    const m = pattern.exec(source)
    if (!m) return ''
    pos = pattern.lastIndex
    return m[0]
  }
  const name = () => scan(namePattern) || fail('Hier fehlt ein gültiger Name.')
  const space = () => scan(spaces)
  const gap = () => space() || fail('Hier fehlt ein Leerzeichen.')
  function until(end) {
    const from = pos
    const stop = source.indexOf(end, pos)
    if (stop < 0) fail('Der Abschluss „' + end + '“ fehlt.')
    pos = stop + end.length
    const s = source.slice(from, stop)
    const bad = s.search(invalid)
    if (bad >= 0) fail('Dieses Zeichen ist in XML unzulässig.', from + bad)
    return s
  }
  function comment() {
    if (!take('<!--')) return false
    const body = until('-->')
    if (body.includes('--') || body.endsWith('-'))
      fail('Im Kommentar ist ein doppelter Bindestrich verboten.')
    return true
  }
  return {
    fail,
    take,
    expect,
    scan,
    name,
    space,
    gap,
    until,
    comment,
    get pos() {
      return pos
    },
    get end() {
      return pos === source.length
    },
  }
}

export function parseXML(input) {
  const source = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const r = reader(source)
  const { take, expect, fail, space, name, until } = r
  const stack = []
  let root
  function content(quote) {
    let out = ''
    while (!r.end && source[r.pos] !== (quote || '<')) {
      const at = r.pos
      if (take('&')) {
        const ref = r.scan(/(?:#x[\da-fA-F]+|#\d+|amp|lt|gt|quot|apos);/y)
        if (!ref)
          fail('Unbekannter Verweis. Schreibe ein einzelnes & als &amp;.', at)
        const key = ref.slice(0, -1)
        if (entities.has(key)) out += entities.get(key)
        else {
          const code = Number(key.replace(/^#x/, '0x').replace(/^#/, ''))
          if (code > 0x10ffff || invalid.test(String.fromCodePoint(code)))
            fail('Ungültiger Zeichenverweis.', at)
          out += String.fromCodePoint(code)
        }
      } else {
        if (quote && source[at] === '<')
          fail('Schreibe < im Attribut als &lt;.')
        if (!quote && source.startsWith(']]>', at))
          fail('Im Text darf ]]> nicht vorkommen.')
        const ch = r.scan(/./suy)
        if (invalid.test(ch)) fail('Dieses Zeichen ist in XML unzulässig.', at)
        out += quote && /[\n\t]/.test(ch) ? ' ' : ch
      }
    }
    return out
  }
  if (
    /^<\?xml[ \t\n]/.test(source) &&
    !r.scan(
      /<\?xml[ \t\n]+version[ \t\n]*=[ \t\n]*(['"])1\.0\1(?:[ \t\n]+encoding[ \t\n]*=[ \t\n]*(['"])[A-Za-z][\w.-]*\2)?(?:[ \t\n]+standalone[ \t\n]*=[ \t\n]*(['"])(?:yes|no)\3)?[ \t\n]*\?>/y,
    )
  )
    fail('Prüfe die XML-Deklaration. Die Simulation unterstützt Version 1.0.')
  while (!r.end) {
    const parent = stack.at(-1)
    if (!parent) {
      space()
      if (r.end) break
    }
    if (r.comment()) continue
    if (take('<?')) {
      if (name().toLowerCase() === 'xml')
        fail('Die XML-Deklaration darf nur ganz am Anfang stehen.')
      if (!take('?>')) {
        r.gap()
        until('?>')
      }
      continue
    }
    if (parent && take('<![CDATA[')) {
      parent.text += until(']]>')
      continue
    }
    if (take('</')) {
      const end = name()
      if (!parent) fail('Kein offenes Element für </' + end + '>.')
      if (parent.name !== end)
        fail(
          'Schließe zuerst </' +
            parent.name +
            '> statt </' +
            end +
            '>. Achte auf Groß- und Kleinschreibung.',
        )
      space()
      expect('>')
      stack.pop()
      continue
    }
    if (take('<!'))
      fail(
        'In der Simulation stehen DTD und XML getrennt. Lass DOCTYPE und eigene Entitäten weg.',
      )
    if (!take('<')) {
      if (!parent) fail('Text außerhalb des Wurzelelements.')
      parent.text += content()
      continue
    }
    if (!parent && root) fail('Ein XML-Dokument hat nur ein Wurzelelement.')
    if (stack.length >= 64) fail('Die Simulation erlaubt höchstens 64 Ebenen.')
    const node = { name: name(), attrs: new Map(), children: [], text: '' }
    if (parent) parent.children.push(node)
    else root = node
    while (true) {
      const separated = space()
      if (take('/>')) break
      if (take('>')) {
        stack.push(node)
        break
      }
      if (r.end) fail('Das Starttag <' + node.name + '> ist unvollständig.')
      if (!separated) fail('Vor jedem Attribut muss ein Leerzeichen stehen.')
      const key = name()
      if (node.attrs.has(key))
        fail('Das Attribut „' + key + '“ steht zweimal in <' + node.name + '>.')
      space()
      expect('=')
      space()
      const quote = source[r.pos]
      if (!take('"') && !take("'"))
        fail('Setze den Wert von „' + key + '“ in Anführungszeichen.')
      node.attrs.set(key, content(quote))
      expect(quote)
    }
  }
  if (stack.length) fail('Am Ende fehlt </' + stack.at(-1).name + '>.')
  if (!root) fail('Schreibe ein XML-Dokument mit einem Wurzelelement.')
  return root
}

// A position automaton for each element model. Each occurrence of a child
// name has a distinct position. Edges connect it to all legal successors.
function model(r) {
  const { take, space, expect, fail } = r
  const nodes = []
  const connect = (from, to) => {
    for (const a of from) for (const b of to) a.next.add(b)
  }
  function part(depth) {
    if (depth > 32 || nodes.length > 128)
      fail('Das Inhaltsmodell ist zu groß für die Übung.')
    let group
    if (take('(')) {
      space()
      if (depth === 0 && take('#PCDATA')) {
        space()
        expect(')')
        return { text: true }
      }
      group = part(depth + 1)
      space()
      const choice = take('|')
      if (choice || take(',')) {
        do {
          space()
          const other = part(depth + 1)
          if (!choice) connect(group.last, other.first)
          group = {
            first:
              choice || group.empty
                ? [...group.first, ...other.first]
                : group.first,
            last:
              choice || other.empty
                ? [...group.last, ...other.last]
                : other.last,
            empty: choice
              ? group.empty || other.empty
              : group.empty && other.empty,
          }
          space()
        } while (take(choice ? '|' : ','))
      }
      expect(')')
    } else {
      if (!depth) fail('Setze das Inhaltsmodell in Klammern, etwa (#PCDATA).')
      const node = { name: r.name(), next: new Set() }
      nodes.push(node)
      group = { first: [node], last: [node], empty: false }
    }
    const count = r.scan(/[?*+]/y)
    if (count === '+' || count === '*') connect(group.last, group.first)
    if (count === '?' || count === '*') group.empty = true
    return group
  }
  const tree = part(0)
  if (tree.text) return tree
  const start = { next: new Set(tree.first), accept: tree.empty }
  for (const node of tree.last) node.accept = true
  for (const node of [start, ...nodes]) {
    node.edges = new Map()
    for (const to of node.next) {
      if (node.edges.has(to.name))
        fail(
          'Mehrdeutige DTD. „' +
            to.name +
            '“ könnte hier an zwei Stellen stehen.',
        )
      node.edges.set(to.name, to)
    }
  }
  return { start }
}

export function parseDTD(source) {
  const r = reader(source)
  const { take, expect, space, gap, name, fail } = r
  const rules = new Map(),
    attributes = new Map()
  space()
  while (!r.end) {
    if (take('<!ELEMENT')) {
      gap()
      const key = name()
      if (rules.has(key)) fail('Doppelte ELEMENT-Regel für „' + key + '“.')
      gap()
      const from = r.pos
      const rule = model(r)
      rule.raw = source.slice(from, r.pos)
      rules.set(key, rule)
      space()
      expect('>')
    } else if (take('<!ATTLIST')) {
      gap()
      const key = name()
      if (!attributes.has(key)) attributes.set(key, new Map())
      const attrs = attributes.get(key)
      do {
        gap()
        const attr = name()
        if (attrs.has(attr))
          fail('Das Attribut „' + attr + '“ ist doppelt deklariert.')
        gap()
        expect('(')
        const values = new Set()
        do {
          space()
          const value = r.scan(/[:_\p{L}\p{N}.\-\p{M}·]+/uy)
          if (!value) fail('In der Wertliste fehlt ein Wert.')
          if (values.has(value))
            fail('„' + value + '“ steht doppelt in der Wertliste.')
          values.add(value)
          space()
        } while (take('|'))
        expect(')')
        gap()
        if (!take('#REQUIRED'))
          fail(
            'Hier unterstützt die Simulation Pflichtattribute mit #REQUIRED.',
          )
        attrs.set(attr, values)
        if (r.scan(/[ \t\r\n]*>/y)) break
      } while (true)
    } else if (!r.comment())
      fail('Beginne eine Regel mit <!ELEMENT oder <!ATTLIST.')
    space()
  }
  if (!rules.size) fail('Schreibe mindestens eine ELEMENT-Regel.')
  for (const [key, attrs] of attributes) {
    if (!rules.has(key)) fail('Für „' + key + '“ fehlt die ELEMENT-Regel.')
    rules.get(key).attrs = attrs
  }
  return rules
}

const tag = (name) => '<' + name + '>'
export function validateXML(root, rules) {
  function visit(node, path) {
    const rule = rules.get(node.name)
    if (!rule) return path + ' ist in der DTD nicht deklariert.'
    for (const [key, values] of rule.attrs || []) {
      if (!node.attrs.has(key))
        return path + ' braucht das Pflichtattribut „' + key + '“.'
      const value = node.attrs.get(key).replace(/^ +| +$/g, '')
      if (!values.has(value))
        return (
          path +
          ' · „' +
          value +
          '“ ist für ' +
          key +
          ' unzulässig. Erlaubt sind ' +
          [...values].join(', ') +
          '.'
        )
    }
    for (const key of node.attrs.keys())
      if (!rule.attrs?.has(key))
        return path + ' hat ein unbekanntes Attribut „' + key + '“.'
    if (rule.text)
      return node.children.length
        ? path +
            ' erlaubt nur Text. Entferne ' +
            tag(node.children[0].name) +
            '.'
        : null
    if (/[^ \n\r\t]/.test(node.text))
      return path + ' darf keinen direkten Text enthalten.'
    let state = rule.start
    for (const [i, child] of node.children.entries()) {
      const next = state.edges.get(child.name)
      if (!next)
        return (
          path +
          ' · An Stelle ' +
          (i + 1) +
          ' steht ' +
          tag(child.name) +
          '. Erwartet wird ' +
          ([...state.edges.keys()].map(tag).join(' oder ') || 'das Ende') +
          '.'
        )
      const error = visit(child, path + '/' + child.name)
      if (error) return error
      state = next
    }
    return state.accept
      ? null
      : path +
          ' · Es fehlt ' +
          [...state.edges.keys()].map(tag).join(' oder ') +
          '.'
  }
  return visit(root, '/' + root.name)
}

// Compare the languages of both deterministic models, including all repeat
// counts. A shortest counterexample explains why a broader rule also fails.
function difference(a, b) {
  const queue = [[a, b, []]],
    seen = new Map()
  for (const [x, y, seq] of queue) {
    if (seen.get(x)?.has(y)) continue
    if (!seen.has(x)) seen.set(x, new Set())
    seen.get(x).add(y)
    if (!!x?.accept !== !!y?.accept)
      return (
        (seq.length
          ? 'Die Folge ' + seq.map(tag).join(' ')
          : 'Eine leere Folge') +
        (x?.accept ? ' darf nicht erlaubt sein.' : ' muss erlaubt sein.')
      )
    for (const k of new Set([
      ...(x?.edges.keys() || []),
      ...(y?.edges.keys() || []),
    ]))
      queue.push([x?.edges.get(k), y?.edges.get(k), [...seq, k]])
  }
}

function compareDTD(mine, want) {
  for (const [key, rule] of want) {
    const other = mine.get(key)
    if (!other) return 'Es fehlt die ELEMENT-Regel für ' + tag(key) + '.'
    if (other.text !== rule.text)
      return (
        tag(key) +
        (rule.text ? ' braucht Text (#PCDATA).' : ' braucht Kindelemente.')
      )
    if (!rule.text) {
      const error = difference(other.start, rule.start)
      if (error) return tag(key) + ' · ' + error
    }
    for (const [attr, values] of rule.attrs || []) {
      const list = other.attrs?.get(attr)
      if (!list)
        return tag(key) + ' braucht das Pflichtattribut „' + attr + '“.'
      for (const v of values)
        if (!list.has(v)) return attr + ' · In der Wertliste fehlt „' + v + '“.'
      for (const v of list)
        if (!values.has(v))
          return attr + ' · „' + v + '“ gehört nicht in die Wertliste.'
    }
    for (const attr of other.attrs?.keys() || [])
      if (!rule.attrs?.has(attr))
        return tag(key) + ' braucht kein Attribut „' + attr + '“.'
  }
  for (const key of mine.keys())
    if (!want.has(key)) return 'Die Regel für ' + tag(key) + ' ist überflüssig.'
}

function compareData(node, want, path = '', index = '') {
  if (node.name !== want.name)
    return (
      (path || 'Wurzel') +
      ' · Erwartet wird ' +
      tag(want.name) +
      ' statt ' +
      tag(node.name) +
      '.'
    )
  path += '/' + node.name + index
  for (const [key, value] of want.attrs)
    if (node.attrs.get(key) !== value)
      return path + ' · Prüfe ' + key + ' anhand der Vorlage.'
  for (const key of node.attrs.keys())
    if (!want.attrs.has(key))
      return path + ' · Unerwartetes Attribut „' + key + '“.'
  if (node.text.trim() !== want.text.trim())
    return (
      path + ' · Der Text „' + node.text.trim() + '“ passt nicht zur Vorlage.'
    )
  const seen = new Map()
  for (const [i, child] of want.children.entries()) {
    const n = (seen.get(child.name) || 0) + 1
    seen.set(child.name, n)
    if (!node.children[i]) return path + ' · Es fehlt ' + tag(child.name) + '.'
    const error = compareData(
      node.children[i],
      child,
      path,
      n > 1 ? '[' + n + ']' : '',
    )
    if (error) return error
  }
  if (node.children.length > want.children.length)
    return (
      path + ' · Ein Kind zu viel ab Stelle ' + (want.children.length + 1) + '.'
    )
}

export function gradeXML(task, input, submit) {
  const values = []
  let reason
  if (task.xml === 'DTD') {
    const rules = parseDTD(input)
    for (const [key, rule] of rules) {
      values.push([
        key,
        rule.raw,
        [...(rule.attrs || [])]
          .map(([a, v]) => a + ' (' + [...v].join('|') + ')')
          .join(', ') || '–',
      ])
    }
    reason = validateXML(parseXML(task.sample), rules)
    if (!reason && submit) reason = compareDTD(rules, parseDTD(task.answer))
  } else {
    const root = parseXML(input)
    function show(node, depth) {
      values.push([
        '· '.repeat(depth) + node.name,
        node.text.trim(),
        [...node.attrs].map(([k, v]) => k + '=' + v).join(', ') || '–',
      ])
      for (const child of node.children) show(child, depth + 1)
    }
    show(root, 0)
    if (task.dtd) reason = validateXML(root, parseDTD(task.dtd))
    if (reason) reason = 'Wohlgeformt, aber laut DTD ungültig. ' + reason
    else if (submit) reason = compareData(root, parseXML(task.answer))
  }
  const result = {
    columns:
      task.xml === 'DTD'
        ? ['Element', 'Inhalt', 'Pflichtattribute']
        : ['Element', 'Text', 'Attribute'],
    values,
  }
  if (reason) return { result, ok: false, reason }
  return submit ? { result, ok: true } : { result }
}
