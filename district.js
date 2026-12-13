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
    [116, 129, 'Hausaufgabe', 4],
    [378, 141, 'Bett', 7],
    [104, 222, 'Kleiderschrank', 8],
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
  { r, box, plant, desk, chair, text, pane, wall, floor },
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
    desk(home ? 77 : 92, 97, 76, true)
    chair(home ? 116 : 130, 128)
    plant(43, 114)
    if (!home) plant(441, 118)
    if (home) {
      // A warm bedside lamp. Both ends of the bed remain accessible.
      box(418, 108, 25, 24, '#bb795e', '#6b4050')
      box(421, 117, 19, 10, '#915361')
      r(428, 120, 5, 2, gold)
      box(425, 107, 11, 5, '#e79c77')
      r(429, 96, 3, 13, ink)
      for (let j = 0; j < 5; j++)
        r(425 - j, 90 + j * 2, 11 + j * 2, 2, j === 4 ? '#d58158' : '#ffe19a')
      wall(418, 109, 25, 23)
      for (const x of [364, 373]) {
        r(x, 153, 6, 9, '#744652')
        r(x, 153, 6, 5, '#efb96e')
      }
      box(346, 107, 64, 35, '#9b615c', '#693e50')
      box(348, 108, 60, 28, '#ffe6c8', '#d7ad98')
      box(349, 110, 15, 23, white, '#edd3bd')
      box(365, 108, 43, 29, '#529796', '#376c78')
      r(366, 109, 5, 24, '#a5e5ce')
      for (let x = 376; x < 406; x += 8) r(x, 111, 2, 21, '#73bcaf')
      box(342, 102, 6, 40, '#b87860', '#704454')
      box(407, 110, 5, 32, '#b87860', '#704454')
      wall(339, 105, 76, 37)
      box(81, 167, 46, 52, '#965c52', '#6b3f3a')
      for (let x of [83, 105]) {
        box(x, 171, 20, 42, '#ba785c', '#91504a')
        r(x + 3, 174, 14, 32, '#aa664e')
      }
      for (let x of [98, 107]) r(x, 189, 2, 6, gold)
      box(78, 164, 52, 6, rose)
      wall(78, 166, 52, 54)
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
      text('STUDIO 12', 240, 76, ink, 13)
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
