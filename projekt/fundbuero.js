// The west wing shares Studio 11's floor and coordinate system.
export const wingWidth = 240
export function westWing({ r, box, text, label, floor, wall }) {
  const ink = '#302745',
    paper = '#ffe8bc',
    brass = '#ffcb74',
    wood = '#ae705a',
    mint = '#83dfc6'
  r(-wingWidth, 0, wingWidth, 288, '#26233f')
  for (let i = 0; i < 88; i++)
    r(-1 - ((i * 87) % 240), (i * 67) % 288, 2, 1, '#514371')
  box(-225, 27, 246, 235, '#b2a1bf')
  r(-222, 33, 238, 212, '#634961')
  floor(-216, 81, 240, 160, '#7c6159', '#71514f')
  for (let j = 0; j < 10; j++)
    for (let i = 0; i < 5; i++) {
      const x = -216 + i * 48,
        y = 81 + j * 16
      r(x, y + 8, 48, 1, '#694d50')
      r(x + 24, y + 9, 1, 7, '#674b4a')
      r(x + 3, y + 1, 36, 1, '#936e5e')
    }
  r(-216, 76, 237, 5, ink)
  r(-216, 77, 237, 2, wood)
  r(-216, 241, 240, 4, ink)
  r(-216, 245, 240, 5, '#d6c6d3')
  // An open doorway, with a continuous carpet strip into the reception.
  for (const [y, h] of [
    [33, 94],
    [182, 63],
  ]) {
    box(14, y, 10, h, '#ead3c2')
    box(11, y === 33 ? 120 : 182, 16, 10, '#917481')
    wall(8, y, 21, h + 3)
  }
  box(-178, 137, 225, 38, '#526e72', '#324654')
  r(-176, 139, 220, 1, '#9cc7ac')
  r(-176, 171, 220, 1, '#9cc7ac')
  for (let i = -174; i < 43; i += 7)
    for (const y of [142, 168]) r(i, y, 4, 1, '#e3b887')
  // Shelves of labelled parcel boxes.
  for (const [x, count] of [
    [-210, 3],
    [-57, 2],
  ]) {
    const w = 4 + count * 21
    box(x, 43, w, 64, '#643f47', ink)
    for (let row = 0; row < 3; row++) {
      const y = 45 + row * 20
      r(x + 2, y, w - 4, 17, '#402e40')
      for (let j = 0; j < count; j++) {
        const a = x + 3 + j * 21
        const hue = ['#d39265', '#90aab0', '#e8bb7a', '#b37773'][
          (row + j + (x === -57 ? 1 : 0)) % 4
        ]
        box(a, y + 4, 18, 14, hue, '#875751')
        r(a + 1, y + 6, 16, 1, ink)
        r(a + 6, y + 9, 7, 3, paper)
        r(a + 7, y + 10, 4, 1, wood)
      }
      r(x + 1, y + 18, w - 2, 2, '#daa06f')
    }
    wall(x - 3, 73, w + 6, 36)
  }
  // Lit sign, lost property counter, return bell and open register.
  box(-137, 43, 73, 27, ink)
  r(-135, 45, 69, 1, brass)
  text('FUNDBÜRO', -101, 60, brass, 9)
  for (const x of [-129, -79]) {
    r(x, 33, 1, 8, ink)
    box(x - 5, 38, 12, 5, brass)
    r(x - 3, 42, 8, 1, paper)
  }
  r(-151, 120, 105, 6, '#47364477')
  box(-151, 94, 105, 29, wood, '#624351')
  for (let x = -148; x < -47; x += 8) r(x, 106, 2, 14, '#90534c')
  box(-154, 91, 111, 15, '#edb981', '#a06658')
  for (let i = 0; i < 2; i++) {
    box(-114 + i * 14, 90, 15, 12, paper, '#b9886a')
    for (let j = 0; j < 3; j++)
      r(-111 + i * 14, 93 + j * 2, 9 - j, 1, '#907472')
  }
  box(-137, 90, 13, 7, brass)
  r(-132, 88, 3, 2, paper)
  r(-138, 97, 15, 2, ink)
  box(-71, 85, 17, 14, mint)
  r(-67, 81, 9, 2, ink)
  r(-67, 82, 2, 4, ink)
  r(-60, 82, 2, 4, ink)
  r(-64, 86, 3, 10, wood)
  label(-135, 107, 74, 'Spurensuche')
  wall(-156, 92, 115, 32)
  // A crate of odds and ends nobody has picked up yet.
  r(-208, 226, 72, 4, '#47364477')
  // Umbrella, film reel, teddy, guitar neck and rubber duck.
  r(-200, 178, 3, 18, ink)
  r(-199, 179, 1, 17, '#e8bb7a')
  r(-204, 176, 11, 5, ink)
  r(-203, 177, 9, 3, '#cd6e74')
  r(-192, 180, 15, 15, ink)
  r(-191, 181, 13, 13, '#b7b2c7')
  for (const [a, b] of [
    [-189, 183],
    [-183, 183],
    [-189, 189],
    [-183, 189],
  ])
    r(a, b, 3, 3, ink)
  r(-186, 187, 2, 2, ink)
  for (const a of [-176, -167]) {
    r(a, 180, 5, 5, ink)
    r(a + 1, 181, 3, 3, '#c98a4b')
  }
  r(-175, 182, 12, 14, ink)
  r(-174, 183, 10, 13, '#c98a4b')
  r(-172, 187, 1, 2, ink)
  r(-167, 187, 1, 2, ink)
  r(-171, 190, 4, 3, '#f1cf9a')
  r(-160, 172, 5, 24, ink)
  r(-159, 173, 3, 23, '#a3623f')
  for (let i = 0; i < 4; i++) r(-159, 180 + i * 4, 3, 1, paper)
  r(-161, 174, 1, 3, brass)
  r(-155, 174, 1, 3, brass)
  r(-153, 186, 11, 10, ink)
  r(-152, 187, 9, 9, brass)
  r(-149, 182, 8, 7, ink)
  r(-148, 183, 6, 5, brass)
  r(-146, 184, 1, 1, ink)
  r(-142, 185, 3, 2, '#ef8a4c')
  box(-210, 194, 76, 34, '#b98155', '#7d4f3c')
  r(-209, 195, 74, 3, '#daa06f')
  for (const y of [204, 214]) r(-209, y, 74, 1, '#7d4f3c')
  for (const x of [-207, -140]) {
    r(x, 197, 5, 28, '#96623f')
    for (const y of [199, 208, 218]) r(x + 2, y, 1, 1, paper)
  }
  // A striped scarf hangs over the edge.
  r(-197, 192, 9, 21, ink)
  for (let i = 0; i < 5; i++)
    r(-196, 193 + i * 4, 7, 3, i % 2 ? paper : '#58889e')
  label(-208, 213, 74, 'Krimskrams')
  wall(-212, 188, 79, 42)
  for (const [x, y, color] of [
    [-65, 200, '#77c3b4'],
    [-39, 194, '#cf796c'],
  ]) {
    box(x + 5, y - 8, 12, 12, ink)
    r(x + 7, y - 6, 8, 6, '#765953')
    box(x, y, 23, 26, color)
    r(x + 4, y + 1, 2, 23, ink)
    r(x + 16, y + 1, 2, 23, ink)
    r(x + 8, y + 7, 6, 4, paper)
    for (const a of [3, 17]) r(x + a, y + 26, 3, 3, ink)
    wall(x - 3, y, 29, 30)
  }
  // Wall clock and filing cabinet beside the racks in the original office.
  box(187, 49, 21, 21, '#aa7856')
  r(190, 52, 15, 15, paper)
  r(197, 54, 1, 6, ink)
  r(197, 59, 5, 1, ink)
  box(394, 84, 22, 27, '#8791a5')
  for (let i = 0; i < 3; i++) {
    box(396, 86 + i * 8, 18, 8, '#a8b1bd')
    r(402, 88 + i * 8, 6, 2, paper)
  }
  wall(392, 86, 23, 26)
}
