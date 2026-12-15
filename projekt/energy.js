import { tier } from './skills.js'
// Energy is counted in minutes of play. Sleeping at home refills it.
export const SLEEP = 5 * 60000
export const COFFEE = 15
export const maxEnergy = (w) =>
  30 + 15 * tier(w, ['kon1', 'kon2', 'kon3', 'kon4'])
export const cupSize = (w) =>
  w.skills.brew2 ? 20 : w.skills.brew1 ? 15 : 10
export const cupLimit = (w) =>
  w.skills.refill2 ? 4 : w.skills.refill1 ? 3 : 2
export function initEnergy(w) {
  if (!Number.isFinite(w.energy)) w.energy = maxEnergy(w)
  w.cups ??= 0
}
export const tired = (w) => w.energy <= 0
export function spend(w, minutes) {
  w.energy = Math.max(0, Math.min(maxEnergy(w), w.energy - minutes))
}
export function walkSpeed(w, sprint) {
  let s = w.skills.stride ? 1.2 : w.skills.shoes ? 1 : 0.8
  if (sprint && w.skills.sprint) s *= 1.5
  if (tired(w)) s *= 0.5
  return s
}
// Walking costs one extra minute of energy per 30 seconds on the move.
export function walkCost(w, seconds, sprint) {
  let c = seconds / 30
  if (sprint && w.skills.sprint && !w.skills.light) c *= 2
  if (w.skills.endure) c /= 2
  return c
}
export function drink(w) {
  if (!w.skills.coffee)
    return 'Die Kaffeemaschine kannst du im Skilltree freischalten.'
  if (w.cups >= cupLimit(w))
    return 'Für heute ist die Kanne leer. Nach dem Schlafen gibt es wieder Kaffee.'
  if (w.coins < COFFEE) return 'Ein Kaffee kostet ' + COFFEE + ' Münzen.'
  if (w.energy >= maxEnergy(w)) return 'Du bist hellwach. Heb dir den Kaffee auf.'
  w.coins -= COFFEE
  w.cups++
  w.energy = Math.min(maxEnergy(w), w.energy + cupSize(w))
  w.espresso = w.skills.espresso2 ? 0.2 : w.skills.espresso1 ? 0.1 : 0
  return ''
}
export function startSleep(w, now = Date.now()) {
  w.sleepFrom = w.energy
  w.sleepStart = now
  w.sleepUntil = now + SLEEP
}
export const sleeping = (w) => !!w.sleepUntil
export const sleepLeft = (w, now = Date.now()) =>
  Math.max(0, (w.sleepUntil || now) - now)
// Wakes up early with a partial refill, or fully rested after five minutes.
export function wake(w, now = Date.now()) {
  const t = Math.max(0, Math.min(1, (now - w.sleepStart) / SLEEP))
  const max = maxEnergy(w)
  w.energy = Math.max(w.energy, w.sleepFrom + (max - w.sleepFrom) * t)
  if (t >= 1) {
    w.energy = max
    w.cups = 0
  }
  delete w.sleepUntil
  delete w.sleepStart
  delete w.sleepFrom
  return t >= 1
}
