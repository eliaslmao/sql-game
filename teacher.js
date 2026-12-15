import { glossary, replies, teacherTips } from './teacher-lines.js'
import { readLine, stopVoice } from './sound.js'

function message(line, material, esc) {
  return (
    '<p>' +
    readLine(line, 5) +
    esc(line) +
    (material ? '<span class="material">' + esc(material) + '</span>' : '') +
    '</p>'
  )
}
// Messages per task: the phone memory grows in the skilltree.
export const quota = (w) =>
  !w.skills.phone
    ? 0
    : w.skills.mem8
      ? 8
      : w.skills.mem5
        ? 5
        : w.skills.mem3
          ? 3
          : 1
export function teacher({ w, panel, btn, row, esc, save, returnTo }) {
  return (t, draft, key, resume) => {
    returnTo(resume)
    const log = (w.chat[key] ??= [])
    const topic = /^(?:side|r)?(\d+)/.exec(key)
    const intro = topic
      ? teacherTips[+topic[1] - 1]
      : key === 'jobtraining'
        ? replies.training
        : replies.practice
    const topics = [
      'Erklär mir die Aufgabe',
      'Wie fange ich an?',
      'Beispiel',
      'Prüfe meinen Entwurf',
    ]
    panel(
      'Handy · Herr Kern',
      '<small>Offline-Lernhilfe · Antworten aus dem Kursmaterial des Spiels · <b id="quota"></b></small><div class="chat" id="chat"></div>' +
        row(...topics.map((s, i) => btn('ask-' + i, s))) +
        '<form class="row"><input aria-label="Nachricht" maxlength="400" placeholder="Was heißt WHERE?" required><button class="primary">Senden</button></form>' +
        btn('close', 'Zurück zur Aufgabe'),
    )
    const el = document.querySelector('#chat')
    function render() {
      const left = Math.max(0, quota(w) - log.length)
      el.innerHTML =
        message(intro, t.lesson, esc) +
        log
          .map(
            ([q, a, material]) =>
              '<p class="mine">' + esc(q) + '</p>' + message(a, material, esc),
          )
          .join('') +
        (left
          ? ''
          : '<p class="dim">Der Handyspeicher ist voll. Mehr Nachrichten pro Aufgabe gibt es im Skilltree unter Hilfe.</p>')
      document.querySelector('#quota').textContent =
        left + ' von ' + quota(w) + ' Nachrichten frei'
      for (const b of document.querySelectorAll(
        'dialog [data-a^=ask-], dialog form button, dialog form input',
      ))
        b.disabled = !left
      el.scrollTop = el.scrollHeight
    }
    function ask(q) {
      const text = q.trim()
      if (!text || log.length >= quota(w)) return
      stopVoice()
      let a = glossary.find(([re]) => re.test(text))?.[1]
      let material = ''
      if (key === '1-0' && /aufgabe|anfang|fange|schritt/i.test(text))
        a = replies.first
      else if (/beispiel|example/i.test(text)) {
        a = replies.example
        material = t.example + '\n' + t.lesson
      } else if (/entwurf|falsch|fehler|warum geht/i.test(text)) {
        if (!draft.trim()) {
          a = replies.blank
          material = t.hint
        } else if (/=\s*null/i.test(draft)) a = glossary[0][1]
        else if (/select/i.test(draft) && !/\bfrom\b/i.test(draft))
          a = replies.missingTable
        else if ((draft.match(/'/g) || []).length % 2) a = replies.quote
        else {
          a = replies.check
          material = t.hint
        }
      } else if (/anfang|fange|schritt|aufgabe|tipp/i.test(text)) {
        a = t.choices || t.form ? replies.compare : replies.steps
        material =
          '1. ' +
          t.prompt +
          '\n2. ' +
          (t.tables.length
            ? 'Schau dir zuerst diese Tabelle an: ' + t.tables[0] + '. '
            : '') +
          t.hint +
          '\n3. ' +
          (t.choices || t.form
            ? 'Vergleiche die Möglichkeiten.'
            : 'Probiere deinen Entwurf und prüfe das Ergebnis.')
      } else if (!a) {
        a = replies.fallback
        material = t.lesson
      }
      log.push([text, a, material])
      if (log.length > 12) log.shift()
      save()
      render()
    }
    const form = document.querySelector('dialog form')
    form.onsubmit = (e) => {
      e.preventDefault()
      ask(form.elements[0].value)
      form.reset()
    }
    topics.forEach(
      (s, i) =>
        (document.querySelector('[data-a=ask-' + i + ']').onclick = () =>
          ask(s)),
    )
    render()
  }
}
