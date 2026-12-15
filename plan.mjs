// Reads both learning plans for the build and the tests. Goal n belongs to case n.
import { readFileSync } from 'node:fs'
import { PREMIERE, tp3Goals } from './story.js'

const read = (name) =>
  readFileSync(new URL('./' + name, import.meta.url), 'utf8').replaceAll(
    '\\',
    '',
  )
const items = (text, prefix) =>
  [
    ...text.matchAll(
      new RegExp('\\*\\*' + prefix + '-(\\d+)\\*\\* (.+?) 〔(.+)〕', 'g'),
    ),
  ].map(([, id, title, refs]) => ({
    id: +id,
    code: prefix + '-' + id,
    title,
    refs,
  }))
const sources = (text) =>
  [...text.matchAll(/^- (P\d+) \[(.+?)\]\((.+)\)/gm)].map(
    ([, key, title, url]) => ({
      key,
      title,
      url: url.replace(/^<|>$/g, ''),
    }),
  )

export function readBook() {
  const sql = read('LERNPLAN.md'),
    tp3 = read('LERNPLAN-TP3.md')
  const goals = items(sql, 'SQL')
  if (goals.length !== PREMIERE) throw Error('Lernplan unvollständig')
  const third = items(tp3, 'TP3')
  if (third.length !== 67) throw Error('TP3-Lernplan unvollständig')
  for (const [i, n] of tp3Goals.entries())
    goals.push({ ...third.find((g) => g.id === n), id: PREMIERE + 1 + i })
  const links = [...sources(sql), ...sources(tp3)]
  links.forEach((l, i) => {
    if (l.key !== 'P' + (i + 1)) throw Error('Quelle fehlt vor ' + l.key)
  })
  return { goals, links }
}
