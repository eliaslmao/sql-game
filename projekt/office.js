import { market } from './market.js'
import { westWing, wingWidth } from './fundbuero.js'
import { town, sites, truck, W, H } from './town.js'
// Original 480 × 288 pixel stage. Map coordinates use the character's feet.
import { doors, district, names, siteOf, windowXs } from './district.js'
import { places } from './hunt.js'
import { cue, locationSound, stepSound } from './sound.js'
import { walkSpeed, walkCost, spend } from './energy.js'
import { item, petArt } from './wardrobe.js'
import { coin, gem } from './coin.js'
import { first as messwerte } from './act-messwerte.js'
export function office(canvas, interact, progress) {
  let c = canvas.getContext('2d')
  canvas.width = 1440
  canvas.height = 864
  c.scale(3, 3)
  c.imageSmoothingEnabled = false
  const ink = '#302745',
    edge = '#57466a',
    light = '#fff1c7',
    green = '#88deaf',
    pink = '#f88794',
    gold = '#ffd472'
  const r = (x, y, w, h, color) => {
    c.fillStyle = color
    c.fillRect(Math.round(x), Math.round(y), w, h)
  }
  function box(x, y, w, h, body, shadow = edge) {
    r(x, y, w, h, ink)
    r(x + 1, y + 1, w - 2, h - 2, body)
    r(x + 1, y + h - 3, w - 2, 2, shadow)
  }
  function text(s, x, y, color = light, size = 7) {
    c.font = '700 ' + size + 'px Arial'
    c.fillStyle = color
    c.textAlign = 'center'
    c.fillText(s, x, y)
  }
  let seed = 5
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const tiles = []
  const wall = (x, y, w, h) => {
    tiles.push([x, y, w, h])
  }
  const player = { x: 212, y: 174 },
    keys = new Set()
  const actors = [
    // Juna stands behind the counter beside the entrance; players talk to her
    // from the front.
    {
      x: 161,
      y: 183,
      at: [161, 228],
      name: 'Juna',
      color: '#f59f79',
      hair: '#783958',
    },
    { x: 84, y: 108, name: 'Milo', color: green, hair: '#aa653e' },
    { x: 408, y: 140, name: 'Nika', color: '#acaaff', hair: '#38304f' },
    { x: 361, y: 221, name: 'Ari', color: '#e4bd70', hair: '#497687' },
  ]
  const spots = [
    ...actors,
    { x: 142, y: 134, name: 'Dein PC' },
    { x: 62, y: 212, name: 'Spielautomat' },
    { x: 436, y: 202, name: 'Kaffee' },
  ]
  // Reachable interaction points, including the wall-mounted noticeboard.
  const furniture = [
    { name: 'Fundbüro', x: -99, y: 129, index: 31, hit: [-155, 80, 113, 44] },
    // Things to poke around in: index names match `poke` in game.js.
    {
      name: 'Krimskrams-Kiste',
      x: -172,
      y: 180,
      index: 'kiste',
      hit: [-212, 186, 78, 46],
    },
    {
      name: 'Koffer',
      x: -40,
      y: 188,
      index: 'koffer',
      hit: [-67, 186, 54, 44],
    },
    {
      name: 'Paketregal',
      x: -178,
      y: 116,
      index: 'regal1',
      hit: [-210, 43, 54, 64],
    },
    {
      name: 'Paketregal',
      x: -32,
      y: 116,
      index: 'regal2',
      hit: [-57, 43, 46, 64],
    },
    {
      name: 'Wasserspender',
      x: 46,
      y: 122,
      index: 'wasser',
      hit: [38, 80, 15, 34],
    },
    { name: 'Pinnwand', x: 86, y: 92, index: 8, hit: [64, 45, 59, 30] },
    { name: 'Sofa', x: 251, y: 122, index: 7, hit: [214, 80, 74, 36] },
    { name: 'Lampe', x: 204, y: 122, index: 'lamp', hit: [194, 79, 20, 37] },
    // Reached from the gap between the server racks and Nika's desk.
    {
      name: 'Drucker',
      x: 410,
      y: 100,
      index: 'printer',
      hit: [426, 80, 30, 26],
    },
    ...[340, 367].map((x) => ({
      name: 'Server',
      x: x + 12,
      y: 113,
      index: 9,
      hit: [x, 69, 25, 42],
    })),
  ]
  function floor(x, y, w, h, a, b) {
    r(x, y, w, h, a)
    for (let i = 0; i < w; i += 16)
      for (let j = 0; j < h; j += 16) {
        r(x + i, y + j, 16, 1, b)
        r(x + i, y + j, 1, 16, b)
        for (let k = 0; k < 8; k++)
          r(
            x + i + 1 + Math.floor(rand() * 14),
            y + j + 1 + Math.floor(rand() * 14),
            1,
            1,
            b + '73',
          )
      }
  }
  function pane(x, y) {
    box(x, y, 57, 38, '#665b97')
    r(x + 2, y + 2, 53, 28, '#8571ae')
    for (let i = 0; i < 53; i += 7) {
      const h = Math.floor(rand() * 16) + 7
      r(x + 2 + i, y + 30 - h, Math.min(7, 53 - i), h, '#474773')
      for (let j = 0; j < h - 4; j += 4)
        for (let k = 1; k < 7; k += 3)
          if (rand() > 0.5)
            r(
              x + 2 + i + k,
              y + 32 - h + j,
              1,
              2,
              rand() > 0.4 ? '#ffbc88' : '#87b6ce',
            )
    }
    for (const i of [0, 18, 36, 54]) {
      r(x + i, y, 3, 33, ink)
      r(x + i + 1, y, 1, 31, '#827ea5')
    }
    r(x, y + 30, 57, 2, ink)
    r(x - 1, y + 32, 59, 3, '#e1cdd3')
    for (let i = 0; i < 10; i++) r(x + 8 + i, y + 13 - i, 2, 1, '#ffe9fa4d')
  }
  const greenery = []
  function plant(x, y) {
    greenery.push({ x, y, name: 'Pflanze' })
    box(x - 6, y - 9, 13, 10, '#ca7370', '#87485e')
    box(x - 8, y - 11, 17, 5, '#ffb180', '#ce7768')
    for (const [a, b] of [
      [-9, -20],
      [5, -23],
      [-4, -28],
      [-5, -17],
      [1, -19],
    ]) {
      r(x + a, y + b, 6, 9, ink)
      r(x + a - 1, y + b + 2, 8, 5, ink)
      r(x + a + 1, y + b + 1, 4, 7, '#43917a')
      r(x + a + 1, y + b + 1, 2, 4, green)
    }
    wall(x - 8, y - 11, 17, 14)
  }
  function chair(x, y) {
    r(x - 6, y + 5, 13, 2, ink)
    r(x, y, 2, 7, ink)
    box(x - 8, y - 6, 17, 10, '#8a789b')
    box(x - 9, y - 14, 19, 14, '#5b5378')
    r(x - 6, y - 12, 13, 7, '#76698e')
    r(x - 5, y - 11, 11, 1, '#a297b4')
  }
  // Your own office chair, smaller than the others.
  const shell = '#4f7fa8',
    soft = '#7fb0d0',
    shade = '#355a80'
  function seat(x, y) {
    // Turned to the viewer: cushion in front of the backrest.
    r(x - 6, y + 8, 13, 2, '#34264455')
    r(x - 1, y + 2, 3, 4, ink)
    r(x - 5, y + 5, 11, 2, ink)
    for (const a of [-6, 0, 5]) r(x + a, y + 7, 2, 2, ink)
    r(x - 5, y - 14, 11, 11, ink)
    r(x - 6, y - 13, 13, 10, ink)
    r(x - 5, y - 13, 11, 10, shade)
    r(x - 4, y - 12, 9, 8, shell)
    r(x - 4, y - 12, 9, 1, soft)
    for (const a of [-8, 6]) r(x + a, y - 7, 3, 6, ink)
    box(x - 7, y - 5, 15, 8, soft, shade)
    r(x - 6, y - 4, 13, 1, '#a9d0e6')
  }
  function pc(x, y, active = false) {
    box(x - 6, y - 3, 13, 4, '#aaa0b2')
    r(x - 2, y - 9, 5, 7, ink)
    box(x - 12, y - 19, 25, 15, '#605985')
    r(x - 10, y - 17, 21, 10, active ? '#206174' : '#334377')
    for (let i = 0; i < 4; i++)
      r(
        x - 8 + (i % 2) * 2,
        y - 16 + i * 2,
        4 + Math.floor(rand() * 10),
        1,
        i % 2 ? green : '#93adf3',
      )
    box(x - 9, y + 2, 19, 5, '#ded1ce', '#9990a9')
    r(x - 6, y + 4, 10, 1, '#736686')
    box(x + 13, y + 1, 5, 6, '#eee4d9')
  }
  function desk(x, y, w, active = false) {
    r(x - 1, y + 5, w + 3, 23, '#30254245')
    for (const d of [3, w - 7]) box(x + d, y + 18, 5, 9, '#817084')
    box(x, y, w, 22, '#ecc997', '#b57f68')
    r(x + 1, y + 1, w - 2, 2, '#ffe9b7')
    for (let i = 0; i < 6; i++)
      r(
        x + 3 + Math.floor(rand() * (w - 12)),
        y + 4 + Math.floor(rand() * 13),
        7,
        1,
        '#e1b688',
      )
    pc(x + Math.floor(w / 2), y + 10, active)
    box(x + 5, y + 5, 9, 11, light, '#d7ad98')
    for (let i = 0; i < 3; i++) r(x + 7, y + 7 + i * 2, 5, 1, '#b07979')
    wall(x - 4, y, w + 8, 28)
  }
  // A desk turned 90°: monitors seen from the side, windows beside them.
  // Each station is [offset from the top, 'left' | 'right', active].
  function vdesk(x, y, h, stations) {
    const w = 30
    r(x - 1, y + 5, w + 3, h + 4, '#30254245')
    for (const d of [3, h - 6]) {
      box(x + 2, y + d + 4, 4, 8, '#817084')
      box(x + w - 6, y + d + 4, 4, 8, '#817084')
    }
    box(x, y, w, h, '#ecc997', '#b57f68')
    r(x + 1, y + 1, w - 2, 2, '#ffe9b7')
    for (let i = 0; i < 5; i++)
      r(
        x + 4 + ((i * 7) % 20),
        y + 6 + Math.floor(rand() * (h - 14)),
        1,
        7,
        '#e1b688',
      )
    for (const [o, side, active] of stations) {
      const m = y + o,
        left = side === 'left'
      const sx = left ? x + 17 : x + 8
      box(sx - 1, m + 9, 7, 4, '#aaa0b2')
      box(sx, m - 6, 5, 17, '#605985')
      r(left ? sx : sx + 4, m - 4, 1, 13, active ? '#62d6ee' : '#93adf3')
      box(left ? x + 4 : x + w - 12, m - 3, 8, 12, '#ded1ce', '#9990a9')
      r(left ? x + 6 : x + w - 10, m - 1, 4, 1, '#736686')
      box(left ? x + 5 : x + w - 10, m + 12, 5, 4, '#eee4d9')
    }
    wall(x - 4, y, w + 8, h + 6)
  }
  // Draws fn mirrored around x = a / 2, shifted down by dy. Walls are not mirrored.
  function flip(a, dy, fn) {
    c.save()
    c.translate(a, dy)
    c.scale(-1, 1)
    fn()
    c.restore()
  }
  function mug(x, y) {
    box(x, y, 8, 9, light, '#bf8078')
    r(x + 1, y + 1, 6, 2, '#8a4c44')
    r(x + 8, y + 2, 2, 4, ink)
  }
  // A three-seater seen from the front, its back against the wall.
  function sofa(x, y) {
    const body = '#c9545f',
      lit = '#ea7f7c',
      top = '#f9aa9c',
      dark = '#96405a'
    r(x + 1, y + 33, 72, 3, '#34264455')
    for (const a of [x + 4, x + 65]) box(a, y + 30, 5, 5, '#a8694f', '#70443f')
    // Backrest with softly rounded corners and three cushions.
    r(x + 6, y, 62, 20, ink)
    r(x + 5, y + 1, 64, 19, ink)
    r(x + 6, y + 1, 62, 19, body)
    r(x + 7, y + 1, 60, 1, top)
    for (let i = 0; i < 3; i++) {
      const a = x + 9 + i * 19
      r(a, y + 4, 17, 14, lit)
      r(a + 1, y + 3, 15, 1, top)
      r(a, y + 5, 1, 12, top)
      r(a + 16, y + 5, 1, 13, dark)
      r(a + 8, y + 9, 1, 2, dark)
    }
    // Seat: the cushions catch the light, their front edge lies in shade.
    r(x + 8, y + 17, 58, 2, dark)
    r(x + 8, y + 19, 58, 13, ink)
    for (let i = 0; i < 3; i++) {
      const a = x + 9 + i * 19
      r(a, y + 19, 18, 5, top)
      r(a, y + 20, 18, 4, '#f29389')
      r(a, y + 24, 18, 3, body)
    }
    r(x + 9, y + 28, 56, 3, dark)
    // Arms with round tops in front of the seat.
    for (const a of [x, x + 64]) {
      r(a + 1, y + 10, 8, 23, ink)
      r(a, y + 11, 10, 21, ink)
      r(a + 1, y + 11, 8, 20, body)
      r(a + 2, y + 11, 6, 5, lit)
      r(a + 2, y + 11, 6, 1, top)
      r(a + 1, y + 29, 8, 2, dark)
    }
    // A yellow pillow in the corner and a blanket over the other arm.
    box(x + 11, y + 9, 12, 11, gold, '#ca824d')
    r(x + 13, y + 11, 3, 1, light)
    r(x + 62, y + 9, 13, 17, ink)
    r(x + 63, y + 10, 11, 15, '#4f9a97')
    for (const b of [12, 16, 20]) r(x + 63, y + b, 11, 2, '#a5e0cd')
    for (let i = 0; i < 4; i++) r(x + 63 + i * 3, y + 25, 2, 2, '#a5e0cd')
  }
  // Signs keep their centre but use a smaller plate than before.
  function label(x, y, w, s) {
    const n = Math.round(w * 0.84)
    box(x + Math.round((w - n) / 2), y + 1, n, 11, ink)
    text(s, x + w / 2, y + 8.6, gold, 6)
  }
  // Little wooden signs hanging on the wall. An arrow points to the next room,
  // a click walks there. `from`: solved cases before the sign goes up.
  const signs = [
    { x: 25, y: 53, text: '← Fundbüro', to: [-105, 150], from: 0 },
    { x: 285, y: 51, text: 'Technik →', to: [350, 156], from: 0 },
    { x: 285, y: 65, text: 'Deck →', to: [350, 156], from: 3 },
    { x: 335, y: 51, text: '← Büro', to: [285, 156], from: 0 },
    { x: -11, y: 53, text: 'Büro →', to: [66, 150], from: 0 },
    { x: -193, y: 39, text: '← Archiv', to: [-318, 150], from: 112 },
    { x: -294, y: 39, text: 'Fundbüro →', to: [-105, 150], from: 112 },
  ]
  for (const a of signs) {
    c.font = '700 5px Arial'
    a.word = a.text.replace(/[←→ ]/g, '')
    a.w = Math.ceil(c.measureText(a.word).width) + 13
  }
  function sign({ x, y, w, text: s, word }) {
    const left = s[0] === '←'
    r(x + 4, y - 3, 1, 3, '#d8c2a0')
    r(x + w - 5, y - 3, 1, 3, '#d8c2a0')
    box(x, y, w, 10, '#a86f52', '#7d4f43')
    r(x + 1, y + 1, w - 2, 1, '#cf9468')
    const a = left ? x + 3 : x + w - 8
    r(a, y + 4, 5, 1, light)
    for (const i of [1, 2]) {
      const b = left ? a + i : a + 4 - i
      r(b, y + 4 - i, 1, 1, light)
      r(b, y + 4 + i, 1, 1, light)
    }
    text(word, x + w / 2 + (left ? 3.5 : -3), y + 6.4, light, 5)
  }
  // The header shows the current place and, smaller, the room inside it.
  function locate(area) {
    canvas.setAttribute('aria-label', area)
    const where = document.querySelector('#where')
    if (!where) return
    const [place, part = ''] = area.split(' · ')
    where.querySelector('b').textContent = place
    where.querySelector('small').textContent = part
  }
  // Small name tag under a person.
  function tag(x, y, s) {
    c.font = '700 5.5px Arial'
    const w = Math.ceil(c.measureText(s).width) + 6
    c.fillStyle = '#302745d9'
    c.fillRect(Math.round(x - w / 2), y, w, 9)
    text(s, x, y + 6.5, light, 5.5)
  }
  // Quiet prompt: a small E key cap and the target's name.
  function hint(x, y, s) {
    c.font = '700 5px Arial'
    const w = Math.ceil(c.measureText(s).width) + 14
    const left = Math.round(x - w / 2)
    c.fillStyle = '#1d1831c4'
    c.fillRect(left, y, w, 9)
    r(left + 1, y + 1, 7, 7, gold)
    r(left + 1, y + 7, 7, 1, '#c98a3c')
    text('E', left + 4.5, y + 6, ink, 5.5)
    c.textAlign = 'left'
    c.font = '700 5px Arial'
    c.fillStyle = light
    c.fillText(s, left + 11, y + 6.3)
  }
  function room() {
    r(0, 0, 480, 288, '#26233f')
    for (let i = 0; i < 220; i++)
      r(Math.floor(rand() * 480), Math.floor(rand() * 288), 2, 1, '#514371')
    box(15, 27, 450, 235, '#b2a1bf')
    r(18, 33, 444, 212, edge)
    floor(24, 81, 304, 160, '#898666', '#777555')
    floor(328, 81, 128, 160, '#74728a', '#635f78')
    r(24, 81, 432, 8, '#392b4944')
    for (const x of [126, 224, 392]) pane(x, 41)
    r(24, 76, 432, 5, ink)
    r(24, 77, 432, 2, '#997f97')
    box(320, 35, 10, 99, '#dfd2d7')
    box(320, 183, 10, 61, '#dfd2d7')
    wall(316, 35, 18, 102)
    wall(316, 180, 18, 64)
    for (const y of [125, 183]) box(317, y, 16, 10, '#786795')
    box(64, 45, 59, 29, '#644862')
    r(67, 48, 53, 23, '#966963')
    for (let i = 0; i < 5; i++) {
      const x = 69 + i * 10,
        y = 50 + (i % 2) * 6
      box(x, y, 9, 13, [gold, light, pink, green, light][i])
      r(x + 4, y, 2, 2, ink)
    }
    plant(304, 110)
    for (let x = 190; x < 317; x += 6)
      r(
        x,
        44 + Math.round(Math.sin((x - 190) / 40) * 4),
        3,
        3,
        x % 4 ? gold : pink,
      )
    for (const x of [340, 367]) {
      box(x, 69, 25, 41, '#46415d')
      for (let j = 0; j < 5; j++) {
        box(x + 2, 71 + j * 7, 21, 6, '#595474')
        r(x + 4, 73 + j * 7, 9, 1, ink)
        r(x + 17, 73 + j * 7, 3, 1, j % 2 ? pink : green)
      }
      wall(x - 4, 75, 31, 37)
    }
    // Bench desk at a right angle to the window: Milo left, your PC right.
    vdesk(96, 86, 72, [
      [20, 'left', false],
      [48, 'right', true],
    ])
    box(98, 88, 10, 12, light, '#d7ad98')
    for (let i = 0; i < 3; i++) r(100, 90 + i * 3, 6, 1, '#b07979')
    mug(112, 146)
    seat(141, 143)
    vdesk(424, 112, 58, [[26, 'left', false]])
    mug(440, 118)
    // Reception beside the entrance: Juna works behind it and faces the door.
    box(102, 186, 94, 30, '#d09873', '#965d60')
    r(103, 187, 92, 17, '#ffdda0')
    box(118, 176, 24, 16, '#57527a', ink)
    for (const y of [179, 182, 185]) r(121, y, 18, 1, '#6f6a8a')
    r(128, 192, 4, 5, ink)
    box(122, 196, 16, 3, '#aaa0b2')
    mug(182, 189)
    box(148, 191, 22, 10, '#f9f2da')
    r(151, 193, 16, 1, '#af7c73')
    r(151, 196, 11, 1, edge)
    label(123, 204, 51, 'EMPFANG')
    wall(98, 182, 102, 37)
    // Paper bin and water cooler under the noticeboard.
    box(27, 102, 9, 11, '#6f6a8a', '#4f4a6b')
    r(28, 101, 7, 2, '#fffaf0')
    box(38, 92, 15, 22, '#d9dbe8', '#9a9cb5')
    box(40, 80, 11, 13, '#8fd3ef', '#5aa6cb')
    r(42, 83, 2, 7, '#c9f0ff')
    r(51, 99, 3, 2, ink)
    r(39, 114, 13, 2, '#34264469')
    wall(24, 82, 32, 34)
    // Copier in the corner under the window; the bench stays reachable.
    box(428, 86, 26, 18, '#c9c4d6', '#8e88a6')
    box(430, 80, 22, 8, '#e9e5f0', '#a7a1bc')
    r(433, 83, 15, 1, ink)
    r(446, 91, 5, 3, green)
    box(433, 96, 16, 5, '#fffaf0', '#d8cfbf')
    wall(426, 80, 30, 26)
    // Lounge in the back corner: the sofa on a rug, beside it a small table
    // with a reading lamp. The lamp shade is drawn live.
    box(214, 106, 74, 46, '#806277', '#543f5d')
    r(217, 109, 68, 40, '#6d6590')
    for (let x = 220; x < 282; x += 7) r(x, 145, 4, 2, '#a99bc4')
    sofa(214, 80)
    wall(213, 80, 76, 37)
    box(196, 100, 16, 16, '#ae705a', '#7d4f45')
    r(198, 102, 12, 2, '#d39265')
    r(203, 88, 2, 13, ink)
    wall(193, 80, 20, 37)
    // Arcade turned sideways against the wall: screen and stick face the room.
    r(25, 234, 30, 2, '#34264469')
    box(26, 184, 20, 50, '#98517c', '#6d3a5c')
    r(28, 186, 16, 5, '#ffd36e')
    for (const x of [30, 35, 40]) r(x, 188, 2, 1, '#98517c')
    // GAMES painted down the side, letter by letter.
    for (const [i, rows] of [
      ['.#####', '##....', '##.###', '##..##', '.#####'],
      ['.####.', '##..##', '######', '##..##', '##..##'],
      ['##..##', '######', '######', '##..##', '##..##'],
      ['######', '##....', '####..', '##....', '######'],
      ['.#####', '##....', '.####.', '....##', '#####.'],
    ].entries())
      for (const [layer, color] of [
        [1, '#5b2c4d'],
        [0, ['#ffd472', '#ffc069', '#ffa96b', '#ff9277', '#f87f8e'][i]],
      ])
        rows.forEach((row, j) =>
          [...row].forEach((k, n) => {
            if (k === '#')
              r(32 + n + layer, 195 + i * 7 + j + layer, 1, 1, color)
          }),
        )
    box(44, 192, 6, 18, '#252846')
    r(45, 194, 4, 14, green)
    r(46, 196, 1, 4, '#d9fff0')
    box(44, 210, 10, 6, '#d66885')
    r(50, 205, 2, 6, ink)
    r(49, 203, 4, 3, pink)
    r(46, 213, 2, 1, gold)
    wall(24, 182, 32, 54)
    // Coffee counter against the outer wall of the tech room.
    box(386, 210, 64, 28, '#b68270')
    r(387, 212, 62, 7, '#f2cd96')
    wall(382, 208, 73, 32)
    box(395, 189, 29, 28, '#d5c5b2')
    box(399, 193, 21, 21, ink)
    r(403, 196, 13, 3, green)
    mug(405, 204)
    mug(388, 207)
    for (let i = 0; i < 3; i++) {
      box(266 + i * 24, 222, 5, 15, '#b7b2c7')
      r(263 + i * 24, 236, 11, 2, ink)
      if (i < 2) r(270 + i * 24, 226, 20, 3, '#bd6064')
    }
    r(24, 241, 432, 4, ink)
    r(24, 245, 432, 5, '#d6c6d3')
    r(207, 239, 82, 16, '#a28b83')
    for (let i = 0; i < 3; i++) r(207, 240 + 6 * i, 82, 2, '#65546a')
  }
  // Cache both wings together. The original office keeps its world coordinates.
  const bg = document.createElement('canvas')
  bg.width = canvas.width + wingWidth * 3
  bg.height = canvas.height
  const screen = c
  c = bg.getContext('2d')
  c.scale(3, 3)
  c.translate(wingWidth, 0)
  room()
  westWing({ r, box, text, label, floor, wall })
  c = screen
  function person(p, walk = 0, back = false) {
    const x = p.x - 8,
      y = p.y - 21
    r(x + 1, y + 19, 14, 3, '#34264469')
    const palette = {
      '#': ink,
      A: p.color || pink,
      C: p.hair || '#c65b78',
      H: p.hair || '#603958',
      S: p.skin || '#ffcb98',
      P: '#dd856b',
      W: light,
      D: '#414167',
      L: p.color || '#6194ac',
      B: '#ffddb2',
    }
    if (p.hair) {
      palette.A = p.hair
      palette.B = '#ffffff3d'
    }
    sprite.forEach((row, j) =>
      [...row].forEach((k, i) => {
        if (k === ' ') return
        if (
          back &&
          j >= 7 &&
          j <= 11 &&
          (k !== '#' || (j <= 9 && i >= 5 && i <= 10))
        )
          k = 'H'
        if (!back && j === 5 && !p.hair && i >= 5)
          r(x + i + 2, y + j, 2, 2, ink)
        r(
          x + i,
          y + j + (j >= 18 && walk && (i < 8 ? walk > 0 : walk < 0) ? -2 : 0),
          1,
          1,
          palette[k],
        )
      }),
    )
    if (!p.hair && !back) {
      r(x + 6, y + 5, 11, 1, light)
      r(x + 7, y + 2, 2, 2, light)
    }
    if (
      !back &&
      (p === actors[2] || (p === player && progress().world.hero === 2))
    ) {
      r(x + 4, y + 8, 8, 1, ink)
      r(x + 5, y + 8, 2, 1, green)
    }
  }
  function marker(p, t, s) {
    const y = p.y - 39 + Math.round(Math.sin(t / 270) * 2)
    const primary = s === '!',
      post = s === '✉'
    box(
      p.x - 7,
      y,
      15,
      15,
      primary ? gold : post ? '#88deaf' : '#77c8ff',
      primary ? '#eb9255' : post ? '#3d8f6a' : '#3e70cf',
    )
    r(p.x - 2, y + 15, 5, 2, ink)
    if (post) {
      // A pixel envelope: errands lead somewhere else on the map.
      r(p.x - 4, y + 4, 9, 7, ink)
      r(p.x - 3, y + 5, 7, 5, light)
      for (let i = 0; i < 4; i++) {
        r(p.x - 3 + i, y + 5 + i, 1, 1, ink)
        r(p.x + 3 - i, y + 5 + i, 1, 1, ink)
      }
      return
    }
    text(primary ? '!' : '★', p.x + 0.5, y + 11, primary ? ink : '#153568', 11)
  }
  // The item taken out of the bag, held at the side.
  function carried() {
    const held = errand.held
    if (!held) return
    const x = Math.round(player.x) + 6,
      y = Math.round(player.y) - 11
    if (held === 'stick') {
      box(x - 1, y, 8, 5, '#73d5c0')
      r(x + 6, y + 1, 3, 3, light)
    }
    // Printouts, folder, ticket and pass differ in paper and print.
    const paper = {
      liste: [light, '#7a6f93', '#7a6f93'],
      preisliste: [light, '#7a6f93', '#c98a4b'],
      presseliste: [light, '#415da1', '#7a6f93'],
      mappe: ['#6ba2e3', light, light],
      lieferschein: ['#fff4c9', '#c98a4b', '#7a6f93'],
      unterschrift: ['#fff4c9', '#c98a4b', '#ec555f'],
      kurve: [light, '#ec555f', '#438462'],
      ticket: ['#6fb3a8', light, gold],
      pass: ['#e3c25b', light, ink],
    }[held]
    if (paper) {
      r(x - 1, y - 1, 7, 9, ink)
      r(x, y, 5, 7, paper[0])
      r(x + 1, y + 2, 3, 1, paper[1])
      r(x + 1, y + 4, 3, 1, paper[2])
    }
    if (held === 'sensor') {
      r(x, y - 4, 4, 12, ink)
      r(x + 1, y - 3, 2, 7, light)
      r(x + 1, y, 2, 4, '#ec555f')
      r(x + 1, y + 5, 2, 2, '#6fe4d2')
    }
    if (held === 'marker')
      for (const [dy, c] of [
        [0, '#438462'],
        [4, '#4a4458'],
      ]) {
        r(x - 1, y + dy - 1, 9, 4, ink)
        r(x, y + dy, 5, 2, c)
        r(x + 5, y + dy, 2, 2, light)
      }
    if (held === 'aepfel')
      for (const [dx, dy] of [
        [0, 4],
        [4, 4],
        [2, 1],
      ]) {
        r(x + dx - 1, y + dy - 1, 5, 5, ink)
        r(x + dx, y + dy, 3, 3, '#ec555f')
      }
  }
  // Keep the tap history of the remaining plant in existing saves.
  const studioPlants = greenery.map((p) => ({ ...p, index: 42 }))
  // Archive beyond the lost-property counter. The doorway lines up with
  // the green runner. Its walls stay outside the old walkable area.
  wall(-230, 32, 15, 99)
  wall(-230, 180, 15, 64)
  wall(-460, 72, 223, 40)
  wall(-454, 188, 82, 42)
  function archive(t, ready) {
    r(-480, 0, 255, 288, '#26233f')
    box(-465, 27, 246, 235, '#b2a1bf')
    r(-462, 33, 240, 212, '#423952')
    floor(-456, 81, 240, 160, '#635364', '#57495c')
    box(-438, 137, 264, 38, '#526e72', '#324654')
    for (const dy of [139, 171]) r(-436, dy, 260, 1, '#9cc7ac')
    for (let x = -431; x < -174; x += 7)
      for (const dy of [142, 168]) r(x, dy, 4, 1, '#e3b887')
    for (const [y, h] of [
      [33, 98],
      [180, 65],
    ])
      box(-230, y, 15, h, '#d7c6ba')
    // Film cans, year labels and a reader on the archive bench.
    for (const x of [-452, -305]) {
      box(x, 42, 66, 68, '#97614e')
      for (let j = 0; j < 3; j++) {
        const y = 45 + j * 21
        r(x + 2, y, 62, 18, ink)
        for (let i = 0; i < 3; i++) {
          const a = x + 4 + i * 20
          for (let k = 0; k < 3; k++) {
            box(
              a,
              y + 3 + k * 5,
              18,
              5,
              ['#c7c1bc', '#83a9b5', '#d49769'][(i + j + k) % 3],
            )
            r(a + 5, y + 4 + k * 5, 7, 1, light)
          }
        }
      }
    }
    box(-381, 88, 72, 22, '#ac7057')
    box(-372, 62, 54, 30, ink)
    r(-369, 65, 48, 22, '#253f51')
    text(ready ? 'KATALOG' : 'XML', -345, 74, ready ? green : gold)
    text(ready ? '1996' : '…', -345, 83, light)
    box(-361, 94, 32, 7, '#57495c')
    if (errand.done?.stick) {
      r(-342, 96, 12, 3, green)
      r(-334, 96, 2, 2, Math.floor(t / 500) % 2 ? light : gold)
    }
    box(-452, 184, 78, 43, '#88584f')
    for (let i = 0; i < 3; i++) {
      box(-448 + i * 24, 180, 21, 34, '#bd8865')
      r(-443 + i * 24, 187, 11, 5, light)
      r(-441 + i * 24, 189, 7, 1, ink)
    }
  }
  const studioWalls = tiles.slice()
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  // Stagger impact points and travel times so drops don't move as a grid.
  const drops = Array.from({ length: 235 }, () => ({
    x: rand() * 492,
    y: 145 + rand() * 116,
    period: 720 + rand() * 640,
    offset: rand() * 1600,
  }))
  const windows = [
    [126, 72],
    [224, 72],
    [392, 72],
  ]
  function rainfall(t) {
    if (reduced.matches) t = 0
    if (scene === 1) {
      for (const { x, y, period, offset } of drops) {
        const phase = ((t + offset) % period) / period
        if (phase < 0.92) {
          const dy = (0.92 - phase) * 270
          const px = x - dy * 0.066
          r(
            px,
            y - dy,
            1,
            period < 970 ? 5 : 3,
            period < 970 ? '#d1e6ff99' : '#b8cbff5c',
          )
        } else if (y > 149) {
          const span = 1 + Math.floor((phase - 0.92) * 46)
          r(x - span, y, span * 2, 1, '#b7d7ff66')
          if (span < 3)
            for (const d of [-1, 1]) r(x + d * span, y - 2, 1, 1, '#e1f3ff99')
        }
      }
      return
    }
    // Keep streaks inside the individual panes, clear of notices and signs.
    const panes =
      scene === 0
        ? windows
        : windowXs[scene].map((x) => [x, scene === 4 ? 59 : 68])
    for (const [x, bottom] of panes) {
      for (let j = 0; j < 9; j++) {
        const d = drops[(x + j) % drops.length]
        const y =
          43 +
          Math.floor((((t + d.offset) % d.period) / d.period) * (bottom - 43))
        r(x + 4 + (j % 3) * 18 + Math.floor(d.x % 12), y, 1, 2, '#ceddff88')
      }
    }
  }
  // The player with hat and pet from the wardrobe.
  const pet = { x: 0, y: 0, scene: -1 }
  function me(world, dt, walk) {
    const outfit = world.outfit || {}
    const kind = outfit.pet
    if (petArt[kind]) {
      if (pet.scene !== scene) {
        pet.x = player.x - 14
        pet.y = player.y + 2
        pet.scene = scene
      }
      const tx = player.x - 14,
        ty = player.y + 2
      if (Math.hypot(tx - pet.x, ty - pet.y) > 3) {
        pet.x += (tx - pet.x) * Math.min(1, dt * 4)
        pet.y += (ty - pet.y) * Math.min(1, dt * 4)
      }
      const art = petArt[kind],
        color = item(kind)[4],
        px = Math.round(pet.x) - 4,
        py = Math.round(pet.y) - art.length
      r(px, py + art.length - 1, art[0].length, 2, '#34264455')
      for (const pass of [0, 1])
        art.forEach((line, j) =>
          [...line].forEach((k, i) => {
            if (k === '.') return
            if (pass) r(px + i, py + j, 1, 1, k === 'B' ? ink : color)
            else r(px + i - 1, py + j - 1, 3, 3, ink)
          }),
        )
    }
    person(player, walk, face)
    const x = player.x - 8,
      y = player.y - 21,
      hat = outfit.hat,
      color = item(hat)?.[4]
    if (hat === 'muetze') {
      r(x + 2, y, 12, 6, ink)
      r(x + 3, y + 1, 10, 4, color)
      r(x + 3, y + 4, 10, 1, light)
      r(x + 7, y - 2, 2, 2, light)
    } else if (hat === 'hoerer') {
      r(x + 3, y - 1, 10, 2, ink)
      r(x + 4, y - 1, 8, 1, color)
      r(x + 1, y + 6, 3, 5, ink)
      r(x + 12, y + 6, 3, 5, ink)
      r(x + 2, y + 7, 1, 3, color)
      r(x + 13, y + 7, 1, 3, color)
    } else if (hat === 'zylinder') {
      r(x + 4, y - 7, 8, 8, ink)
      r(x + 5, y - 6, 6, 6, '#463c6b')
      r(x + 5, y - 2, 6, 1, pink)
      r(x + 1, y, 14, 2, ink)
    } else if (hat === 'krone') {
      for (const dx of [3, 7, 11]) r(x + dx, y - 5, 2, 3, gold)
      r(x + 3, y - 3, 10, 3, gold)
      r(x + 3, y - 1, 10, 1, '#c98a35')
      r(x + 7, y - 2, 2, 1, pink)
    }
    carried()
  }
  // What a finished task brought rises above the head: XP, coins, WP, one
  // after the other. It waits until no window covers the office.
  const RISE = 2300,
    GAP = 750
  let gains = [],
    gainStart = null,
    afterGains = null
  const icon = (svg) => {
    const img = new Image()
    img.src =
      'data:image/svg+xml,' +
      encodeURIComponent(
        svg.replace(
          '<svg ',
          '<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" ',
        ),
      )
    return img
  }
  const coinIcon = icon(coin),
    gemIcon = icon(gem)
  function floating(t) {
    if (!gains.length && !afterGains) return
    if (gainStart === null) {
      if (canvas.ownerDocument.querySelector('dialog[open]')) return
      gainStart = t
    }
    if (!gains.length || t - gainStart > gains.length * GAP + 350) {
      // The level-up follows once the last reward has appeared.
      afterGains?.()
      afterGains = null
    }
    c.save()
    c.font = '800 10px Office, Arial'
    c.textAlign = 'left'
    c.lineJoin = 'round'
    c.lineWidth = 3
    c.strokeStyle = ink
    for (const [i, gain] of gains.entries()) {
      const { label, color, img } = gain
      const u = (t - gainStart - i * GAP) / RISE
      if (u >= 0 && !gain.heard) {
        gain.heard = true
        if (gain.sound) cue(gain.sound)
      }
      if (u < 0 || u > 1) continue
      const wide = c.measureText(label).width + (img ? 12 : 0)
      const x = Math.round(player.x - wide / 2)
      // Without motion they stand still, one above the other.
      const y = Math.round(player.y) - 30 - (reduced.matches ? i * 13 : u * 42)
      c.globalAlpha = Math.min(1, u * 8, (1 - u) * 4)
      c.strokeText(label, x, y)
      c.fillStyle = color
      c.fillText(label, x, y)
      if (img?.complete) c.drawImage(img, x + wide - 10, y - 9, 10, 10)
    }
    c.restore()
    if (t - gainStart > RISE + (gains.length - 1) * GAP) gains = []
  }
  let stride = 0,
    nextStride = 19,
    foot = 1
  let cameraX = 0,
    cameraY = 0,
    lastTravel,
    pinX,
    pinY
  let scene = -1,
    portal = null,
    cache
  let archiveOpen = false
  const westLimit = () => (archiveOpen ? wingWidth + 240 : wingWidth)
  const free = (x, y) =>
    (scene === 1
      ? x >= 64 && x <= 900 && y >= 85 && y <= 547
      : x >= (scene === 0 ? 31 - westLimit() : 31) &&
        x <= 449 &&
        y >= 88 &&
        y <= 239) &&
    !tiles.some(([a, b, w, h]) => x >= a && x <= a + w && y >= b && y <= b + h)
  const assistants = [
    [224, 216],
    [368, 448],
    [277, 143],
    [290, 194],
    [305, 195],
  ]
  const bedDistance = (x, y) =>
    Math.hypot(Math.max(382 - x, 0, x - 452), Math.max(156 - y, 0, y - 190))
  // The wardrobe opens from the front and from the side.
  const closetDistance = (x, y) =>
    Math.hypot(Math.max(30 - x, 0, x - 82), Math.max(176 - y, 0, y - 230))
  let nearby = null,
    helper = null
  // Tarek runs the control desk in Studio 12. Errands send you to him.
  const tarek = {
    x: 104,
    y: 190,
    name: 'Tarek',
    color: '#7fb7e8',
    hair: '#2f2a3f',
  }
  // Tarek's booking terminal in Studio 12 from chapter 13, and Mira, who waits
  // at the door of Studio 11 for the first festival pass.
  const terminal = { x: 354, y: 224 }
  const mira = {
    x: 214,
    y: 226,
    name: 'Mira',
    color: '#e3c25b',
    hair: '#3b2a26',
  }
  const ida = {
    x: -344,
    y: 154,
    name: 'Ida',
    hair: '#894358',
    color: '#73d5c0',
  }
  // Sam, the flatmate, sits at home from chapter 15 on, beside his laptop.
  const SAM_FROM = 121
  const sam = { x: 338, y: 214, name: 'Sam', color: '#6fb3a8', hair: '#5a3d2b' }
  // Chapter 18: a monitor on a stand in the tech room. It arrives with the
  // sensor errand (after the chapter's third case) and shows curves once the
  // errand or the whole chapter is done. Players stand below it at `spot`.
  const MONITOR_FROM = messwerte + 2
  const monitor = { x: 372, y: 140, spot: { x: 372, y: 180 } }
  let errand = {}
  let lampOn = true
  try {
    lampOn = localStorage.getItem('nachtschicht-lamp') !== '0'
  } catch {
    /* Default: the lamp is on. */
  }
  // Reading lamp in the lounge: a warm pool of light when it is switched on.
  function lamp() {
    if (lampOn) {
      const g = c.createRadialGradient(204, 90, 3, 204, 96, 52)
      g.addColorStop(0, 'rgba(255, 214, 140, 0.4)')
      g.addColorStop(0.55, 'rgba(255, 196, 120, 0.14)')
      g.addColorStop(1, 'rgba(255, 196, 120, 0)')
      c.fillStyle = g
      c.fillRect(152, 38, 104, 110)
    }
    for (let j = 0; j < 5; j++)
      r(
        199 - j,
        78 + j * 2,
        10 + j * 2,
        2,
        lampOn
          ? j === 4
            ? '#d58158'
            : '#ffe19a'
          : j === 4
            ? '#7d6157'
            : '#b8a78d',
      )
    r(194, 87, 20, 1, ink)
  }
  function sleepingHero(world, t) {
    const age = Date.now() - world.sleepStart
    const u = reduced.matches ? 1 : Math.min(1, Math.max(0, age / 750))
    const bob = reduced.matches ? 0 : Math.round(Math.sin(t / 680))
    if (u < 1) {
      const blend = u * u * (3 - 2 * u)
      person(
        {
          ...player,
          x: player.x + (434 - player.x) * blend,
          y: player.y + (181 - player.y) * blend - Math.sin(u * Math.PI) * 6,
        },
        0,
        true,
      )
    } else {
      const hair = player.hair || '#603958'
      // The bed is drawn mirrored against the right wall; so is the sleeper.
      c.save()
      c.translate(794, 48)
      c.scale(-1, 1)
      r(350, 114 + bob, 13, 14, ink)
      r(348, 116 + bob, 16, 10, ink)
      r(349, 117 + bob, 13, 8, hair)
      r(351, 115 + bob, 11, 12, hair)
      r(353, 118 + bob, 11, 8, '#ffcb98')
      r(355, 126 + bob, 7, 1, '#ffcb98')
      r(351, 117 + bob, 6, 1, '#ffffff55')
      r(352, 116 + bob, 3, 7, hair)
      r(356, 121 + bob, 2, 1, ink)
      r(361, 121 + bob, 2, 1, ink)
      r(358, 125 + bob, 2, 1, '#c87362')
      r(364, 115 + bob, 6, 14, player.color)
      r(361, 127 + bob, 7, 3, '#ffcb98')
      r(367, 110 + bob, 20, 23, '#69acac')
      r(367, 110 + bob, 4, 23, '#b3edd7')
      r(375, 111 + bob, 3, 22, '#87cfc2')
      c.restore()
      for (let j = 0; j < 3; j++) {
        const f = reduced.matches ? j / 3 : (t / 2700 + j / 3) % 1
        text('z', 432 - f * 10, 158 - 23 * f, light, 6 + f * 4)
      }
    }
    r(0, 0, 480, 288, 'rgba(24,18,64,' + u * 0.32 + ')')
  }
  let last = 0,
    face = false,
    paused = false,
    near = null,
    goal = null
  function draw(t) {
    const dt = Math.min(0.05, (t - last) / 1000)
    last = t
    const { target, done, films, side, world, mainSite } = progress()
    archiveOpen = done >= 112
    errand = progress().errand || {}
    if (scene !== world.scene || world.travelId !== lastTravel) {
      lastTravel = world.travelId
      cameraX = cameraY = 0
      face = false
      const prev = scene
      scene = world.scene
      locationSound(scene)
      if (prev !== -1) cue('door')
      stride = 0
      portal = null
      near = null
      goal = null
      keys.clear()
      const destination =
        sites[
          world.arrival === 'market'
            ? 4
            : world.arrival === 'door' && prev >= 0
              ? prev
              : 1
        ]
      player.x = scene === 1 ? destination[0] : 212
      player.y =
        scene === 1 ? destination[1] + (destination[3] === 1 ? 0 : 19) : 174
      if (scene === 2 && world.sleepUntil) {
        player.x = 412
        player.y = 204
      }
      tiles.length = greenery.length = 0
      if (!scene) greenery.push(...studioPlants)
      locate(names[scene])
      if (!scene) tiles.push(...studioWalls)
      else if (scene === 1) cache = town(wall)
      else {
        const art = {
          r,
          box,
          plant,
          desk,
          vdesk,
          flip,
          chair,
          seat,
          label,
          text,
          pane,
          wall,
          floor,
          person,
        }
        if (scene === 4) market(art, world.ranks[1])
        else district(art, scene, world.jobs)
        cache = canvas.ownerDocument.createElement('canvas')
        cache.width = 1440
        cache.height = 864
        cache.getContext('2d').drawImage(canvas, 0, 0)
      }
    }
    const outfit = world.outfit || {}
    player.color = [
      outfit.coat && outfit.coat !== 'rosa'
        ? item(outfit.coat)[4]
        : films >= 3
          ? '#63e4d7'
          : pink,
      '#f59f79',
      '#acaaff',
      '#88deaf',
    ][world.hero]
    player.hair = [null, '#783958', '#38304f', '#aa653e'][world.hero]
    let dx =
      Number(keys.has('d') || keys.has('arrowright')) -
      Number(keys.has('a') || keys.has('arrowleft'))
    let dy =
      Number(keys.has('s') || keys.has('arrowdown')) -
      Number(keys.has('w') || keys.has('arrowup'))
    if (paused) dx = dy = 0
    if (dx || dy || paused) goal = null
    // A click walks there instead of teleporting. Doors open on arrival.
    if (goal) {
      while (
        goal.path.length &&
        Math.hypot(goal.path[0][0] - player.x, goal.path[0][1] - player.y) <
          0.45
      ) {
        const [sx, sy] = goal.path.shift()
        if (free(sx, sy)) {
          player.x = sx
          player.y = sy
        }
      }
      if (!goal.path.length) {
        const done = goal.act
        goal = null
        done?.()
      } else {
        const gx = goal.path[0][0] - player.x,
          gy = goal.path[0][1] - player.y,
          dist = Math.hypot(gx, gy)
        dx = gx / dist
        dy = gy / dist
      }
    }
    const sprint = keys.has('shift')
    const speed = Math.min(
      goal?.path.length
        ? Math.hypot(goal.path[0][0] - player.x, goal.path[0][1] - player.y)
        : Infinity,
      (dt * (scene === 1 ? 103 : 72) * walkSpeed(world, sprint)) /
        Math.max(1, Math.hypot(dx, dy)),
    )
    const ox = player.x,
      oy = player.y
    if (free(player.x + dx * speed, player.y)) player.x += dx * speed
    if (free(player.x, player.y + dy * speed)) player.y += dy * speed
    if (canvas.getAttribute('aria-busy') !== String(!!goal))
      canvas.setAttribute('aria-busy', String(!!goal))
    const distanceMoved = Math.hypot(player.x - ox, player.y - oy)
    if (goal) {
      goal.stuck = distanceMoved < 0.05 ? goal.stuck + dt : 0
      if (goal.stuck > 0.4) {
        goal = null
      }
    }
    if (distanceMoved) {
      if (!stride || stride >= nextStride) {
        stride = Math.max(0, stride - nextStride)
        foot *= -1
        nextStride = 19 + foot * 1.15 + (Math.random() - 0.5) * 3.2
        stepSound(foot)
      }
      stride += distanceMoved
      if (!paused) spend(world, walkCost(world, dt, sprint))
    } else stride = 0
    if (dy) face = dy < 0
    const [px, py] =
      scene === 1 ? [Math.round(player.x), Math.round(player.y)] : sites[scene]
    if (px !== pinX || py !== pinY) {
      pinX = px
      pinY = py
      document.body.style.setProperty('--pin-x', (px / W) * 100 + '%')
      document.body.style.setProperty('--pin-y', (py / H) * 100 + '%')
    }
    if (scene === 1) {
      cameraX = Math.max(0, Math.min(W - 480, px - 240))
      cameraY = Math.max(0, Math.min(H - 288, py - 144))
      c.drawImage(cache, cameraX, cameraY, 480, 288, 0, 0, 480, 288)
      c.save()
      c.translate(-cameraX, -cameraY)
      if (world.stories[1] >= 3)
        for (let i = 0; i <= 24; i++) {
          const dy = Math.round(6 * Math.sin((i * Math.PI) / 24))
          r(178 + i * 8, 415 + dy, 8, 1, ink)
          r(180 + i * 8, 416 + dy, 4, 4, [gold, pink, green][i % 3])
        }
      if (world.stories[2] >= 3)
        for (let j = 0; j < 2; j++)
          for (let i = 0; i < 8; i++)
            r(528 - i * 4 + j * 36, 224 + i * 2, 3, 2, green)
      if (world.stories[3] >= 3) label(385, 266, 90, '★ PREMIERE ★')
      if (world.stories[0] >= 3) label(190, 219, 64, 'EINLASS →')
    } else {
      if (scene === 0) {
        cameraX = Math.max(
          -westLimit(),
          player.x < -120
            ? -wingWidth + Math.round((player.x + 120) * 1.3)
            : Math.max(
                -wingWidth,
                Math.min(0, Math.round((player.x - 60) * 1.5)),
              ),
        )
        c.save()
        c.translate(-cameraX, 0)
        const area =
          player.x < -220
            ? 'Studio 11 · Archiv'
            : player.x < 15
              ? 'Studio 11 · Fundbüro'
              : player.x > 325
                ? 'Studio 11 · Technik'
                : 'Studio 11'
        if (canvas.getAttribute('aria-label') !== area) locate(area)
        c.drawImage(bg, -wingWidth, 0, 480 + wingWidth, 288)
        if (archiveOpen && cameraX < 0) archive(t, done >= 121)
        // Signs of the west wing stay hidden until the camera gets there.
        for (const a of signs)
          if (a.from <= done && (a.x > 0 || cameraX < 0)) sign(a)
        if (cameraX < 0) {
          const stars = Array.from({ length: 10 }, (_, i) =>
            side['star' + i] ? '★' : '·',
          )
          text(stars.join(' '), -100, 81, gold, 8)
        }
      } else c.drawImage(cache, 0, 0, 480, 288)
      rainfall(t)
    }
    if (scene === 2 && world.sleepUntil) {
      sleepingHero(world, t)
      requestAnimationFrame(draw)
      return
    }
    portal = null
    nearby = null
    const request = progress().request
    helper = null
    if (target >= 0) {
      const [x, y] = assistants[scene]
      if (request) {
        helper = {
          ...actors[request.who],
          x,
          y,
          name: request.bug ? 'Fehler prüfen' : 'Nebenmissionen',
        }
        if (scene === 0) {
          const a = actors[request.who]
          // An errand waiting at this colleague keeps the click; the request
          // then waits at the post box.
          if (target !== request.who && errand.place !== a.name)
            helper = { ...helper, x: a.x, y: a.y }
        }
        if (scene) {
          person(helper)
          tag(x, y + 3, actors[request.who].name)
        } else if (helper.x === x) {
          box(x - 11, y - 20, 22, 18, light)
          r(x - 2, y - 2, 4, 6, ink)
          text('POST', x, y - 9, ink)
        }
        marker(helper, t, '★')
        if (Math.hypot(player.x - helper.x, player.y - helper.y) < 26)
          nearby = { name: helper.name, index: 30 }
      }
      if (scene === 4 && errand.done?.tafel) {
        // Hanne's new price board stands on the floor beside the fruit stand.
        r(145, 130, 2, 6, ink)
        r(157, 130, 2, 6, ink)
        box(142, 115, 19, 16, '#2f4a3a')
        for (let j = 0; j < 3; j++) {
          r(145, 119 + j * 3, 8, 1, light)
          r(155, 119 + j * 3, 3, 1, gold)
        }
      }
      if (scene === 2 && done >= SAM_FROM) {
        // A folding table with Sam's laptop; the screen shows the app.
        r(352, 200, 2, 12, ink)
        r(372, 200, 2, 12, ink)
        box(348, 194, 30, 8, '#b98a4e')
        box(354, 186, 16, 9, '#2b2740', '#211d33')
        r(356, 188, 12, 5, errand.done?.sam ? '#6fb3a8' : '#fffaf0')
        person(sam)
        tag(sam.x, sam.y + 3, 'Sam')
        if (errand.place === 'Sam') marker(sam, t, '✉')
        if (!nearby && Math.hypot(player.x - sam.x, player.y - sam.y) < 24)
          nearby = { name: 'Sam', index: 'sam' }
      }
      if (scene === 3) {
        if (errand.done?.schrank) {
          // The mirror cabinet from chapter 17: Studio 12's own copy.
          box(44, 184, 25, 41, '#46415d')
          for (let j = 0; j < 5; j++) {
            box(46, 186 + j * 7, 21, 6, '#595474')
            r(48, 188 + j * 7, 9, 1, ink)
            r(
              61,
              188 + j * 7,
              3,
              1,
              (Math.floor(t / 400) + j) % 3 ? green : pink,
            )
          }
          tag(56, 228, 'Spiegel')
        }
        person(tarek)
        tag(tarek.x, tarek.y + 3, 'Tarek')
        if (errand.done?.funkstille) {
          // The printed guest list on the wall and the last apples.
          box(112, 46, 13, 16, light)
          r(117, 44, 3, 3, pink)
          for (let j = 0; j < 4; j++)
            r(114, 50 + j * 3, 9 - (j % 2) * 3, 1, '#7a6f93')
          box(121, 198, 16, 7, '#9c5950')
          for (const [dx, c] of [
            [3, '#ec555f'],
            [8, '#9dcf5a'],
          ]) {
            r(121 + dx, 194, 5, 5, ink)
            r(122 + dx, 195, 3, 3, c)
          }
        }
        if (done >= 89) {
          // Tarek's whiteboard: dependency arrows in chapter 11, the ER model
          // in chapter 12, drawn in colour once the markers are back.
          r(336, 42, 46, 31, ink)
          r(337, 43, 44, 29, '#d9d4e4')
          r(339, 45, 40, 25, '#fbfbff')
          r(344, 72, 30, 2, '#9b93ad')
          const pen = errand.done?.kreide ? ink : '#b9b3c6',
            green = errand.done?.kreide ? '#438462' : '#c9d9cf'
          if (done < 96) {
            for (let j = 0; j < 3; j++) {
              r(342, 49 + j * 7, 9, 1, pen)
              r(354, 49 + j * 7, 6, 1, pen)
              r(359, 48 + j * 7, 1, 3, pen)
              r(363, 49 + j * 7, 11, 1, pen)
            }
          } else {
            // Rectangle, diamond, rectangle and an oval for the key.
            for (const x of [341, 366]) {
              r(x, 54, 11, 7, pen)
              r(x + 1, 55, 9, 5, '#fbfbff')
            }
            r(352, 57, 2, 1, pen)
            r(364, 57, 2, 1, pen)
            // Diamond around (359, 57) with its corners on the two lines.
            for (let j = 0; j < 5; j++) {
              r(354 + j, 57 - j, 1, 1, green)
              r(359 + j, 53 + j, 1, 1, green)
              r(364 - j, 57 + j, 1, 1, green)
              r(359 - j, 61 - j, 1, 1, green)
            }
            r(343, 47, 7, 4, pen)
            r(344, 48, 5, 2, '#fbfbff')
            r(345, 50, 3, 1, pen)
            r(346, 51, 1, 3, pen)
            if (done >= 98) {
              r(353, 59, 2, 2, '#c84b5a')
              r(364, 59, 2, 2, '#c84b5a')
            }
            if (done >= 101) {
              r(371, 61, 1, 3, pen)
              r(369, 64, 5, 1, green)
              r(368, 66, 3, 2, pen)
              r(373, 66, 3, 2, pen)
            }
          }
          if (errand.done?.kreide) {
            r(347, 71, 6, 2, '#438462')
            r(355, 71, 6, 2, '#4a4458')
          }
        }
        if (done >= 106) {
          // The terminal shows the new tables once every part has one.
          const { x, y } = terminal,
            on = done >= 110
          r(x - 7, y - 1, 15, 3, ink)
          r(x - 1, y - 13, 3, 12, '#4a4458')
          box(x - 11, y - 29, 23, 17, '#2b2740', '#211d33')
          r(x - 9, y - 27, 19, 12, on ? '#2f4a5a' : '#3b405d')
          if (on)
            for (let j = 0; j < 3; j++) {
              r(x - 7, y - 25 + j * 3, 7, 1, '#6fe4d2')
              r(x + 2, y - 25 + j * 3, 6, 1, j ? light : gold)
            }
          else r(x - 7, y - 25, 3, 1, '#8d88b0')
          if (errand.done?.presse) {
            // A low wooden stand beside the terminal holds the signed list.
            r(x - 33, y - 2, 3, 6, ink)
            r(x - 15, y - 2, 3, 6, ink)
            box(x - 35, y - 14, 25, 16, '#ebc797')
            r(x - 34, y + 1, 23, 2, '#996049')
            box(x - 32, y - 12, 19, 12, '#5282bd')
            r(x - 29, y - 11, 14, 9, light)
            for (let j = 0; j < 3; j++)
              r(x - 28, y - 10 + j * 2, 10 - j, 1, '#716790')
            r(x - 22, y - 4, 5, 1, '#415da1')
            r(x - 21, y - 5, 2, 1, '#415da1')
          }
          if (errand.done?.pass) {
            // A photo of the first pass beside the model on the wall.
            r(370, 56, 9, 12, ink)
            r(371, 57, 7, 10, '#e3c25b')
            r(372, 58, 5, 3, '#fffaf0')
            r(374, 63, 1, 3, ink)
            r(374, 55, 1, 2, pink)
          }
          if (errand.place === 'Terminal') marker({ x, y: y - 9 }, t, '✉')
          if (!nearby && Math.hypot(player.x - x, player.y - y) < 24)
            nearby = { name: 'Terminal', index: 'terminal' }
        }
        if (errand.place === 'Tarek') marker(tarek, t, '✉')
        if (!nearby && Math.hypot(player.x - tarek.x, player.y - tarek.y) < 26)
          nearby = { name: 'Tarek', index: 'tarek' }
      }
      if (!nearby) {
        const j = greenery.findIndex(
          (a) => Math.hypot(a.x - player.x, a.y - player.y) < 18,
        )
        if (j >= 0)
          nearby = { name: 'Pflanze', index: greenery[j].index ?? 40 + j }
      }
    }
    if (target >= 0 && scene === 1) {
      const close =
        Math.hypot(player.x - truck.at[0], player.y - truck.at[1]) < 24
      if (close) nearby = { name: 'Foodtruck', index: 'truck' }
      label(truck.x - 33, truck.y - 55, 66, (close ? 'E · ' : '') + 'Foodtruck')
    }
    const { open } = progress()
    if (target >= 0)
      for (const d of doors[scene]) {
        const [x, y, title] = d
        const active =
          !nearby &&
          (d[3] === 7
            ? bedDistance(player.x, player.y) < 18
            : d[3] === 8
              ? closetDistance(player.x, player.y) < 22
              : Math.hypot(player.x - x, player.y - y) < (d[3] === 1 ? 22 : 32))
        if (active) portal = d
        // A blue star only where something is left to do.
        const sign =
          scene === 1
            ? siteOf(d[3]) === mainSite
              ? '!'
              : errand.scene === d[3]
                ? '✉'
                : open.scene[d[3]] && '★'
            : d[3] === 4
              ? siteOf(scene) === mainSite
                ? '!'
                : open.desk[scene] && '★'
              : d[3] === 9
                ? errand.place === 'Obststand'
                  ? '✉'
                  : open.stand && '★'
                : d[3] === 12 && open.training && '★'
        if (sign && scene === 1)
          marker({ x, y: y - (d[3] === 4 ? 49 : 56) }, t, sign)
        else if (sign)
          marker(
            {
              // At home above the chair, clear of the plant.
              x: d[3] === 4 ? x + [0, 0, -6, 26, 47][scene] : x,
              y: y + [0, 0, 10, -8, -15][scene],
            },
            t,
            sign,
          )
        // Only ways out and the houses outside carry a plate. Objects show
        // their name in the E hint, as in Studio 11.
        if (scene !== 1 && d[3] !== 1) continue
        const w = title.length * 4 + 22
        label(
          x - w / 2,
          y - (scene === 1 ? (d[3] === 4 ? 66 : 73) : 0),
          w,
          (active ? 'E · ' : '') + title,
        )
      }
    if (scene) {
      const object = scene > 1 && portal && portal[3] !== 1 ? portal[2] : ''
      // The truck carries its own plate.
      const name = (scene !== 1 && nearby?.name) || object
      if (name && !paused && !gains.length)
        hint(
          scene === 1
            ? player.x
            : Math.max(58, Math.min(422, Math.round(player.x))),
          Math.round(player.y) - 36,
          name,
        )
      me(world, dt, stride ? foot : 0)
      floating(t)
      if (scene === 1) {
        c.restore()
        rainfall(t)
      }
      requestAnimationFrame(draw)
      return
    }
    lamp()
    if (films >= 1) {
      box(66, 178, 26, 21, '#624674')
      r(71, 181, 8, 7, gold)
      text(side.film4 === 2 ? 'MORGEN' : 'KINO', 79, 195, light, 6)
    }

    if (films >= 5)
      for (let i = 0; i < 20; i++)
        r(
          190 + i * 6,
          44 + Math.round(Math.sin(i * 0.15) * 4),
          3,
          3,
          Math.floor(t / 700 + i) % 2 ? gold : light,
        )
    if (films >= 7) {
      r(199, 226, 9, 7, '#f58968')
      r(201, 215, 5, 11, green)
      r(197, 218, 12, 4, green)
    }
    if (films >= 9) {
      r(124, 92, 8, 6, gold)
      r(127, 98, 2, 4, gold)
      r(124, 102, 8, 2, ink)
    }
    if (done >= 86) {
      // Confetti on premiere night; Act III starts with a tidy office.
      if (done === 86)
        for (let i = 0; i < 65; i++)
          r(
            35 + ((i * 641) % 410),
            50 + ((i * 79 + t / 40) % 177),
            2,
            3,
            [gold, pink, green][i % 3],
          )
    }
    for (let i = 0; i < Math.max(0, 4 - done); i++)
      person({
        x: 270 + i * 14,
        y: 215 + (i % 2) * 8,
        hair: ['#895642', '#564656', '#a35d57', '#52314d'][i],
        color: ['#bb9fed', gold, green, pink][i],
      })
    if (done >= MONITOR_FROM) {
      const { x, y } = monitor
      r(x - 9, y + 31, 19, 2, '#34264469')
      r(x - 1, y + 19, 3, 12, ink)
      r(x - 8, y + 29, 17, 3, ink)
      box(x - 16, y, 33, 21, '#4a4458')
      r(x - 14, y + 2, 29, 15, '#1f2a3a')
      if (errand.done?.sensor || done >= MONITOR_FROM + 5) {
        // Two curves (cold room and storage) and the red 8-degree line.
        r(x - 14, y + 7, 29, 1, '#ec555f')
        for (let i = 0; i < 29; i++) {
          const k = reduced.matches ? i : i + t / 260
          r(
            x - 14 + i,
            y + 9 + Math.round(Math.sin(k / 3) * 3),
            1,
            1,
            '#6fe4d2',
          )
          r(x - 14 + i, y + 13 + Math.round(Math.sin(k / 5) * 2), 1, 1, gold)
        }
      } else
        r(x - 2, y + 9, 5, 1, Math.floor(t / 500) % 2 ? '#6f6a8a' : '#1f2a3a')
      if (
        !nearby &&
        Math.hypot(player.x - monitor.spot.x, player.y - monitor.spot.y) < 20
      )
        nearby = { name: 'Monitor', index: 'monitor' }
    }
    const shift = [-1, 0, 2, 1][world.hero]
    for (const [i, a] of actors.entries()) {
      if (i !== shift) person(a)
      else {
        box(a.x - 6, a.y - 15, 13, 16, '#605985')
        r(a.x - 4, a.y - 13, 9, 7, '#3b405d')
        text('✉', a.x, a.y - 7, gold, 7)
        r(a.x - 2, a.y - 4, 5, 1, green)
      }
    }
    if (archiveOpen) {
      person(ida)
      tag(ida.x, ida.y + 3, 'Ida')
      if (errand.place === 'Ida') marker(ida, t, '✉')
      if (Math.hypot(player.x - ida.x, player.y - ida.y) < 25)
        nearby = { name: 'Ida', index: 'ida' }
    }
    if (errand.place === 'Mira') person(mira)
    me(world, dt, stride ? foot : 0)
    for (const a of spots.slice(0, 4)) tag(a.x, a.y + 3, a.name)
    if (errand.place === 'Mira') {
      tag(mira.x, mira.y + 3, 'Mira')
      if (!nearby && Math.hypot(player.x - mira.x, player.y - mira.y) < 24)
        nearby = { name: 'Mira', index: 'mira' }
    }
    if (target >= 0) {
      if (mainSite === 0 || open.desk[0])
        marker(spots[target], t, mainSite === 0 ? '!' : '★')
    } else
      for (const [x, y] of places) {
        const a = Math.round(Math.sin(t / 300 + x))
        r(x - 2, y + a, 5, 1, gold)
        r(x, y - 2 + a, 1, 5, light)
      }
    // Errand stop in this room, unless the main case already marks it.
    if (target >= 0 && errand.scene === 0) {
      const who = actors.findIndex((a) => a.name === errand.place)
      if (errand.place === 'Drucker') marker({ x: 441, y: 104 }, t, '✉')
      else if (errand.place === 'Fundbüro') marker({ x: -99, y: 112 }, t, '✉')
      else if (errand.place === 'Mira') marker(mira, t, '✉')
      else if (errand.place === 'Monitor')
        marker({ x: monitor.x, y: monitor.y + 19 }, t, '✉')
      else if (who >= 0 && target !== who) marker(actors[who], t, '✉')
    }
    if (side.star5) label(288, 80, 31, 'SIR BLATT')
    if (side.star9) text('★', 175, 202, gold, 9)
    if (done >= 86) {
      box(74, 51, 14, 9, light)
      text('417', 81, 58, ink, 5)
    }
    for (let j = 0; j < 3; j++)
      r(
        423 + j * 3,
        202 - Math.round((t / 220 + j * 3) % 10),
        1,
        2,
        '#ffffffaa',
      )
    // The link to Studio 12 is down while the Funkstille errand runs.
    for (const x of [357, 384])
      r(
        x,
        74 + 7 * (Math.floor(t / 520) % 5),
        3,
        1,
        errand.down ? (Math.floor(t / 400) % 2 ? '#ff6b6b' : '#7a2f3f') : green,
      )
    const pouring = t - (errand.wateredAt ?? -1e9)
    if (pouring >= 0 && pouring < 1600)
      for (let i = 0; i < 4; i++)
        r(
          42 + ((i * 3) % 7),
          91 - ((Math.floor(pouring / 70) + i * 3) % 10),
          i % 2 ? 1 : 2,
          i % 2 ? 1 : 2,
          '#f2fcff',
        )
    const printing = t - (errand.printedAt ?? -1e9)
    if (printing >= 0 && printing < 1800) {
      const out = Math.round(Math.min(1, printing / 900) * 7)
      r(434, 93 + out, 14, 7, ink)
      r(435, 93 + out, 12, 6, '#fffaf0')
      r(437, 95 + out, 8, 1, '#7a6f93')
      r(446, 91, 5, 3, Math.floor(printing / 150) % 2 ? gold : green)
    }
    const distance = (a) => {
      if (a.hit && a.index !== 8) {
        const [x, y, width, height] = a.hit
        return Math.hypot(
          Math.max(0, x - player.x, player.x - x - width),
          Math.max(0, y - player.y, player.y - y - height),
        )
      }
      const [x, y] = a.at || [a.x, a.y]
      return Math.hypot(x - player.x, y - player.y)
    }
    const search =
      target < 0
        ? [
            ...actors,
            ...places
              .slice(3)
              .map(([x, y, name], i) => ({ x, y, name, index: i + 10 })),
          ]
        : spots
    const range = (a) => (a.hit && a.index !== 8 ? 20 : target < 0 ? 45 : 27)
    near = [...search, ...furniture]
      .filter((a) => distance(a) <= range(a))
      .sort((a, b) => distance(a) - distance(b))[0]
    if (nearby) near = nearby
    if (near && !paused && !portal && !gains.length)
      hint(
        Math.max(cameraX + 40, Math.min(cameraX + 440, Math.round(player.x))),
        Math.round(player.y) - 36,
        near.name,
      )
    floating(t)
    c.restore()
    requestAnimationFrame(draw)
  }
  requestAnimationFrame(draw)
  // Breadth-first search on a coarse grid, so a click walks around walls.
  const CELL = 6,
    steps8 = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]
  function route(gx, gy, reach) {
    const origin = scene === 0 ? -westLimit() : 0
    const cols = Math.ceil(((scene === 1 ? W : 480) - origin) / CELL) + 1,
      rows = Math.ceil((scene === 1 ? H : 288) / CELL) + 1,
      ok = (x, y) => free(origin + x * CELL, y * CELL),
      prev = new Int32Array(cols * rows).fill(-2),
      sx = Math.round((player.x - origin) / CELL),
      sy = Math.round(player.y / CELL),
      start = sy * cols + sx,
      queue = [start]
    prev[start] = -1
    let end = -1,
      best = start,
      bestDist = Infinity
    for (let q = 0; q < queue.length; q++) {
      const c = queue[q],
        x = c % cols,
        y = (c - x) / cols,
        dist = Math.hypot(origin + x * CELL - gx, y * CELL - gy)
      if (dist <= Math.max(reach, CELL)) {
        end = c
        break
      }
      if (dist < bestDist) {
        best = c
        bestDist = dist
      }
      for (const [ax, ay] of steps8) {
        const nx = x + ax,
          ny = y + ay,
          n = ny * cols + nx
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue
        if (prev[n] !== -2 || !ok(nx, ny)) continue
        if (ax && ay && (!ok(x + ax, y) || !ok(x, y + ay))) continue
        prev[n] = c
        queue.push(n)
      }
    }
    // Things on a wall: walk to the closest spot in front of them.
    if (end < 0 && reach > CELL && bestDist <= reach + 3) end = best
    if (end < 0) return null
    const path = []
    for (let c = end; c !== start; c = prev[c])
      path.unshift([origin + (c % cols) * CELL, Math.floor(c / cols) * CELL])
    if (reach <= CELL && free(gx, gy)) path.push([gx, gy])
    return path
  }
  canvas.onclick = (e) => {
    if (paused) return
    const b = canvas.getBoundingClientRect(),
      x = cameraX + ((e.clientX - b.left) * 480) / b.width,
      y = cameraY + ((e.clientY - b.top) * 288) / b.height
    const walk = (gx, gy, reach, act) => {
      const path = route(gx, gy, reach)
      goal = path ? { path, act, stuck: 0 } : null
    }
    if (scene === 0) {
      if (archiveOpen) {
        if (Math.abs(x - ida.x) <= 14 && y >= ida.y - 44 && y <= ida.y + 12)
          return walk(ida.x, ida.y, 21, () => interact('ida'))
      }
      const way = signs.find(
        (a) =>
          a.from <= progress().done &&
          x >= a.x - 2 &&
          x <= a.x + a.w + 2 &&
          y >= a.y - 4 &&
          y <= a.y + 11,
      )
      if (way) return walk(...way.to, 5)
      const object = furniture.find(
        ({ hit: [a, b, w, h] }) => x >= a && x <= a + w && y >= b && y <= b + h,
      )
      if (object) return walk(object.x, object.y, 14, () => use(object.index))
      if (
        progress().done >= MONITOR_FROM &&
        Math.abs(monitor.x - x) <= 17 &&
        y >= monitor.y - 2 &&
        y <= monitor.y + 33
      )
        return walk(monitor.spot.x, monitor.spot.y, 8, () =>
          interact('monitor'),
        )
    }
    if (progress().target < 0) {
      const j = places.findIndex(
        ([a, b]) => Math.abs(a - x) < 17 && Math.abs(b - y) < 14,
      )
      if (j >= 0)
        return walk(places[j][0], places[j][1], 45, () => interact(j + 7))
    }
    if (progress().target >= 0) {
      if (
        helper &&
        Math.abs(helper.x - x) <= 12 &&
        y >= helper.y - 42 &&
        y <= helper.y + 4
      )
        return walk(helper.x, helper.y, 21, () => interact(30))
      if (
        scene === 3 &&
        Math.abs(tarek.x - x) <= 12 &&
        y >= tarek.y - 42 &&
        y <= tarek.y + 4
      )
        return walk(tarek.x, tarek.y, 21, () => interact('tarek'))
      if (
        scene === 3 &&
        progress().done >= 106 &&
        Math.abs(terminal.x - x) <= 12 &&
        y >= terminal.y - 30 &&
        y <= terminal.y + 4
      )
        return walk(terminal.x, terminal.y, 22, () => interact('terminal'))
      if (
        scene === 2 &&
        progress().done >= SAM_FROM &&
        Math.abs(sam.x - x) <= 12 &&
        y >= sam.y - 42 &&
        y <= sam.y + 4
      )
        return walk(sam.x, sam.y, 21, () => interact('sam'))
      if (
        scene === 0 &&
        errand.place === 'Mira' &&
        Math.abs(mira.x - x) <= 12 &&
        y >= mira.y - 42 &&
        y <= mira.y + 4
      )
        return walk(mira.x, mira.y, 21, () => interact('mira'))
      const j = greenery.findIndex(
        (p) => Math.abs(p.x - x) <= 10 && y >= p.y - 28 && y <= p.y + 2,
      )
      if (j >= 0)
        return walk(greenery[j].x, greenery[j].y, 15, () =>
          interact(greenery[j].index ?? 40 + j),
        )
      if (
        scene === 1 &&
        Math.abs(truck.x - x) <= 34 &&
        y >= truck.y - 56 &&
        y <= truck.y + 8
      )
        return walk(...truck.at, 10, () => interact('truck'))
      const door = doors[scene]?.find(([a, b, title, k]) => {
        if (scene === 1)
          return (
            Math.abs(a - x) <= (k === 4 ? 76 : 69) &&
            y >= b - (k === 4 ? 94 : 104) &&
            y <= b + 6
          )
        if (scene === 4 && k !== 1)
          return Math.abs(a - x) <= 54 && y >= b - 84 && y <= b + 6
        if (k === 7)
          return (
            bedDistance(x, y) === 0 ||
            (x >= 382 && x <= 452 && y >= 148 && y <= 156)
          )
        if (k === 8) return closetDistance(x, y) <= 8
        if (k === 1) return Math.abs(x - a) < 34 && y >= 234 && y <= 255
        return Math.abs(a - x) < 37 && y >= b - 52 && y <= b + 4
      })
      if (door) {
        if (door[3] === 7) {
          // Step up to the long side of the bed or its foot end.
          const foot = x < 398
          return walk(
            foot ? 370 : Math.max(392, Math.min(444, Math.round(x))),
            foot ? 172 : 200,
            7,
            () => interact(27),
          )
        }
        if (door[3] === 8) {
          if (closetDistance(player.x, player.y) < 22) return interact(28)
          // The nearer side: in front of it or to its right.
          const side = player.y < 226
          return walk(side ? 94 : 56, side ? 204 : 236, 12, () => interact(28))
        }
        return walk(door[0], door[1], door[3] === 1 ? 14 : 25, () =>
          interact(20 + door[3]),
        )
      }
    }
    const a =
      !scene &&
      spots.find(
        (a) =>
          (Math.abs(a.x - x) < 18 && y > a.y - 43 && y < a.y + 12) ||
          // The whole arcade cabinet, not just the spot in front of it.
          (a.name === 'Spielautomat' &&
            x >= 26 &&
            x <= 56 &&
            y >= 184 &&
            y <= 234),
      )
    if (a) walk(...(a.at || [a.x, a.y]), 24, () => interact(spots.indexOf(a)))
  }
  // The lounge lamp is switched here; everything else goes to the game.
  function use(i) {
    if (i !== 'lamp') return interact(i)
    lampOn = !lampOn
    cue('tap')
    try {
      localStorage.setItem('nachtschicht-lamp', lampOn ? '1' : '0')
    } catch {
      /* The lamp still works for this visit. */
    }
  }
  window.addEventListener('keydown', (e) => {
    if (
      paused ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.target.closest('button,input,textarea')
    )
      return
    const key = e.key.toLowerCase()
    if (key === 'e' && !e.repeat) {
      goal = null
      if (nearby) return interact(nearby.index)
      if (portal) return interact(20 + portal[3])
      if (!scene && near) return use(near.index ?? spots.indexOf(near))
      return
    }
    if (key.startsWith('arrow')) e.preventDefault()
    keys.add(key)
  })
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()))
  window.addEventListener('blur', () => keys.clear())
  const pause = (b) => {
    goal = null
    paused = b
    keys.clear()
  }
  pause.reward = ({ xp, coins, wp }) => {
    gains = [
      xp && { label: '+' + xp + ' XP', color: green },
      coins && {
        label: '+' + coins,
        color: gold,
        img: coinIcon,
        sound: 'coins',
      },
      wp && { label: '+' + wp, color: '#8fd0ff', img: gemIcon, sound: 'wp' },
    ].filter(Boolean)
    gainStart = null
  }
  // Runs fn after the rising rewards, as soon as no window is open.
  pause.after = (fn) => {
    afterGains = fn
    if (!gains.length) gainStart = null
  }
  return pause
}
const sprite = [
  '     ######     ',
  '   ##AAAAAA##   ',
  '  #ABBBAAAAAA#  ',
  '  #ABAAAAAAAAC# ',
  ' #AAAAAAAAAACC# ',
  ' #CCCCCCCCCCCC# ',
  ' #HHHHHHHHHHHH# ',
  ' #HHHSSSSSSHHS# ',
  '  #HS#SSSS#SH#  ',
  '  #HS#SSSS#SH#  ',
  '  #SPSSSSSSPS#  ',
  '   ##SSSSSS##   ',
  '    #CCCCCC#    ',
  '   #AALWWLAA#   ',
  '   #CALWWLAC#   ',
  '   #S#LLLL#S#   ',
  '   ###DDDD###   ',
  '     #DDDD#     ',
  '     #D##D#     ',
  '    #WW##WW#    ',
  '    ####### #   ',
]

