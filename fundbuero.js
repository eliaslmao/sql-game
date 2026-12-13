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
  // Coat rail, scarves and a pair of wheeled cases.
  box(-208, 180, 69, 5, '#d59571')
  for (const x of [-205, -145]) {
    r(x, 185, 3, 42, ink)
    r(x - 3, 227, 9, 3, ink)
  }
  for (const [x, color] of [
    [-199, '#cd6e74'],
    [-182, '#58889e'],
    [-165, '#dcac56'],
  ]) {
    r(x + 5, 183, 3, 6, ink)
    box(x, 188, 15, 24, color)
    r(x + 4, 193, 7, 23, color)
    r(x + 6, 190, 2, 19, ink)
  }
  wall(-211, 186, 75, 44)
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
  box(433, 120, 22, 27, '#8791a5')
  for (let i = 0; i < 3; i++) {
    box(435, 122 + i * 8, 18, 8, '#a8b1bd')
    r(441, 124 + i * 8, 6, 2, paper)
  }
  wall(431, 122, 23, 26)
}
