import { windowXs } from './district.js'
// Indoor market, on the same pixel grid as the two studios.
export function market({ r, box, floor, wall, text, pane, person }, rank) {
  const ink = '#302745',
    cream = '#ffebba',
    timber = '#9c5950',
    leaf = '#438462',
    gold = '#ffd276'
  r(0, 0, 480, 288, '#252440')
  for (let i = 0; i < 190; i++)
    r((i * 71) % 480, (i * 151) % 288, 2, 1, '#494066')
  box(15, 27, 450, 235, '#907286')
  r(20, 33, 440, 212, '#594359')
  floor(24, 78, 432, 160, '#ae826b', '#926a64')
  for (let j = 0; j < 10; j++)
    for (let i = 0; i < 27; i++) {
      if ((i + j) % 2 === 0) r(25 + i * 16, 79 + j * 16, 15, 15, '#bf937530')
    }
  for (const x of windowXs[4]) pane(x, 40)
  r(24, 76, 432, 4, ink)
  r(24, 238, 432, 5, ink)
  r(24, 243, 432, 7, '#c7a28d')
  for (let x = 28; x < 458; x += 12) {
    const y = 36 + Math.floor(6 * Math.sin(((x - 28) * Math.PI) / 210) ** 2)
    r(x, y, 12, 1, ink)
    if (x % 24 === 4) {
      r(x, y + 1, 2, 4, ink)
      box(x - 2, y + 4, 6, 6, gold)
      r(x, y + 5, 2, 3, cream)
    }
  }
  // A small wooden sign on the string of lamps.
  for (const x of [222, 257]) r(x, 42, 1, 8, '#d8c2a0')
  box(215, 49, 50, 12, '#a86f52', '#7d4f43')
  r(216, 50, 48, 1, '#cf9468')
  text('Nachtmarkt', 240, 57, cream, 6)
  function fruit(x, y, i) {
    const c = ['#ec555f', '#ffac43', '#9dcf5a', '#b48cd9'][i]
    r(x - 1, y - 4, 2, 2, ink)
    r(x + 1, y - 4, 3, 2, leaf)
    r(x - 3, y - 2, 6, 5, ink)
    r(x - 4, y - 1, 8, 3, ink)
    r(x - 2, y - 2, 4, 4, c)
    r(x - 3, y - 1, 6, 2, c)
    r(x - 2, y - 1, 2, 1, cream)
  }
  function crate(x, y, i) {
    box(x, y, 32, 22, '#74444b')
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 4; k++) fruit(x + 5 + k * 7 + j, y + 6 + j * 6, i)
    box(x, y + 14, 32, 9, '#d39054', timber)
    r(x + 10, y + 17, 12, 2, ink)
  }
  function stand(x, y, hue, colors) {
    r(x - 52, y + 4, 106, 7, '#613c4855')
    for (const dx of [-48, 45]) box(x + dx, y - 64, 5, 66, timber)
    box(x - 51, y - 29, 103, 34, timber)
    box(x - 49, y - 25, 99, 27, '#de9d63', timber)
    for (let i = 0; i < 3; i++) crate(x - 49 + 33 * i, y - 28, colors[i])
    for (let j = 0; j < 11; j++) {
      const left = x - 55 + j * 10
      const color = j % 2 ? cream : hue
      box(left, y - 72, 11, 23, color)
      r(left + 1, y - 69, 9, 13, color)
      r(left + 1, y - 55, 9, 1, ink)
      r(left + 2, y - 52, 7, 4, color)
    }
    wall(x - 53, y - 37, 106, 45)
  }
  stand(87, 132, '#ed7477', [0, 2, 0])
  stand(394, 132, '#57bca9', [1, 3, 1])
  person({ x: 67, y: 105, color: '#a7c7ff', hair: '#783958' })
  person({ x: 410, y: 105, color: '#f9a668', hair: '#574560' })
  // Cash desk and scale, with a central aisle to the exit.
  person({ x: 212, y: 94, color: '#e4bd70', hair: '#497687' })
  box(190, 92, 98, 28, '#b56351')
  box(187, 90, 104, 11, '#f5c282', timber)
  box(229, 77, 24, 19, '#9b95ad')
  box(232, 79, 18, 9, ink)
  r(237, 82, 9, 2, '#92f3bd')
  box(265, 89, 13, 8, cream)
  r(261, 86, 21, 3, ink)
  fruit(270, 83, 2)
  wall(185, 84, 108, 38)
  for (const x of [45, 352]) {
    r(x, 214, 84, 6, '#673c4188')
    box(x, 183, 83, 34, '#734150')
    for (let i = 0; i < 2; i++)
      crate(x + 5 + i * 35, 187, (i + (x === 45 ? 0 : 2)) % 4)
    for (const dx of [0, 78]) box(x + dx, 166, 5, 30, timber)
    box(x - 2, 163, 87, 18, '#30424c', timber)
    text(x === 45 ? 'ÄPFEL · 2 €/kg' : 'PFLAUMEN · 3 €/kg', x + 41, 175, cream)
    wall(x - 3, 182, 89, 38)
  }
  box(211, 226, 75, 27, '#76526a')
  box(214, 228, 69, 23, '#b16b60')
  for (let i = 0; i < rank; i++) box(217 + i * 21, 214, 16, 10, gold)
}
