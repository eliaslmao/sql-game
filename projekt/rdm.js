// Relational schemas in the course's text form, e.g.
//   Film (_titel_, dauer, #saal)
// One table per line or separated by commas. The primary key is underlined in
// the course; in the game it stands between underscores. A foreign key starts
// with # and names the table it points to, e.g. #saal, #fk_saal or
// #laeuft_in_saal. A key that is also a foreign key is written _#gast_.

const fold = (s) =>
  String(s)
    .toLowerCase()
    .replaceAll('ä', 'ae')
    .replaceAll('ö', 'oe')
    .replaceAll('ü', 'ue')
    .replaceAll('ß', 'ss')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')

const table = /([\p{L}][\p{L}\p{N}_]*)\s*\(([^()]*)\)/gu
const example = 'Saal (_name_, plaetze)'

function attribute(raw, label) {
  let s = raw.trim(),
    fk = false,
    pk = false
  if (s.startsWith('#')) {
    fk = true
    s = s.slice(1).trim()
  }
  const key = s.match(/^_(.+)_$/)
  if (key) {
    pk = true
    s = key[1].trim()
  }
  if (s.startsWith('#')) {
    fk = true
    s = s.slice(1).trim()
  }
  if (!s)
    throw Error(
      'In „' +
        label +
        '“ steht ein leeres Attribut. Trenne Attribute mit Kommas.',
    )
  if (/^_|_$/.test(s))
    throw Error(
      'Setze einen Schlüssel in „' +
        label +
        '“ zwischen zwei Unterstriche, z. B. _' +
        s.replace(/^_+|_+$/g, '') +
        '_.',
    )
  const name = fold(s)
  if (!name) throw Error('„' + raw.trim() + '“ ist kein gültiger Name.')
  return { name, pk, fk, raw: (fk ? '#' : '') + s }
}

export function parseSchema(input) {
  const text = String(input).replace(/\r/g, '')
  const rest = text.replace(table, '').replace(/[\s,;.]/g, '')
  if (rest)
    throw Error(
      'Schreibe jede Tabelle als Name (Attribut, …), z. B. ' + example + '.',
    )
  const relations = []
  for (const [, label, body] of text.matchAll(table)) {
    const name = fold(label)
    if (relations.some((r) => r.name === name))
      throw Error('Die Tabelle „' + label + '“ steht zweimal da.')
    const attrs = body.split(',').map((a) => attribute(a, label))
    for (const [i, a] of attrs.entries())
      if (attrs.findIndex((b) => b.name === a.name) !== i)
        throw Error('In „' + label + '“ steht „' + a.raw + '“ zweimal.')
    relations.push({ name, label, attrs })
  }
  return relations
}

const list = (attrs) => attrs.map((a) => a.raw).join(', ') || '–'

// The table a foreign key points to: the longest table name inside its name.
function pointsTo(a, names) {
  return (
    names
      .filter((n) => a.name.includes(n))
      .sort((x, y) => y.length - x.length)[0] ?? null
  )
}

