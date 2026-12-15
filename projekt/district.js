import { sites } from './town.js'
export const names = ['Studio 11', 'Kinoplatz', 'Zuhause', 'Studio 12', 'Markt']
// The pedestrian square has no lesson index. Market lessons keep index 1.
export const siteOf = (scene) => [0, -1, 2, 3, 1][scene]
export const sceneOf = (site) => [0, 4, 2, 3][site]
// Glass positions are shared by the room art and the animated rain.
export const windowXs = {
  2: [38, 136, 288, 385],
  3: [38, 385],
  4: [38, 124, 299, 385],
}
export const doors = [
  [[248, 238, 'Zum Platz', 1]],
  sites.filter(([, , , i]) => i !== 1),
  [
    [248, 238, 'Zum Platz', 1],
    [78, 126, 'Hausaufgabe', 4],
    [412, 202, 'Bett', 7],
    [56, 236, 'Kleiderschrank', 8],
  ],
  [
    [248, 238, 'Zum Platz', 1],
    [130, 138, 'Regieauftrag', 4],
    [359, 147, 'Team', 6],
  ],
  [
    [248, 238, 'Zum Platz', 1],
    [238, 128, 'Marktkasse', 4],
    [87, 143, 'Obststand', 9],
    [394, 143, 'Preistafel', 12],
  ],
]
export function district(
  { r, box, plant, desk, vdesk, flip, chair, seat, text, pane, wall, floor },
  scene,
  level,
) {
  const ink = '#302745',
    white = '#ffedbd',
    gold = '#ffd472',
    teal = '#6fe4d2',
    rose = '#ff8797'
  r(0, 0, 480, 288, '#26233f')
  {
    const home = scene === 2
    box(15, 27, 450, 235, '#b2a1bf')
    floor(
      24,
      81,
      432,
      160,
      home ? '#b47f70' : '#655e82',
      home ? '#a16d63' : '#524966',
    )
    r(24, 35, 432, 46, home ? '#845775' : '#39334f')
    for (const x of windowXs[scene]) pane(x, 40)
    r(24, 79, 432, 3, ink)
    r(24, 82, 432, 4, '#3426443b')
    box(185, 124, 114, 84, home ? '#98516a' : '#474062')
    box(189, 128, 106, 76, home ? '#cb7f77' : '#655b92')
    for (let i = 0; i < 11; i++)
      for (const y of [132, 198])
        r(194 + i * 9, y, 5, 2, home ? '#f4b888' : '#aa9ddf')
    for (const x of [193, 289]) r(x, 137, 2, 58, home ? '#ab5c63' : '#514c78')
    if (home) {
      for (let i = -6; i <= 6; i++) {
        const w = 2 * (6 - Math.abs(i))
        r(241 - w, 166 + i * 2, w * 2 + 2, 2, '#ac5b63')
        r(241 - w / 2, 166 + i * 2, w + 2, 2, '#f1ae83')
      }
      r(240, 164, 5, 6, '#ac5b63')
    }
    if (home) {
      // Desk against the left wall, at a right angle to the window.
      vdesk(28, 96, 64, [[30, 'right', true]])
      seat(72, 139)
      plant(116, 104)
    } else {
      desk(92, 97, 76, true)
      chair(130, 128)
      plant(43, 114)
      plant(441, 118)
    }
    if (home) {
      // Bed with its head against the right wall, out of the window row,
      // with a view of the door. Bedside table and lamp at the head end.
      box(428, 124, 25, 24, '#bb795e', '#6b4050')
      box(431, 133, 19, 10, '#915361')
      r(438, 136, 5, 2, gold)
      box(435, 123, 11, 5, '#e79c77')
      r(439, 112, 3, 13, ink)
      for (let j = 0; j < 5; j++)
        r(435 - j, 106 + j * 2, 11 + j * 2, 2, j === 4 ? '#d58158' : '#ffe19a')
      wall(428, 125, 25, 23)
      for (const x of [414, 423]) {
        r(x, 197, 6, 9, '#744652')
        r(x, 197, 6, 5, '#efb96e')
      }
      flip(794, 48, () => {
        box(346, 107, 64, 35, '#9b615c', '#693e50')
        box(348, 108, 60, 28, '#ffe6c8', '#d7ad98')
        box(349, 110, 15, 23, white, '#edd3bd')
        box(365, 108, 43, 29, '#529796', '#376c78')
        r(366, 109, 5, 24, '#a5e5ce')
        for (let x = 376; x < 406; x += 8) r(x, 111, 2, 21, '#73bcaf')
        box(342, 102, 6, 40, '#b87860', '#704454')
        box(407, 110, 5, 32, '#b87860', '#704454')
      })
      wall(379, 153, 76, 37)
      // Wardrobe against the left wall, below the desk.
      box(33, 177, 46, 52, '#965c52', '#6b3f3a')
      for (let x of [35, 57]) {
        box(x, 181, 20, 42, '#ba785c', '#91504a')
        r(x + 3, 184, 14, 32, '#aa664e')
      }
      for (let x of [50, 59]) r(x, 199, 2, 6, gold)
      box(30, 174, 52, 6, rose)
      wall(30, 176, 52, 54)
      // A low bookcase against the back wall.
      box(200, 70, 78, 26, '#87524c')
      for (let i = 0; i < Math.min(level + 4, 12); i++)
        r(
          204 + i * 4,
          76 + (i % 3),
          3,
          14 - (i % 3),
          [white, teal, rose][i % 3],
        )
      for (const x of [256, 263, 270]) {
        r(x, 75, 5, 16, '#613a50')
        r(x + 1, 78, 3, 2, gold)
      }
      wall(197, 83, 84, 15)
      box(226, 43, 26, 24, ink)
      r(228, 45, 22, 19, white)
      r(228, 45, 22, 5, rose)
      text('11', 239, 61, ink, 9)
    } else {
      // Projection booth, with the loudspeakers recessed in the rear wall.
      for (const x of [147, 309]) {
        box(x, 44, 24, 36, '#534763')
        for (const y of [52, 68]) {
          box(x + 5, y - 6, 14, 13, ink)
          r(x + 8, y - 3, 8, 7, '#87789f')
          r(x + 10, y - 1, 4, 3, ink)
        }
        r(x + 18, 46, 3, 2, teal)
      }
      box(181, 42, 118, 60, ink)
      r(185, 46, 110, 50, '#fdeabd')
      for (let j = 0; j < 13; j++)
        for (const y of [48, 91]) r(189 + 8 * j, y, 4, 3, '#c38e78')
      // A still from „Nachtzug“: moon, hills and a lit train.
      r(189, 54, 102, 35, '#2f3c68')
      r(189, 54, 102, 12, '#26305a')
      for (const [x, y] of [
        [197, 59],
        [211, 65],
        [224, 57],
        [243, 62],
        [252, 56],
        [286, 64],
      ])
        r(x, y, 1, 1, white)
      r(268, 57, 8, 10, white)
      r(267, 59, 10, 6, white)
      r(271, 57, 5, 3, '#ffe9b0')
      for (let x = 0; x < 102; x++) {
        const h = Math.round(9 + 4 * Math.sin(x / 11) + 2 * Math.sin(x / 5))
        r(189 + x, 82 - h, 1, h, '#3f5180')
      }
      r(189, 82, 102, 7, '#1f2746')
      for (const [x, w] of [
        [196, 25],
        [223, 25],
        [250, 29],
      ]) {
        r(x, 73, w, 9, ink)
        r(x + 1, 74, w - 2, 6, '#a14a58')
        for (let i = 3; i < w - 5; i += 5) r(x + i, 75, 3, 3, gold)
        for (const d of [3, w - 6]) r(x + d, 81, 3, 2, '#8d88b0')
      }
      r(279, 76, 3, 6, ink)
      r(282, 79, 9, 1, '#ffe9b066')
      r(189, 84, 102, 1, '#8d88b0')
      desk(322, 102, 80)
      chair(358, 134)
      // Audio console against the right wall with an open route behind the chairs.
      box(371, 174, 64, 43, '#976775', '#664763')
      box(374, 176, 58, 34, '#403952')
      for (let j = 0; j < 7; j++) {
        const x = 378 + j * 7
        r(x, 181, 4, 3, [teal, gold, rose][j % 3])
        r(x + 1, 186, 2, 18, ink)
        box(x - 1, 189 + ((j * 5) % 11), 6, 4, white)
      }
      wall(369, 174, 68, 44)
      for (const x of [178, 313])
        for (const y of [146, 179]) {
          chair(x, y)
          wall(x - 10, y - 7, 20, 13)
        }
    }
    r(24, 241, 432, 4, ink)
    r(24, 245, 432, 5, '#d6c6d3')
    r(215, 237, 67, 16, '#a28b83')
  }
}
