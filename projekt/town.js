export const W = 960,
  H = 608
// The food truck „Nachschlag“ on the square, with the spot in front of it.
export const truck = { x: 484, y: 336, at: [484, 345] }
export const sites = [
  [222, 201, 'Studio 11', 0],
  [430, 316, 'Kinoplatz', 1],
  [729, 155, 'Zuhause', 2],
  [795, 452, 'Studio 12', 3],
  [278, 456, 'Markt', 4],
]
const routes = [
  [
    [222, 202],
    [222, 276],
    [385, 276],
    [430, 316],
    [430, 475],
    [278, 475],
    [278, 456],
  ],
  [
    [430, 316],
    [490, 256],
    [675, 256],
    [729, 202],
    [729, 155],
  ],
  [
    [430, 430],
    [642, 430],
    [698, 486],
    [795, 486],
    [795, 452],
  ],
  [
    [674, 256],
    [674, 461],
  ],
  [
    [222, 276],
    [117, 381],
    [117, 475],
    [278, 475],
  ],
]
const river = [
  [535, -40],
  [535, 109],
  [580, 154],
  [580, 321],
  [544, 357],
  [544, 506],
  [624, 586],
  [624, 645],
]
export function mapArt() {
  const path = (p, c, w) =>
    '<polyline points="' +
    p.map((v) => v.join(',')).join(' ') +
    '" fill="none" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linejoin="round"/>'
  return (
    '<svg viewBox="0 0 960 608" aria-hidden="true"><rect width="960" height="608" fill="#32605d"/>' +
    path(river, '#67cdd3', 88) +
    routes.map((p) => path(p, '#c7ab91', 25)).join('') +
    sites
      .map(
        ([x, y, , i]) =>
          '<rect x="' +
          (x - 45) +
          '" y="' +
          (y - 62) +
          '" width="90" height="62" rx="8" fill="' +
          ['#fdb680', '#ffd678', '#fd94a3', '#bab6ff', '#8de5ac'][i] +
          '" stroke="#252742" stroke-width="10"/>',
      )
      .join('') +
    '<rect x="458" y="300" width="54" height="34" rx="5" fill="#ff8b89" stroke="#252742" stroke-width="7"/>' +
    '</svg>'
  )
}
export function mapView(mainSite = -1, errandScene = -1, open = []) {
  return (
    '<div class="townmap">' +
    mapArt() +
    sites
      .map(
        ([x, y, name, i]) =>
          '<span style="left:' +
          (x / W) * 100 +
          '%;top:' +
          (y / H) * 100 +
          '%">' +
          (i === 1
            ? ''
            : (i === 4 ? 1 : i) === mainSite
              ? '<b class="mainmark">!</b> '
              : i === errandScene
                ? '<b class="postmark" title="Botengang">✉</b> '
                : open[i]
                  ? '<b class="sidemark">★</b> '
                  : '') +
          name +
          '</span>',
      )
      .join('') +
    '<span style="left:' +
    ((truck.x + 46) / W) * 100 +
    '%;top:' +
    ((truck.y + 76) / H) * 100 +
    '%">Foodtruck</span><i class="here"></i></div><p>Der gelbe Punkt zeigt, wo du bist. Es gibt keine Schnellreise: Folge den Wegen mit WASD oder den Pfeiltasten. E öffnet Türen und führt durch die gestreiften Stände in die Markthalle. Halte Shift zum Sprinten, sobald du es im Skilltree gelernt hast.</p>'
  )
}
export function town(wall) {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const c = canvas.getContext('2d')
  let seed = 49
  const random = (max) =>
    Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * max)
  const ink = '#242139',
    light = '#fff5bd',
    gold = '#ffbc74'
  const r = (x, y, w, h, col) => {
    c.fillStyle = col
    c.fillRect(Math.floor(x), Math.floor(y), w, h)
  }
  function box(x, y, w, h, color) {
    r(x, y, w, h, ink)
    r(x + 2, y + 2, w - 4, h - 4, color)
  }
  function oval(x, y, w, h, color) {
    for (let j = -h; j <= h; j += 2) {
      const d = Math.round(w * Math.sqrt(1 - (j * j) / (h * h)))
      r(x - d, y + j, 2 * d, 2, color)
    }
  }
  function line(p, size, color) {
    for (let j = 1; j < p.length; j++) {
      const [x, y] = p[j - 1],
        dx = p[j][0] - x,
        dy = p[j][1] - y
      const n = Math.max(Math.abs(dx), Math.abs(dy))
      for (let i = 0; i <= n; i += 2)
        r(
          x + (i * dx) / n - size / 2,
          y + (i * dy) / n - size / 2,
          size,
          size,
          color,
        )
    }
  }
  r(0, 0, W, H, '#37635d')
  for (let i = 0; i < 620; i++)
    oval(
      random(W),
      random(H),
      random(48) + 8,
      random(20) + 5,
      ['#335659', '#38665f', '#406e62', '#365d59'][i % 4],
    )
  for (let i = 0; i < 9500; i++) {
    const x = random(W),
      y = random(H)
    r(x, y, random(4) + 1, 2, i % 2 ? '#4b7f68' : '#2b5052')
    if (i % 15 === 0) {
      r(x, y - 2, 2, 4, '#79ab72')
      r(x - 1, y - 4, 4, 3, ['#ffb3af', '#fece8f', '#ccb1e7'][random(3)])
    }
  }
  for (const [w, col] of [
    [104, '#62a87f'],
    [96, '#27354c'],
    [90, '#4289a3'],
    [80, '#3b6b95'],
    [68, '#365a82'],
  ])
    line(river, w, col)
  for (let y = 0; y < H; y++) {
    const x =
      535 +
      Math.min(45, Math.max(0, y - 109)) -
      Math.min(36, Math.max(0, y - 321)) +
      Math.min(80, Math.max(0, y - 506))
    if (y % 3 === 0)
      r(
        x - 38 + random(62),
        y,
        random(13) + 3,
        1,
        y % 2 ? '#5994aa' : '#709fb9',
      )
    if (Math.abs(y - 256) > 21 && Math.abs(y - 430) > 21) wall(x - 46, y, 92, 1)
  }
  for (const p of routes) {
    line(p, 47, '#284648')
    line(p, 43, '#a28181')
    line(p, 37, '#ba9b8e')
  }
  oval(430, 316, 74, 52, '#796580')
  oval(430, 316, 70, 48, '#a58a90')
  for (let i = 0; i < 1500; i++) {
    const p = routes[random(routes.length)],
      j = 1 + random(p.length - 1)
    const f = random(100) / 100
    const x = p[j][0] * f + p[j - 1][0] * (1 - f) + random(34) - 17
    const y = p[j][1] * f + p[j - 1][1] * (1 - f) + random(34) - 17
    r(x, y, random(6) + 1, 2, i % 3 ? '#ac8c88' : '#d3b39a')
  }
  function lamp(x, y) {
    oval(x, y, 15, 4, '#24213e55')
    box(x - 3, y - 38, 6, 40, '#756180')
    box(x - 6, y - 4, 12, 6, '#504263')
    for (let i = 3; i >= 1; i--) oval(x, y - 38, 9 * i, 8 * i, '#ffb56f16')
    box(x - 7, y - 47, 14, 17, gold)
    r(x - 3, y - 44, 6, 10, light)
    r(x - 9, y - 47, 18, 3, ink)
    r(x - 4, y - 51, 8, 5, ink)
  }
  for (const [x, y] of [
    [580, 256],
    [544, 430],
  ]) {
    box(x - 58, y - 23, 116, 46, '#82546a')
    for (let i = -56; i < 56; i += 8) {
      r(x + i, y - 20, 7, 40, '#cd8974')
      r(x + i, y - 14, 2, 21, '#e7aa7b')
    }
    for (const dy of [-22, 20]) {
      box(x - 60, y + dy - 5, 120, 7, '#f3bb84')
      for (let k = -58; k <= 58; k += 29)
        box(x + k - 3, y + dy - 8, 7, 13, '#af6770')
    }
    lamp(x - 57, y - 21)
    lamp(x + 57, y - 21)
  }
  function tree(x, y, pink = false) {
    const pal = pink
      ? ['#653d62', '#a65477', '#d88093', '#ffb3a5']
      : ['#1b3947', '#235052', '#327267', '#549477']
    oval(x, y, 21, 6, '#20324677')
    box(x - 5, y - 23, 11, 25, '#805261')
    for (const [a, b, d] of [
      [-11, -24, 14],
      [11, -24, 14],
      [0, -36, 18],
    ]) {
      oval(x + a, y + b, d + 2, d + 1, ink)
      oval(x + a, y + b, d, d, pal[0])
      oval(x + a, y + b - 3, d - 1, d - 3, pal[1])
      oval(x + a - 2, y + b - 6, d - 4, d - 6, pal[2])
      for (let i = 0; i < 7; i++)
        r(x + a + random(16) - 10, y + b - 10 + random(6), 4, 2, pal[3])
    }
    wall(x - 7, y - 9, 15, 12)
  }
  for (let y = 43; y < 650; y += 28)
    for (let x = 14; x < W; x += 35) {
      if (
        (x < 62 || x > 907 || y < 75 || y > 566) &&
        Math.abs(x - (y < 300 ? 535 : 623)) > 77
      )
        tree(x + random(12), y + random(10), random(11) === 0)
    }
  for (const [x, y] of [
    [114, 155],
    [353, 178],
    [395, 211],
    [453, 153],
    [427, 118],
    [122, 271],
    [118, 211],
    [319, 230],
    [328, 365],
    [208, 383],
    [152, 415],
    [334, 551],
    [382, 552],
    [188, 535],
    [672, 119],
    [879, 157],
    [810, 226],
    [885, 267],
    [753, 301],
    [734, 339],
    [858, 351],
    [636, 385],
    [874, 503],
    [87, 510],
    [729, 540],
  ])
    tree(x, y, random(4) === 1)
  function building(x, y, type) {
    const home = type === 2
    const body = home ? '#cc8380' : type === 0 ? '#976997' : '#576698'
    const accent = home ? '#f7b190' : type === 0 ? '#f88490' : '#6be3ca'
    oval(x, y, 95, 12, '#201e3e55')
    box(x - 78, y - 84, 156, 85, body)
    r(x - 76, y - 11, 152, 8, '#573e62')
    box(x - 85, y - 95, 170, 17, '#483d65')
    for (let i = 0; i < 7; i++) {
      const w = 83 - i * (home ? 7 : 2)
      r(x - w, y - 93 - i * 4, 2 * w, 4, ink)
      r(x - w + 3, y - 93 - i * 4, 2 * w - 6, 3, home ? '#9b4a69' : '#5c537b')
    }
    r(x - 82, y - 88, 164, 5, accent)
    for (const a of [-64, -43, 26, 47]) {
      box(x + a, y - 51, 19, 33, '#f6976d')
      r(x + a + 2, y - 49, 15, 16, '#ffe096')
      r(x + a + 9, y - 51, 2, 31, ink)
      r(x + a, y - 35, 17, 2, ink)
      r(x + a - 1, y - 18, 21, 3, ink)
    }
    box(x - 18, y - 49, 36, 49, '#43395f')
    for (const a of [-14, 2]) box(x + a, y - 46, 14, 31, '#82759c')
    r(x - 5, y - 22, 3, 3, light)
    r(x + 2, y - 22, 3, 3, light)
    r(x - 22, y - 2, 44, 5, '#edc3a2')
    box(x - 69, y - 76, 138, 20, '#38294e')
    for (let i = -63; i <= 63; i += 9) r(x + i, y - 58, 3, 3, gold)
    for (let i = -75; i < 75; i += 10)
      r(x + i, y - 55, 10, 6, (i + 75) % 20 ? light : accent)
    wall(x - 78, y - 111, 156, 111)
    lamp(x - 87, y + 6)
    lamp(x + 87, y + 6)
  }
  for (const i of [0, 2, 3]) building(...sites[i].slice(0, 2), i)
  for (const x of [227, 278, 329]) {
    box(x - 23, 414, 46, 43, '#774669')
    box(x - 23, 442, 46, 14, '#bb755e')
    for (let j = 0; j < 5; j++)
      r(
        x - 18 + j * 8,
        436 + random(3),
        6,
        5,
        ['#ffbd67', '#91e299', '#ff8890'][j % 3],
      )
    for (let j = 0; j < 7; j++)
      r(x - 24 + j * 7, 408, 7, 17, j % 2 ? '#ff8b89' : light)
    wall(x - 24, 407, 48, 49)
  }
  {
    // Food truck: cab on the left, serving hatch with awning and a cook.
    const { x, y } = truck
    oval(x, y, 36, 6, '#201e3e55')
    box(x - 32, y - 24, 14, 20, '#f2d6a2')
    r(x - 29, y - 21, 8, 8, '#8fd0dc')
    r(x - 29, y - 21, 3, 3, '#dff6f5')
    r(x - 30, y - 8, 4, 2, gold)
    box(x - 20, y - 40, 52, 36, '#e0655f')
    r(x - 18, y - 12, 48, 3, light)
    box(x - 13, y - 29, 38, 15, '#4a3350')
    r(x - 11, y - 27, 34, 11, '#8b5a4c')
    r(x + 3, y - 26, 8, 4, '#fffaf0')
    r(x + 4, y - 28, 6, 3, '#fffaf0')
    r(x + 4, y - 22, 6, 4, '#ffcb98')
    r(x + 5, y - 21, 1, 1, ink)
    r(x + 8, y - 21, 1, 1, ink)
    r(x + 2, y - 18, 10, 3, '#73d5c0')
    r(x - 15, y - 15, 42, 3, '#ebc797')
    for (const [dx, col] of [
      [-9, '#ec555f'],
      [-5, gold],
      [17, '#9dcf5a'],
    ])
      r(x + dx, y - 19, 3, 4, col)
    for (let j = 0; j < 7; j++)
      r(x - 15 + j * 6, y - 34, 6, 7 - (j % 2), j % 2 ? light : '#ffbd67')
    for (const dx of [-22, 18]) {
      box(x + dx, y - 8, 10, 10, '#3b3450')
      r(x + dx + 4, y - 4, 2, 2, '#c9c4d6')
    }
    wall(x - 32, y - 26, 64, 26)
  }
  for (const a of [
    [180, 466],
    [394, 449],
    [349, 242],
    [751, 517],
    [658, 209],
    [120, 313],
    [476, 218],
  ])
    lamp(...a)
  for (const [x, y] of [
    [271, 319],
    [363, 393],
    [629, 305],
    [822, 229],
    [248, 514],
  ]) {
    box(x - 16, y - 10, 32, 12, '#a7655e')
    r(x - 14, y - 7, 28, 2, gold)
    r(x - 16, y - 17, 32, 5, ink)
    r(x - 14, y - 16, 28, 2, '#de9472')
    r(x - 15, y, 4, 4, ink)
    r(x + 11, y, 4, 4, ink)
    wall(x - 15, y - 6, 30, 10)
  }
  return canvas
}
