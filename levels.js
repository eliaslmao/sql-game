// Economy: XP opens cases, coins are the common currency, WP (cash) are rare.
// Level L → L+1 costs a little more each time: 105 + 1.2 · L, rounded to 5.
import { chapterOf, chapters, ENDING, LAST } from './story.js'
export { chapterOf }
export const levelCost = (L) => Math.round((105 + 1.2 * L) / 5) * 5
const sums = [0]
for (let l = 1; l <= LAST; l++) sums[l] = sums[l - 1] + levelCost(l)
// Total XP needed before case n + 1 may start.
export const need = (n) => sums[Math.max(0, Math.min(LAST, n))]
export function migrate(w, count) {
  if (w.totalXP === undefined) {
    w.totalXP = need(count)
    w.practiced = true
  }
  w.runs ??= {}
  w.skills ??= {}
  w.coins ??= 0
  w.streak ??= 0
}
export const missing = (w, n) => Math.max(0, need(n) - w.totalXP)
export const ready = (w, n) =>
  n === 0 || n >= LAST || (!missing(w, n) && w.practiced)
export const level = (w, n) => Math.min(LAST, n + Number(ready(w, n)))
// XP inside the current level, for the progress bar.
export function levelProgress(w, n) {
  const lv = level(w, n)
  const max = levelCost(lv)
  return {
    lv,
    max,
    value: Math.max(0, Math.min(max, w.totalXP - need(lv - 1))),
  }
}
const tier = (w, keys) => keys.filter((k) => w.skills[k]).length
export const mainXP = (w, id = 1) =>
  (chapterOf(id) >= 3 ? 110 : 100) + (w.skills.fokus ? 10 : 0)
export const sideXP = (w, id) =>
  20 +
  2 * chapterOf(id) +
  [0, 3, 6, 10][tier(w, ['neugier1', 'neugier2', 'neugier3'])]
export const coinRate = (w) => 1 + 0.1 * tier(w, ['coin1', 'coin2', 'coin3'])
export function wpChance(w) {
  if (w.skills.overflow) return 1.2
  return [0.25, 0.35, 0.45, 0.6, 0.75, 0.9, 1][
    tier(w, ['wd1', 'wd2', 'wd3', 'wd4', 'wd5', 'wd6'])
  ]
}
export function rollWP(w, rng = Math.random) {
  const p = wpChance(w)
  return Math.floor(p) + Number(rng() < p - Math.floor(p))
}
// A coffee with espresso adds one chance for a bonus WP on the next solved task.
function espresso(w, rng) {
  const chance = w.espresso || 0
  w.espresso = 0
  return Number(chance > 0 && rng() < chance)
}
export const streakCap = (w) =>
  w.skills.serie2 ? 20 : w.skills.serie1 ? 10 : 0
// fast: at least 20 % of the time left. late: over the limit.
export function speedBonus(w, { fast, late }) {
  if (late || !fast) {
    w.streak = 0
    return 0
  }
  w.streak = (w.streak || 0) + 1
  return 10 + Math.min(streakCap(w), 2 * (w.streak - 1))
}
export function stepPay(w, timing) {
  const coins = Math.round((50 + speedBonus(w, timing)) * coinRate(w))
  w.coins += coins
  return coins
}
// share: part of the steps solved in time. Late steps earn no XP.
export function finishCase(w, id = 1, share = 1, rng = Math.random) {
  const xp = Math.round(mainXP(w, id) * share)
  const wp = 1 + espresso(w, rng)
  w.totalXP += xp
  w.cash += wp
  w.practiced = false
  return { xp, wp }
}
export function sidePay(w, id) {
  return { xp: sideXP(w, id), coins: Math.round(30 * coinRate(w)) }
}
// Side missions, role jobs and training all use this. xp: false for role jobs.
export function finishSide(
  w,
  key,
  {
    id = 1,
    late = false,
    fast = false,
    solution = false,
    faded = false,
    base = 30,
    xp: earnsXP = true,
    rng = Math.random,
  } = {},
) {
  const xp = earnsXP && !late ? sideXP(w, id) : 0
  const coins = Math.round((base + speedBonus(w, { fast, late })) * coinRate(w))
  const wp =
    (solution ? 0 : rollWP(w, rng) + (faded ? 2 : 0)) + espresso(w, rng)
  w.runs[key] = (w.runs[key] || 0) + 1
  w.totalXP += xp
  w.coins += coins
  w.cash += wp
  if (earnsXP) w.practiced = true
  return { xp, coins, wp }
}
export function goalText(w, n) {
  if (n >= LAST)
    return chapters.at(-1) === ENDING
      ? 'Akt III abgeschlossen'
      : 'Fortsetzung folgt'
  const gap = missing(w, n)
  if (!gap && !ready(w, n)) return 'Noch eine Nebenmission für Level ' + (n + 1)
  return gap
    ? 'Noch ' + gap + ' XP bis Level ' + (n + 1)
    : 'Level ' + (n + 1) + ' erreicht'
}
