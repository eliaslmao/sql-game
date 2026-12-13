// Tab completes only the word that is being typed. It never proposes the next word.
export const KEYWORDS = (
  'SELECT FROM WHERE DISTINCT ORDER GROUP HAVING JOIN LEFT RIGHT FULL OUTER INNER USING ' +
  'UNION INTERSECT MINUS EXISTS BETWEEN LIKE NULL AND NOT CREATE TABLE VIEW INDEX PRIMARY ' +
  'FOREIGN REFERENCES CONSTRAINT CONSTRAINTS CHECK UNIQUE INSERT INTO VALUES UPDATE DELETE DROP ' +
  'ALTER COMMIT ROLLBACK SAVEPOINT COUNT SUM AVG MIN MAX TO_CHAR TO_DATE MONTHS_BETWEEN ' +
  'ADD_MONTHS LAST_DAY SYSDATE TRUNC ROUND UPPER LOWER SUBSTR LENGTH CONCAT CASCADE DUAL ' +
  'VARCHAR2 NUMBER INTEGER DATE CHAR DEFAULT DESC ASC NVL ANY ALL FOR LOCK EXCLUSIVE MODE ' +
  'DISABLE ENABLE WITH CASE WHEN THEN ELSE END'
).split(' ')
export function learnWords(w, sql) {
  w.glossary ??= {}
  for (const word of String(sql).toUpperCase().match(/[A-Z_][A-Z_0-9]*/g) || [])
    if (word.length > 2 && KEYWORDS.includes(word)) w.glossary[word] = true
}
export function candidates(w, task, seeds) {
  const list = []
  if (w.skills.tab1) list.push(...task.tables)
  if (w.skills.tab2)
    for (const t of task.tables)
      for (const col of seeds[t]?.[0].split(/,\s*(?=\w+\s)/) || [])
        list.push(col.split(' ')[0])
  if (w.skills.tab3) list.push(...Object.keys(w.glossary || {}))
  return [...new Set(list)]
}
// Keeps the writing style: "sel" → "select", "SEL" → "SELECT".
function styled(prefix, word) {
  if (!/^[A-Z_0-9]+$/.test(word)) return word
  return prefix === prefix.toUpperCase() ? word : word.toLowerCase()
}
const common = (a) =>
  a.reduce((p, s) => {
    let i = 0
    while (i < p.length && p[i].toLowerCase() === s[i]?.toLowerCase()) i++
    return p.slice(0, i)
  })
export function complete(text, pos, words) {
  const prefix = text.slice(0, pos).match(/[A-Za-z_][\w]*$/)?.[0]
  if (!prefix || prefix.length < 2) return null
  const hits = words
    .filter(
      (x) =>
        x.length > prefix.length &&
        x.toLowerCase().startsWith(prefix.toLowerCase()),
    )
    .sort((a, b) => a.length - b.length || a.localeCompare(b))
  if (!hits.length) return null
  const start = pos - prefix.length
  const fill =
    hits.length === 1
      ? styled(prefix, hits[0])
      : styled(prefix, common(hits))
  if (fill.length <= prefix.length) return { start, hits: hits.map((h) => styled(prefix, h)) }
  return { start, text: fill, hits: hits.map((h) => styled(prefix, h)) }
}
export function attach(input, w, task, seeds) {
  if (!w.skills.tab1 || !input || input.tagName !== 'TEXTAREA') return
  const words = candidates(w, task, seeds)
  let cycle = null
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) {
      cycle = null
      return
    }
    e.preventDefault()
    const pos = input.selectionStart
    if (pos !== input.selectionEnd) return
    if (cycle && cycle.end === pos) {
      cycle.i = (cycle.i + 1) % cycle.hits.length
      const next = cycle.hits[cycle.i]
      input.setRangeText(next, cycle.start, pos, 'end')
      cycle.end = cycle.start + next.length
    } else {
      const r = complete(input.value, pos, words)
      if (!r) return
      if (r.text) {
        input.setRangeText(r.text, r.start, pos, 'end')
        cycle =
          r.hits.length > 1
            ? { start: r.start, hits: r.hits, i: -1, end: r.start + r.text.length }
            : null
      } else {
        input.setRangeText(r.hits[0], r.start, pos, 'end')
        cycle = { start: r.start, hits: r.hits, i: 0, end: r.start + r.hits[0].length }
      }
    }
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}