export function gradeSchema(task, input, submit) {
  const mine = parseSchema(input)
  if (!mine.length)
    throw Error('Schreibe mindestens eine Tabelle, z. B. ' + example + '.')
  const result = {
    columns: ['Tabelle', 'Primärschlüssel', 'Fremdschlüssel', 'Weitere'],
    values: mine.map((r) => [
      r.label,
      list(r.attrs.filter((a) => a.pk)),
      list(r.attrs.filter((a) => a.fk && !a.pk)),
      list(r.attrs.filter((a) => !a.pk && !a.fk)),
    ]),
  }
  if (!submit) return { result }
  const no = (reason) => ({ ok: false, result, reason })
  const want = parseSchema(task.answer)
  const names = [...want.map((r) => r.name), ...(task.known || []).map(fold)]
  const label = (n) =>
    want.find((r) => r.name === n)?.label ??
    (task.known || []).find((k) => fold(k) === n)
  for (const r of mine)
    if (!want.some((w) => w.name === r.name))
      return no(
        'Eine Tabelle „' +
          r.label +
          '“ ist hier nicht gefragt. Gesucht sind: ' +
          want.map((w) => w.label).join(', ') +
          '.',
      )
  for (const r of want)
    if (!mine.some((m) => m.name === r.name))
      return no('Es fehlt die Tabelle „' + r.label + '“.')
  for (const r of want) {
    const m = mine.find((x) => x.name === r.name)
    const plain = (rel) => rel.attrs.filter((a) => !a.fk)
    for (const a of plain(r))
      if (!plain(m).some((b) => b.name === a.name))
        return no(
          m.attrs.some((b) => b.name === a.name)
            ? '„' +
                a.raw +
                '“ in „' +
                r.label +
                '“ zeigt auf keine andere Tabelle. Lass das # weg.'
            : 'In „' + r.label + '“ fehlt das Attribut „' + a.raw + '“.',
        )
    const wantFK = r.attrs
      .filter((a) => a.fk)
      .map((a) => ({ ...a, to: pointsTo(a, names) }))
    for (const b of plain(m))
      if (!plain(r).some((a) => a.name === b.name)) {
        const to = pointsTo(b, names)
        return no(
          to && wantFK.some((a) => a.to === to)
            ? '„' +
                b.raw +
                '“ in „' +
                r.label +
                '“ verweist auf „' +
                label(to) +
                '“. Markiere einen Fremdschlüssel mit #.'
            : '„' + b.raw + '“ gehört nicht in „' + r.label + '“.',
        )
      }
    const myFK = m.attrs
      .filter((a) => a.fk)
      .map((a) => ({ ...a, to: pointsTo(a, names) }))
    for (const b of myFK)
      if (!b.to)
        return no(
          'Der Fremdschlüssel „' +
            b.raw +
            '“ in „' +
            r.label +
            '“ nennt keine Tabelle. Nimm den Namen der Zieltabelle auf, z. B. #' +
            (wantFK[0]?.to ?? names[0]) +
            '.',
        )
    for (const a of wantFK) {
      const i = myFK.findIndex((b) => b.to === a.to)
      if (i < 0)
        return no(
          '„' +
            r.label +
            '“ braucht einen Fremdschlüssel auf „' +
            label(a.to) +
            '“. Markiere ihn mit #.',
        )
      myFK.splice(i, 1)
    }
    if (myFK.length)
      return no(
        'Der Fremdschlüssel „' +
          myFK[0].raw +
          '“ gehört nicht in „' +
          r.label +
          '“. Prüfe, auf welcher Seite der Beziehung m, cm oder c steht.',
      )
    const key = (rel) =>
      rel.attrs
        .filter((a) => a.pk)
        .map((a) => (a.fk ? '#' + pointsTo(a, names) : a.name))
        .sort()
        .join()
    if (key(m) !== key(r)) {
      const keys = r.attrs.filter((a) => a.pk)
      return no(
        'In „' +
          r.label +
          '“ stimmt der Primärschlüssel nicht. ' +
          (keys.length > 1 && keys.every((a) => a.fk)
            ? 'Bei einer Zwischentabelle bilden beide Fremdschlüssel zusammen den Schlüssel. Unterstreiche jeden einzeln.'
            : keys.length === 1 && keys[0].fk
              ? 'Eine Untertabelle übernimmt den Schlüssel der Obertabelle: unterstrichen und mit #.'
              : 'Setze jedes Schlüsselattribut zwischen Unterstriche, z. B. _' +
                keys[0].name +
                '_.'),
      )
    }
  }
  return { ok: true, result }
}

const html = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  )

// The schema as it looks on paper: keys underlined, foreign keys with #.
export function schemaView(text) {
  return (
    '<div class="rdm">' +
    parseSchema(text)
      .map(
        (r) =>
          '<p><b>' +
          html(r.label) +
          '</b> (' +
          r.attrs
            .map((a) => (a.pk ? '<u>' + html(a.raw) + '</u>' : html(a.raw)))
            .join(', ') +
          ')</p>',
      )
      .join('') +
    '</div>'
  )
}
