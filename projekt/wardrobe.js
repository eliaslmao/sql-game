// Cosmetics for coins. They change only the look, never the game.
export const items = [
  ['rosa', 'coat', 'Rosa Jacke', 0, '#f88794'],
  ['mint', 'coat', 'Mintjacke', 120, '#88deaf'],
  ['blau', 'coat', 'Blaue Jacke', 120, '#7fb4ff'],
  ['gold', 'coat', 'Goldjacke', 250, '#ffd472'],
  ['violett', 'coat', 'Violette Jacke', 250, '#b89cff'],
  ['nacht', 'coat', 'Nachtjacke', 400, '#4b4470'],
  ['kappe', 'hat', 'Nur die Kappe', 0, null],
  ['muetze', 'hat', 'Strickmütze', 200, '#6fe4d2'],
  ['hoerer', 'hat', 'Kopfhörer', 350, '#ffd472'],
  ['zylinder', 'hat', 'Zylinder', 450, '#302745'],
  ['krone', 'hat', 'Krone', 1500, '#ffd472'],
  ['ohne', 'pet', 'Kein Haustier', 0, null],
  ['vogel', 'pet', 'Spatz', 600, '#c98f62'],
  ['katze', 'pet', 'Katze', 800, '#f2a65e'],
  ['hund', 'pet', 'Hund', 800, '#a77a55'],
]
export const item = (k) => items.find((i) => i[0] === k)
export function dress(w) {
  w.outfit ??= { coat: 'rosa', hat: 'kappe', pet: 'ohne' }
  w.closet ??= { rosa: true, kappe: true, ohne: true }
  return w.outfit
}
export function buyItem(w, k) {
  const it = item(k)
  dress(w)
  if (!it) return false
  if (!w.closet[k]) {
    if (w.coins < it[3]) return false
    w.coins -= it[3]
    w.closet[k] = true
  }
  w.outfit[it[1]] = k
  return true
}
// Pixel maps for pets, drawn at their feet. Letters pick colors.
export const petArt = {
  katze: ['#.....#.', '##...##.', '#B#B##..', '#######.', '.#####.#', '.#.#.#.#'],
  hund: ['##......', '#B##....', '####....', '.######.', '.#######', '.#.#..#.'],
  vogel: ['..##..', '.#B##.', '######', '.####.', '..#.#.'],
}
