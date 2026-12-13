// Spaced repetition by calendar day. A solved topic fades after 1, 3, 7, 14
// and then every 30 days. Practising a faded topic brings 2 extra WP.
export const gaps = [1, 3, 7, 14, 30]
export const today = (now = new Date()) =>
  Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000)
export function learn(w, id, day = today()) {
  w.memory ??= {}
  if (!w.memory[id]) w.memory[id] = { at: day, stage: 0 }
}
export function faded(w, id, day = today()) {
  const m = w.memory?.[id]
  return !!m && day - m.at >= gaps[Math.min(m.stage, gaps.length - 1)]
}
// Returns true when a faded topic was refreshed.
export function practise(w, id, day = today()) {
  if (!faded(w, id, day)) return false
  const m = w.memory[id]
  m.stage = Math.min(gaps.length - 1, m.stage + 1)
  m.at = day
  return true
}
export const fadedTopics = (w, ids, day = today()) =>
  ids.filter((id) => faded(w, id, day))
