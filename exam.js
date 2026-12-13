import { speaker } from './sound.js'
import { exam } from './campaign.js'
export function examination({
  state,
  save,
  show,
  panel,
  row,
  btn,
  esc,
  grade,
  schema,
  table,
  finish,
  review,
  close,
}) {
  let timer,
    grading = false
  const left = () =>
    Math.max(0, Math.ceil((state.exam.until - Date.now()) / 1000))
  function stop() {
    clearInterval(timer)
  }
  function start() {
    state.exam = {
      until: Date.now() + 45 * 60 * 1000,
      index: 0,
      answers: exam.map(() => ''),
      results: null,
    }
    save()
    open()
  }
  function brief() {
    panel(
      'Generalprobe · 45 Minuten',
      '<h1>Schichtleitung übernehmen</h1><p>Acht Aufgaben auf frischen Daten. Du darfst zwischen ihnen wechseln und deine Abfragen ausführen. Die Bewertung erfolgt gesammelt nach der Abgabe. Alle Entwürfe bleiben bei einem Neuladen erhalten.</p><p>Arbeite ohne Unterlagen, KI und Autovervollständigung. Die Zeit läuft auch weiter, wenn du den Browser schließt. Nach Ablauf wird automatisch abgegeben. Zum Abschluss müssen alle acht Aufgaben gelöst sein. Du kannst die Probe beliebig oft wiederholen.</p>' +
        row(
          btn('exam-start', '45 Minuten starten', true),
          btn('close', 'Später'),
        ),
    )
  }
  const running = () => !!state.exam && !state.exam.results
  function clock() {
    const time = left()
    const label = document.querySelector('#clock')
    if (label)
      label.textContent =
        Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0')
    if (time <= 0) submit()
  }
  function open() {
    if (!state.exam) return brief()
    if (state.exam.results) return report()
    if (!left()) return submit()
    const { index, answers } = state.exam
    const task = exam[index]
    show(
      'Generalprobe　·　<span id="clock"></span>',
      `<div class="grid"><div>
   <h2>Aufgabe ${index + 1} / 8 ${speaker(85, 'task' + index)}</h2><p>${esc(task.prompt)}</p>${schema(task, 0)}</div>
   <div><h3>Deine Lösungen</h3>${row(...answers.map((s, i) => btn('exam-task-' + i, i + 1 + (s.trim() ? ' •' : ''), i === index)))}
   <p><small>• Entwurf vorhanden　·　Oracle-Lernmodus</small></p>
   <textarea id="sql" spellcheck="false" autocomplete="off" autocorrect="off">${esc(answers[index])}</textarea>
   ${row(btn('exam-run', '▷ Ausführen'), index < 7 ? btn('exam-task-' + (index + 1), 'Weiter →') : '', btn('exam-confirm', 'Alle abgeben', true))}
   <div id="result" aria-live="polite"></div></div></div>`,
      true,
    )
    document.querySelector('.bar [data-a="close"]').remove()
    const field = document.querySelector('#sql')
    field.oninput = () => {
      if (!grading && left()) {
        answers[index] = field.value
        save()
      }
    }
    field.onkeydown = (e) => {
      if (e.ctrlKey && e.key === 'Enter') run()
    }
    stop()
    clock()
    if (!grading) timer = setInterval(clock, 500)
  }
  async function run() {
    const { index, answers } = state.exam
    const result = document.querySelector('#result')
    result.textContent = 'Wird ausgeführt …'
    const r = await grade({ task: exam[index], input: answers[index] })
    result.innerHTML = r.error
      ? '<div class="error">' + esc(r.error) + '</div>'
      : r.result
        ? table(r.result.columns, r.result.values)
        : 'Ausgeführt'
  }
  async function submit() {
    if (grading || !running()) return
    grading = true
    stop()
    const session = state.exam
    session.until = 0
    save()
    panel(
      'Generalprobe',
      '<h1>Deine Abgabe wird geprüft …</h1><progress id="checked" value="0" max="8"></progress>',
    )
    document.querySelector('.bar [data-a="close"]').remove()
    const results = []
    for (const [i, t] of exam.entries()) {
      const r = await grade({
        task: t,
        input: session.answers[i],
        submit: true,
      })
      results.push(r.ok ? '' : r.error || r.reason || 'Noch offen')
      document.querySelector('#checked').value = i + 1
    }
    session.results = results
    grading = false
    save()
    report()
  }
  function report() {
    const { answers, results } = state.exam
    const count = results.filter((s) => !s).length
    panel(
      'Auswertung · Generalprobe',
      '<h1>' +
        count +
        ' von 8 gelöst</h1><p>' +
        (count === 8
          ? 'Die Bühne gehört dir.'
          : 'Vergleiche die Lösungswege und übe die markierten Themen vor der nächsten Probe.') +
        '</p>' +
        row(
          count === 8
            ? btn('exam-finish', 'Zur letzten Mission', true)
            : btn('exam-start', 'Neue Probe starten'),
          btn('close', 'Zurück ins Büro'),
        ) +
        exam
          .map(
            (t, i) =>
              '<details ' +
              (results[i] ? 'open' : '') +
              '><summary>' +
              (results[i] ? '○' : '✓') +
              ' ' +
              (i + 1) +
              '. ' +
              esc(t.prompt) +
              '</summary><b>Dein Entwurf</b><pre>' +
              esc(answers[i] || 'Leer') +
              '</pre>' +
              (results[i]
                ? '<div class="error">' + esc(results[i]) + '</div>'
                : '') +
              '<b>Eine mögliche Lösung</b><pre>' +
              esc(t.answer) +
              '</pre>' +
              btn('exam-ref-' + t.review, 'SQL-' + t.review + ' wiederholen') +
              '</details>',
          )
          .join(''),
    )
  }
  document.addEventListener('click', (e) => {
    const action = e.target.closest('button')?.dataset.a
    if (!action?.startsWith('exam-')) return
    const [, cmd, id] = action.split('-')
    switch (cmd) {
      case 'start':
        start()
        break
      case 'run':
        run()
        break
      case 'task':
        state.exam.index = +id
        save()
        open()
        break
      case 'confirm':
        document.querySelector('#result').innerHTML =
          '<div class="notice">Jetzt alle acht Lösungen endgültig abgeben? ' +
          row(
            btn('exam-submit', 'Ja, abgeben', true),
            btn('exam-task-' + state.exam.index, 'Weiterarbeiten'),
          ) +
          '</div>'
        break
      case 'submit':
        submit()
        break
      case 'ref':
        review(+id, report)
        break
      case 'finish':
        if (state.exam.results.every((x) => !x)) finish()
        break
    }
  })
  return { open, running, brief, report }
}
