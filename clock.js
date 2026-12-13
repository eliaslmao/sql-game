import { tier } from './skills.js'
// Time limit = expert time · chapter factor · time skills.
// Without skills chapter 10 leaves 1.4 × the expert time, with all of them 3.5 ×.
export const factors = [4.0, 3.5, 3.0, 2.6, 2.3, 2.0, 1.8, 1.6, 1.5, 1.4]
export const tokens = (s) =>
  (String(s).match(/'[^']*'|[A-Za-z_][\w.]*|\d+(?:\.\d+)?|[^\s\w]/g) || [])
    .length
export function expertTime(task) {
  if (task.choices) return 30 + String(task.prompt).length / 12
  if (task.recall) return 300
  if (task.trace) return 60 + task.trace.length * 10
  return 30 + 2 * tokens(task.answer)
}
export const timeBonus = (w) =>
  1 + 0.2 * tier(w, ['time1', 'time2', 'time3', 'time4', 'time5'])
export function limitFor(task, chapter, w) {
  const c = Math.max(1, Math.min(10, chapter))
  return Math.round(expertTime(task) * factors[c - 1] * timeBonus(w))
}
export const freezeLength = (w) =>
  w.skills.freeze2 ? 20 : w.skills.freeze1 ? 10 : 0
export const freezeCharges = (w) =>
  w.skills.freeze3 ? 2 : w.skills.freeze1 ? 1 : 0
export const flowRate = (w, typing) => (w.skills.flow && typing ? 0.75 : 1)
export const mmss = (s) => {
  const t = Math.max(0, Math.ceil(s))
  return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')
}
// fast: at least 20 % of the limit left. late: the limit has passed.
export const timing = (c) => ({
  late: !!c && c.used > c.limit,
  fast: !!c && c.used <= c.limit * 0.8,
})
