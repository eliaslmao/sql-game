// Functional dependencies for the normal-form cases: closures and candidate keys.
// A task names its relation, its attributes and its FDs as [left, right] strings.
// kind 'closure' asks for the closure of task.of, kind 'keys' for all candidate keys.

const words = (s) =>
  String(s)
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean)

export const dependencies = (fds) =>
  fds.map(([left, right]) => [words(left), words(right)])

export function closure(start, fds) {
  const seen = new Set(start)
  for (let grown = true; grown;) {
    grown = false
    for (const [left, right] of dependencies(fds))
      if (left.every((a) => seen.has(a)))
        for (const a of right)
          if (!seen.has(a)) {
            seen.add(a)
            grown = true
          }
  }
  return seen
}

const covers = (set, attrs, fds) => closure(set, fds).size === attrs.length

// All minimal attribute sets whose closure is the whole relation.
export function candidateKeys(attrs, fds) {
  const keys = []
  for (let mask = 1; mask < 1 << attrs.length; mask++) {
    const set = attrs.filter((_, i) => mask & (1 << i))
    if (keys.some((k) => k.every((a) => set.includes(a)))) continue
    if (covers(set, attrs, fds)) keys.push(set)
  }
  return keys.sort(
    (a, b) => a.length - b.length || a.join().localeCompare(b.join()),
  )
}

export const show = (set, attrs) =>
  '{' + attrs.filter((a) => set.includes(a)).join(', ') + '}'

// Reads "{a, b}; {c}" or one set per line. Braces are optional.
export function parseSets(input, attrs) {
  const text = input.trim()
  if (!text) return []
  const parts = text.includes('{')
    ? [...text.matchAll(/\{([^{}]*)\}/g)].map((m) => m[1])
    : text.split(/[;\n]+/)
  if (
    text.includes('{') &&
    text.replace(/\{[^{}]*\}/g, '').replace(/[\s,;]/g, '')
  )
    throw Error('Schreibe jede Menge in geschweifte Klammern, z. B. {a, b}.')
  const sets = []
  for (const part of parts) {
    const set = [...new Set(words(part))]
    if (!set.length) continue
    for (const a of set)
      if (!attrs.includes(a))
        throw Error(
          'Unbekanntes Attribut „' +
            a +
            '“. Erlaubt sind: ' +
            attrs.join(', ') +
            '.',
        )
    sets.push(attrs.filter((a) => set.includes(a)))
  }
  return sets.filter(
    (s, i) => sets.findIndex((t) => t.join() === s.join()) === i,
  )
}

export function solution(task) {
  if (task.kind === 'closure')
    return show([...closure(words(task.of), task.fds)], task.attrs)
  return candidateKeys(task.attrs, task.fds)
    .map((k) => show(k, task.attrs))
    .join('; ')
}

export function gradeFD(task, input, submit) {
  const attrs = task.attrs
  const sets = parseSets(input, attrs)
  if (!sets.length) throw Error('Schreibe mindestens eine Menge, z. B. {a, b}.')
  const result = {
    columns: [task.kind === 'closure' ? 'Deine Hülle' : 'Deine Schlüssel'],
    values: sets.map((s) => [show(s, attrs)]),
  }
  if (!submit) return { result }
  const no = (reason) => ({ ok: false, result, reason })
  if (task.kind === 'closure') {
    if (sets.length > 1) return no('Gefragt ist genau eine Menge, die Hülle.')
    const start = words(task.of)
    const want = closure(start, task.fds)
    const got = sets[0]
    if (!start.every((a) => got.includes(a)))
      return no('Die Hülle enthält immer auch die Ausgangsattribute selbst.')
    if (got.some((a) => !want.has(a)))
      return no(
        'Deine Menge enthält ein Attribut, das sich aus den FDs nicht ableiten lässt.',
      )
    if (got.length < want.size)
      return no(
        'Es lässt sich noch mehr ableiten. Wende die FDs so lange an, bis nichts Neues dazukommt.',
      )
    return { ok: true, result }
  }
  const keys = candidateKeys(attrs, task.fds).map((k) => k.join())
  for (const set of sets) {
    if (!covers(set, attrs, task.fds))
      return no(
        show(set, attrs) +
          ' bestimmt nicht alle Attribute. Berechne seine Hülle.',
      )
    if (!keys.includes(set.join()))
      return no(
        show(set, attrs) +
          ' ist ein Superschlüssel, aber nicht minimal. Lass ein Attribut weg und prüfe erneut.',
      )
  }
  if (sets.length < keys.length)
    return no(
      'Es gibt noch ' +
        (keys.length - sets.length === 1
          ? 'einen weiteren Schlüsselkandidaten.'
          : 'weitere Schlüsselkandidaten.') +
        ' Attribute, die auf keiner rechten Seite stehen, gehören in jeden Schlüssel. Kombiniere sie mit anderen Attributen.',
    )
  return { ok: true, result }
}
