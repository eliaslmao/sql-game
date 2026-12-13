import { build } from 'esbuild'
import {
  readFileSync as read,
  writeFileSync,
  mkdirSync,
  copyFileSync,
  readdirSync,
} from 'node:fs'
const bundle = async (entry) =>
  (
    await build({
      entryPoints: [entry],
      bundle: true,
      format: 'iife',
      platform: 'browser',
      external: ['node:*', 'fs', 'crypto', 'path', 'os'],
      write: false,
      minify: true,
      legalComments: 'inline',
    })
  ).outputFiles[0].text
const data = read('LERNPLAN.md', 'utf8').replaceAll('\\', '')
const scenes = [
  ...read('STORYBOOK.md', 'utf8').matchAll(/^(\d+)\. (.+?) \| (.+)$/gm),
].map(([, id, opening, closing], i) => {
  if (+id !== i + 1) throw Error('Fehlende Szene vor ' + id)
  return { opening, closing }
})
if (scenes.length !== 86) throw Error('Unvollständiges Storybook')
const book = {
  scenes,
  goals: [...data.matchAll(/\*\*SQL-(\d+)\*\* (.+?) 〔(.+)〕/g)].map(
    ([, id, title, refs]) => ({ id: +id, title, refs }),
  ),
  links: [...data.matchAll(/^- (P\d+) \[(.+?)\]\((.+)\)/gm)].map(
    ([, key, title, url]) => ({ key, title, url }),
  ),
}
if (book.goals.length !== 86) throw Error('Lernplan unvollständig')
const css = read('style.css', 'utf8').replace(
  /FONT\((.+?),\s*(\d+)\)/g,
  (_, name, weight) =>
    'url(data:font/woff2;base64,' +
    read(
      'node_modules/@fontsource/' +
        name +
        '/files/' +
        name +
        '-latin-' +
        weight +
        '-normal.woff2',
      'base64',
    ) +
    ')',
)
if ((css.match(/data:font\/woff2/g) || []).length !== 3)
  throw Error('Schriften fehlen')
const js =
  'window.rainAudio="' +
  read('rain.mp3').toString('base64') +
  '";' +
  'window.book=' +
  JSON.stringify(book) +
  ';window.workerSource=' +
  JSON.stringify(await bundle('worker.js')) +
  ';' +
  (await bundle('game.js'))
mkdirSync('dist', { recursive: true })
const html = read('game.template', 'utf8')
  .replace('/*CSS*/', () => css)
  .replace('/*JS*/', () => js.replace(/<\/script/gi, '<\\/script'))
writeFileSync('dist/index.html', html)
writeFileSync(
  'dist/rain-CREDITS.txt',
  'AMB Rain Loop 2 — Kresiek The Furry (CC0)\nhttps://opengameart.org/content/amb-rain-loop-2\nAusschnitt 07:28–09:56, gefiltert und als MP3 kodiert.\n',
)
for (let name of [
  '@fontsource/pixelify-sans',
  '@fontsource/nunito-sans',
  'sql.js',
])
  copyFileSync(
    'node_modules/' + name + '/LICENSE',
    'dist/' + name.split('/').pop() + '-LICENSE.txt',
  )
mkdirSync('dist/voices', { recursive: true })
for (const clip of readdirSync('voices')) {
  if (clip.endsWith('.mp3'))
    copyFileSync('voices/' + clip, 'dist/voices/' + clip)
}
