import './build.mjs'
import http from 'node:http'
import { readFileSync } from 'node:fs'
const html = readFileSync('../dist/index.html')
http
  .createServer((req, res) => {
    const clip =
      /^\/(?:dist\/)?voices\/(\d+-(?:line|aftermath|task\d+)\.mp3|[a-z]+-\d+-[0-9a-f]{12}\.mp3)$/.exec(
        req.url,
      )
    if (clip) {
      try {
        const data = readFileSync('../dist/voices/' + clip[1])
        res.writeHead(200, {
          'Content-Type': 'audio/mpeg',
          'Content-Length': data.length,
        })
        res.end(data)
      } catch {
        res.writeHead(404)
        res.end()
      }
      return
    }
    if (
      !['/', '/index.html', '/shell.html', '/dist/index.html'].includes(
        req.url.split('?')[0],
      )
    ) {
      res.writeHead(404)
      res.end()
      return
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    })
    res.end(html)
  })
  .listen(4186, '127.0.0.1', () => console.log('http://127.0.0.1:4186/'))