// Portrait of a colleague for the dialogue box.
export function face(name) {
  const i = ['Elias', 'Juna', 'Nika', 'Milo'].indexOf(name)
  return i >= 0 ? portrait(i) : portrait(4, '#497687', '#e4bd70')
}
export function portrait(index, hairColor, coatColor) {
  const hair = hairColor ?? ['#613c59', '#783958', '#38304f', '#aa653e'][index]
  const coat = coatColor ?? ['#f88794', '#f59f79', '#acaaff', '#88deaf'][index]
  const palette = {
    '#': '#302745',
    A: index ? hair : coat,
    C: index ? hair : '#b65b78',
    H: hair,
    S: '#ffcb98',
    P: '#dd856b',
    W: '#fff1c7',
    L: coat,
    B: '#ffddb2',
  }
  let svg =
    '<svg aria-hidden="true" viewBox="0 0 17 16" shape-rendering="crispEdges">'
  sprite.slice(0, 16).forEach((row, y) =>
    [...row].forEach((v, x) => {
      if (palette[v])
        svg +=
          '<rect x="' +
          x +
          '" y="' +
          y +
          '" width="1" height="1" fill="' +
          palette[v] +
          '"/>'
    }),
  )
  if (index === 0) svg += '<path d="M6 5h11v1H6zM7 2h2v2H7z" fill="#fff1c7"/>'
  if (index === 2)
    svg +=
      '<path d="M4 8h8v1H4z" fill="#302745"/><path d="M5 8h2v1H5z" fill="#88deaf"/>'
  return svg + '</svg>'
}
