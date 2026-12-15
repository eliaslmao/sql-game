import { scenes, availableVoices } from './voice-plan.mjs'
import { readBook } from './plan.mjs'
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
const book = { scenes, voices: availableVoices(), ...readBook() }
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
  '";window.rainIndoor="' +
  read('rain-indoor.mp3').toString('base64') +
  '";' +
  'window.book=' +
  JSON.stringify(book) +
  ';window.workerSource=' +
  JSON.stringify(await bundle('worker.js')) +
  ';' +
  (await bundle('game.js'))
mkdirSync('../dist', { recursive: true })
const html = read('game.template', 'utf8')
  .replace('/*CSS*/', () => css)
  .replace('/*JS*/', () => js.replace(/<\/script/gi, '<\\/script'))
writeFileSync('../dist/index.html', html)
// Loaded by the start page. If it is missing, the ZIP was not extracted.
writeFileSync('../dist/start.js', "location.replace('dist/index.html')\n")
writeFileSync(
  '../dist/rain-CREDITS.txt',
  'Draußen: AMB Rain Loop 2 — Kresiek The Furry (CC0)\nhttps://opengameart.org/content/amb-rain-loop-2\nAusschnitt 07:28–09:56, gefiltert und als MP3 kodiert.\n\n' +
    'Drinnen: Rain and Thunder Loop — DoKashiteru (CC-BY 3.0)\nhttps://opengameart.org/content/rain-and-thunder-loop\nLizenz: https://creativecommons.org/licenses/by/3.0/\nAls MP3 (128 kbit/s) kodiert, Loop-Übergang mit 1,5 s Überblendung.\n',
)
for (let name of [
  '@fontsource/pixelify-sans',
  '@fontsource/nunito-sans',
  'sql.js',
])
  copyFileSync(
    'node_modules/' + name + '/LICENSE',
    '../dist/' + name.split('/').pop() + '-LICENSE.txt',
  )
mkdirSync('../dist/voices', { recursive: true })
for (const clip of readdirSync('voices')) {
  if (clip.endsWith('.mp3'))
    copyFileSync('voices/' + clip, '../dist/voices/' + clip)
}
