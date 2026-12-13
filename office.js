import { market } from './market.js'
import { westWing, wingWidth } from './fundbuero.js'
import { town, sites, W, H } from './town.js'
// Original 480 × 288 pixel stage. Map coordinates use the character's feet.
import { doors, district, names, siteOf, windowXs } from './district.js'
import { places } from './hunt.js'
import { cue, locationSound, stepSound } from './sound.js'
import { walkSpeed, walkCost, spend } from './energy.js'
import { item, petArt } from './wardrobe.js'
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
    { x: 263, y: 149, name: 'Juna', color: '#f59f79', hair: '#783958' },
    { x: 92, y: 119, name: 'Milo', color: green, hair: '#aa653e' },
    { x: 399, y: 107, name: 'Nika', color: '#acaaff', hair: '#38304f' },
    { x: 361, y: 221, name: 'Ari', color: '#e4bd70', hair: '#497687' },
  ]
  const spots = [
    ...actors,
    { x: 151, y: 130, name: 'Dein PC' },
    { x: 73, y: 207, name: 'Spielautomat' },
    { x: 423, y: 201, name: 'Kaffee' },
  ]
  // Reachable interaction points, including the wall-mounted noticeboard.
  const furniture = [
    { name: 'Fundbüro', x: -99, y: 129, index: 31, hit: [-155, 80, 113, 44] },
    { name: 'Pinnwand', x: 54, y: 90, index: 8, hit: [25, 45, 59, 30] },
    { name: 'Sofa', x: 151, y: 190, index: 7, hit: [116, 191, 70, 34] },
    ...[342, 423].map((x) => ({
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
  function mug(x, y) {
    box(x, y, 8, 9, light, '#bf8078')
    r(x + 1, y + 1, 6, 2, '#8a4c44')
    r(x + 8, y + 2, 2, 4, ink)
  }
  function label(x, y, w, s) {
    box(x, y, w, 14, ink)
    text(s, x + w / 2, y + 9, gold)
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
    for (const x of [104, 224, 392]) pane(x, 41)
    r(24, 76, 432, 5, ink)
    r(24, 77, 432, 2, '#997f97')
    box(320, 35, 10, 99, '#dfd2d7')
    box(320, 183, 10, 61, '#dfd2d7')
    wall(316, 35, 18, 102)
    wall(316, 180, 18, 64)
    for (const y of [125, 183]) box(317, y, 16, 10, '#786795')
    label(363, 63, 55, 'TECHNIK')
    box(25, 45, 59, 29, '#644862')
    r(28, 48, 53, 23, '#966963')
    for (let i = 0; i < 5; i++) {
      const x = 30 + i * 10,
        y = 50 + (i % 2) * 6
      box(x, y, 9, 13, [gold, light, pink, green, light][i])
      r(x + 4, y, 2, 2, ink)
    }
    label(211, 55, 75, '◆  STUDIO  11  ◆')
    for (let x = 190; x < 317; x += 6)
      r(
        x,
        44 + Math.round(Math.sin((x - 190) / 40) * 4),
        3,
        3,
        x % 4 ? gold : pink,
      )
    for (const x of [342, 423]) {
      box(x, 69, 25, 41, '#46415d')
      for (let j = 0; j < 5; j++) {
        box(x + 2, 71 + j * 7, 21, 6, '#595474')
        r(x + 4, 73 + j * 7, 9, 1, ink)
        r(x + 17, 73 + j * 7, 3, 1, j % 2 ? pink : green)
      }
      wall(x - 4, 75, 31, 37)
    }
    desk(61, 90, 60)
    desk(122, 90, 60, true)
    chair(151, 123)
    mug(172, 96)
    label(126, 64, 50, 'DEIN PC')
    desk(359, 118, 69)
    mug(414, 125)
    box(204, 107, 94, 32, '#d09873', '#965d60')
    r(205, 108, 92, 19, '#ffdda0')
    pc(227, 116)
    mug(244, 112)
    label(205, 125, 51, 'EMPFANG')
    wall(200, 107, 102, 35)
    box(266, 109, 23, 14, '#f9f2da')
    r(269, 112, 17, 2, '#af7c73')
    r(269, 116, 12, 1, edge)
    for (const [x, y] of [
      [304, 110],
      [100, 231],
    ])
      plant(x, y)
    // Office fittings instead of more plants: water cooler, copier, bin.
    box(33, 212, 15, 22, '#d9dbe8', '#9a9cb5')
    box(35, 200, 11, 13, '#8fd3ef', '#5aa6cb')
    r(37, 203, 2, 7, '#c9f0ff')
    r(46, 219, 3, 2, ink)
    r(34, 234, 13, 2, '#34264469')
    wall(31, 205, 19, 31)
    // Copier beside the rear filing cabinet. Keep the passage to Technik clear.
    box(429, 159, 26, 18, '#c9c4d6', '#8e88a6')
    box(431, 153, 22, 8, '#e9e5f0', '#a7a1bc')
    r(434, 156, 15, 1, ink)
    r(447, 164, 5, 3, green)
    box(434, 169, 16, 5, '#fffaf0', '#d8cfbf')
    wall(427, 153, 29, 25)
    box(190, 108, 9, 10, '#6f6a8a', '#4f4a6b')
    r(191, 107, 7, 2, '#fffaf0')
    box(108, 186, 88, 48, '#806277', '#543f5d')
    r(111, 189, 82, 42, '#aa6c75')
    for (let x = 114; x < 190; x += 7)
      for (let y of [192, 226]) r(x, y, 4, 2, '#d99681')
    box(120, 196, 61, 28, '#713e55')
    for (let i = 0; i < 3; i++)
      box(124 + i * 18, 197, 18, 24, '#cb686e', '#a54c61')
    box(120, 191, 61, 11, '#eb8080', '#bf5d6a')
    for (const x of [117, 177]) box(x, 199, 8, 22, '#ed8980', '#af5766')
    box(130, 205, 11, 9, gold, '#ca824d')
    wall(114, 193, 74, 33)
    box(51, 171, 33, 36, '#98517c')
    box(53, 167, 29, 25, '#4e4876')
    box(56, 170, 23, 18, '#252846')
    text('PLAY', 68, 182, green)
    box(50, 191, 35, 8, '#d66885')
    r(55, 191, 3, 4, ink)
    r(54, 189, 5, 3, pink)
    r(73, 193, 5, 2, gold)
    wall(49, 175, 38, 35)
    box(386, 181, 64, 28, '#b68270')
    r(387, 183, 62, 7, '#f2cd96')
    wall(382, 179, 73, 34)
    box(395, 160, 29, 28, '#d5c5b2')
    box(399, 164, 21, 21, ink)
    r(403, 167, 13, 3, green)
    mug(405, 175)
    mug(388, 178)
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
    const primary = s === '!'
    box(
      p.x - 7,
      y,
      15,
      15,
      primary ? gold : '#77c8ff',
      primary ? '#eb9255' : '#3e70cf',
    )
    r(p.x - 2, y + 15, 5, 2, ink)
    text(primary ? '!' : '★', p.x + 0.5, y + 11, primary ? ink : '#153568', 11)
  }
  // Keep the tap history of the two remaining plants in existing saves.
  const studioPlants = greenery.map((p, i) => ({ ...p, index: [42, 45][i] }))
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
    [104, 62],
    [224, 54],
    [392, 61],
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
  const free = (x, y) =>
    (scene === 1
      ? x >= 64 && x <= 900 && y >= 85 && y <= 547
      : x >= (scene === 0 ? 31 - wingWidth : 31) &&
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
    Math.hypot(Math.max(342 - x, 0, x - 412), Math.max(108 - y, 0, y - 142))
  let nearby = null,
    helper = null
  function sleepingHero(world, t) {
    const age = Date.now() - world.sleepStart
    const u = reduced.matches ? 1 : Math.min(1, Math.max(0, age / 750))
    const bob = reduced.matches ? 0 : Math.round(Math.sin(t / 680))
    if (u < 1) {
      const blend = u * u * (3 - 2 * u)
      person(
        {
          ...player,
          x: player.x + (360 - player.x) * blend,
          y: player.y + (133 - player.y) * blend - Math.sin(u * Math.PI) * 6,
        },
        0,
        true,
      )
    } else {
      const hair = player.hair || '#603958'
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
      for (let j = 0; j < 3; j++) {
        const f = reduced.matches ? j / 3 : (t / 2700 + j / 3) % 1
        text('z', 362 + f * 10, 110 - 23 * f, light, 6 + f * 4)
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
        player.x = 359
        player.y = 154
      }
      tiles.length = greenery.length = 0
      if (!scene) greenery.push(...studioPlants)
      canvas.setAttribute('aria-label', names[scene])
      if (!scene) tiles.push(...studioWalls)
      else if (scene === 1) cache = town(wall)
      else {
        const art = {
          r,
          box,
          plant,
          desk,
          chair,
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
          -wingWidth,
          Math.min(0, Math.round((player.x - 60) * 1.5)),
        )
        c.save()
        c.translate(-cameraX, 0)
        const area = player.x < 15 ? 'Studio 11 · Fundbüro' : 'Studio 11'
        if (canvas.getAttribute('aria-label') !== area)
          canvas.setAttribute('aria-label', area)
        c.drawImage(bg, -wingWidth, 0, 480 + wingWidth, 288)
        if (player.x >= 15) label(3, 116, 63, '← Fundbüro')
        else label(-27, 116, 69, 'Empfang →')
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
          if (target !== request.who) helper = { ...helper, x: a.x, y: a.y }
        }
        if (scene) {
          person(helper)
          label(x - 16, y + 3, 32, actors[request.who].name)
        } else if (helper.x === x) {
          box(x - 11, y - 20, 22, 18, light)
          r(x - 2, y - 2, 4, 6, ink)
          text('POST', x, y - 9, ink)
        }
        marker(helper, t, '★')
        if (Math.hypot(player.x - helper.x, player.y - helper.y) < 26)
          nearby = { name: helper.name, index: 30 }
      }
      if (!nearby) {
        const j = greenery.findIndex(
          (a) => Math.hypot(a.x - player.x, a.y - player.y) < 18,
        )
        if (j >= 0)
          nearby = { name: 'Pflanze', index: greenery[j].index ?? 40 + j }
      }
    }
    if (target >= 0)
      for (const d of doors[scene]) {
        const [x, y, title] = d
        const active =
          !nearby &&
          (d[3] === 7
            ? bedDistance(player.x, player.y) < 18
            : Math.hypot(player.x - x, player.y - y) < (d[3] === 1 ? 22 : 32))
        if (active) portal = d
        if (scene === 1)
          marker(
            { x, y: y - (d[3] === 4 ? 49 : 56) },
            t,
            siteOf(d[3]) === mainSite ? '!' : '★',
          )
        else if ([4, 9, 12].includes(d[3]))
          marker(
            {
              x: d[3] === 4 ? x + (scene === 4 ? 47 : 26) : x,
              y: scene === 4 ? y - 15 : y - 8,
            },
            t,
            d[3] === 4 && siteOf(scene) === mainSite ? '!' : '★',
          )
        const w = title.length * 4 + 22
        label(
          x - w / 2,
          y -
            (scene === 1
              ? d[3] === 4
                ? 66
                : 73
              : y === 238
                ? 0
                : d[3] === 7
                  ? 55
                  : d[3] === 8
                    ? 71
                    : scene === 4 && d[3] !== 4
                      ? 20
                      : 25),
          w,
          (active ? 'E · ' : '') + title,
        )
      }
    if (scene) {
      if (nearby && !paused)
        label(player.x - 40, player.y - 51, 80, 'E · ' + nearby.name)
      me(world, dt, stride ? foot : 0)
      if (scene === 1) {
        c.restore()
        rainfall(t)
      }
      requestAnimationFrame(draw)
      return
    }
    if (films >= 1) {
      box(137, 168, 26, 21, '#624674')
      r(142, 171, 8, 7, gold)
      text(side.film4 === 2 ? 'MORGEN' : 'KINO', 150, 185, light, 6)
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
    if (done >= 12) label(214, 55, 72, 'SHUTTLE · 32')
    if (done >= 30) label(214, 55, 72, 'FILM · 35 MM')
    if (done >= 43) label(214, 55, 72, 'PREMIERE')
    if (done >= 62) label(214, 55, 72, 'LIVE · DECK')
    if (done >= 83) label(214, 55, 72, 'EINLASS')
    if (done >= 86) {
      label(214, 55, 72, 'AUSVERKAUFT')
      for (let i = 0; i < 65; i++)
        r(
          35 + ((i * 641) % 410),
          50 + ((i * 79 + t / 40) % 177),
          2,
          3,
          [gold, pink, green][i % 3],
        )
    }
    if (done >= 3) {
      label(283, 181, 39, 'DECK →')
    }
    for (let i = 0; i < Math.max(0, 4 - done); i++)
      person({
        x: 270 + i * 14,
        y: 215 + (i % 2) * 8,
        hair: ['#895642', '#564656', '#a35d57', '#52314d'][i],
        color: ['#bb9fed', gold, green, pink][i],
      })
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
    me(world, dt, stride ? foot : 0)
    for (const a of spots.slice(0, 4)) label(a.x - 14, a.y + 3, 28, a.name)
    if (target >= 0) marker(spots[target], t, mainSite === 0 ? '!' : '★')
    else
      for (const [x, y] of places) {
        const a = Math.round(Math.sin(t / 300 + x))
        r(x - 2, y + a, 5, 1, gold)
        r(x, y - 2 + a, 1, 5, light)
      }
    if (side.star5) label(288, 80, 31, 'SIR BLATT')
    if (side.star9) text('★', 270, 139, gold, 9)
    if (done === 86) {
      box(35, 51, 14, 9, light)
      text('417', 42, 58, ink, 5)
    }
    for (let j = 0; j < 3; j++)
      r(
        423 + j * 3,
        173 - Math.round((t / 220 + j * 3) % 10),
        1,
        2,
        '#ffffffaa',
      )
    for (const x of [359, 440])
      r(x, 74 + 7 * (Math.floor(t / 520) % 5), 3, 1, green)
    const distance = (a) => {
      if (a.hit && a.index !== 8) {
        const [x, y, width, height] = a.hit
        return Math.hypot(
          Math.max(0, x - player.x, player.x - x - width),
          Math.max(0, y - player.y, player.y - y - height),
        )
      }
      return Math.hypot(a.x - player.x, a.y - player.y)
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
    if (near && !paused && !portal)
      label(
        Math.max(
          cameraX + 2,
          Math.min(cameraX + 398, Math.round(player.x) - 40),
        ),
        Math.round(player.y) - 39,
        80,
        'E · ' + near.name,
      )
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
    const origin = scene === 0 ? -wingWidth : 0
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
      const inWing = player.x < 15
      if (
        y >= 116 &&
        y <= 131 &&
        x >= (inWing ? -27 : 3) &&
        x <= (inWing ? 42 : 66)
      )
        return walk(inWing ? 100 : -105, 156, 5)
      const object = furniture.find(
        ({ hit: [a, b, w, h] }) => x >= a && x <= a + w && y >= b && y <= b + h,
      )
      if (object)
        return walk(object.x, object.y, 14, () => interact(object.index))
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
      const j = greenery.findIndex(
        (p) => Math.abs(p.x - x) <= 10 && y >= p.y - 28 && y <= p.y + 2,
      )
      if (j >= 0)
        return walk(greenery[j].x, greenery[j].y, 15, () =>
          interact(greenery[j].index ?? 40 + j),
        )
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
            (Math.abs(x - a) < 19 && y >= 86 && y <= 100)
          )
        if (k === 8) return Math.abs(x - a) < 26 && y >= 151 && y <= 220
        if (k === 1) return Math.abs(x - a) < 34 && y >= 234 && y <= 255
        return Math.abs(a - x) < 37 && y >= b - 52 && y <= b + 4
      })
      if (door) {
        if (door[3] === 7) {
          const left = x < 355,
            right = x > 401
          return walk(
            left ? 331 : right ? 424 : Math.round(x),
            left ? 125 : right ? 144 : 153,
            7,
            () => interact(27),
          )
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
          Math.abs(a.x - x) < (a.x === 151 ? 28 : 18) &&
          y > a.y - (a.x === 151 ? 55 : 43) &&
          y < a.y + 12,
      )
    if (a) walk(a.x, a.y, 24, () => interact(spots.indexOf(a)))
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
      if (!scene && near) return interact(near.index ?? spots.indexOf(near))
      return
    }
    if (key.startsWith('arrow')) e.preventDefault()
    keys.add(key)
  })
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()))
  window.addEventListener('blur', () => keys.clear())
  return (b) => {
    goal = null
    paused = b
    keys.clear()
  }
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
