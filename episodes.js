import { mission, sql } from './story.js'
// One episode header, then one or more challenges. Hints split at the question mark.
export function episodes(source) {
  for (const block of source.trim().split(/\n\s*\n/)) {
    const [header, ...tasks] = block.split('\n')
    const [id, title, n, line, after] = header.split('~')
    const steps = tasks.map((line) => {
      const [tables, prompt, answer, lesson, example, hint, flags = ''] =
        line.split('~')
      if (!hint || !hint.includes('?'))
        throw Error('Aufgabe ' + id + ' unvollständig')
      const options = {
        order: flags.includes('sort'),
        headers: flags.includes('alias'),
      }
      if (flags.startsWith('need:')) options.require = flags.slice(5)
      if (tables.startsWith('?'))
        return {
          ...sql('', prompt, answer, lesson, example, hint),
          choices: [answer, ...tables.slice(1).split('|')],
        }
      return sql(tables, prompt, answer, lesson, example, hint, options)
    })
    mission(+id, title, +n, line, after, ...steps)
  }
}
