// Errand chains in the game: dialogues at each stop, the query window,
// the printer, the bag and the hint above the footer.
import {
  chains,
  chainActor,
  radioActor,
  places,
  people,
  items,
  active,
  stepAt,
  target,
  complete,
  memory,
  bag,
  carrying,
  held,
  finished,
} from './chains.js'
import { attach } from './autocomplete.js'
import { recording, readLine } from './sound.js'
import { setup } from './seeds.js'
import { portrait, face } from './office.js'

const pixel = (w, h, body) =>
  '<svg viewBox="0 0 ' +
  w +
  ' ' +
  h +
  '" aria-hidden="true" shape-rendering="crispEdges">' +
  body +
  '</svg>'
export const icons = {
  bag: pixel(
    16,
    16,
    '<path fill="#302745" d="M5 1h6v1h1v3h3v10H1V5h3V2h1zm1 1v3h4V2z"/><path fill="#c98a4b" d="M2 6h12v8H2z"/><path fill="#e8b36a" d="M2 6h12v2H2z"/><path fill="#302745" d="M7 9h2v2H7z"/><path fill="#ffd472" d="M7 9h1v1H7z"/>',
  ),
  liste: pixel(
    14,
    16,
    '<path fill="#302745" d="M1 0h9l3 3v13H1z"/><path fill="#fffaf0" d="M2 1h7v3h3v11H2z"/><path fill="#d8cfbf" d="M10 1l2 2h-2z"/><path fill="#7a6f93" d="M3 5h7v1H3zm0 2h8v1H3zm0 2h6v1H3zm0 2h8v1H3zm0 2h5v1H3z"/>',
  ),
  aepfel: pixel(
    16,
    14,
    '<path fill="#302745" d="M3 3h4v1h1v1h1V4h1V3h3v1h1v5h-1v2h-1v1H9v1H7v-1H5v-1H4V9H3z"/><path fill="#ec555f" d="M4 4h3v1h2V4h3v4h-1v2H9v1H7v-1H5V8H4z"/><path fill="#ff9aa0" d="M5 5h1v2H5z"/><path fill="#438462" d="M8 0h1v3H8zm1 0h3v1H9z"/>',
  ),
  marker: pixel(
    16,
    16,
    '<path fill="#302745" d="M2 3h9v4H2zm9 1h3v2h-3zM2 9h9v4H2zm9 1h3v2h-3z"/><path fill="#438462" d="M3 4h6v2H3z"/><path fill="#9dcf5a" d="M12 5h1v1h-1z"/><path fill="#4a4458" d="M3 10h6v2H3z"/><path fill="#fffaf0" d="M9 4h1v2H9zm0 6h1v2H9z"/><path fill="#87789f" d="M12 11h1v1h-1z"/>',
  ),
  // A festival pass on a lanyard with a golden number one.
  pass: pixel(
    14,
    16,
    '<path fill="#302745" d="M5 0h4v1h1v3h3v12H1V4h3V1h1zm1 1v3h2V1z"/><path fill="#e3c25b" d="M2 5h10v10H2z"/><path fill="#fffaf0" d="M3 6h8v3H3z"/><path fill="#7a6f93" d="M4 7h6v1H4z"/><path fill="#302745" d="M6 10h2v4H6zm-1 0h1v1H5z"/><path fill="#ffd472" d="M6 0h2v1H6z"/>',
  ),
  stick: pixel(
    16,
    16,
    '<path fill="#302745" d="M4 0h8v5h2v10H2V5h2z"/><path fill="#dedfeb" d="M5 1h6v5H5z"/><path fill="#302745" d="M6 2h1v2H6zm3 0h1v2H9z"/><path fill="#73d5c0" d="M3 6h10v8H3z"/><path fill="#fff1c7" d="M5 8h6v2H5z"/>',
  ),
  // A cinema ticket with a torn edge and a row number.
  ticket: pixel(
    16,
    12,
    '<path fill="#302745" d="M0 1h16v10H0z"/><path fill="#6fb3a8" d="M1 2h14v8H1z"/><path fill="#fffaf0" d="M3 3h6v2H3zm0 3h4v1H3z"/><path fill="#302745" d="M11 2h1v1h-1zm0 2h1v1h-1zm0 2h1v1h-1zm0 2h1v1h-1z"/><path fill="#ffd472" d="M13 4h1v3h-1z"/>',
  ),
  presseliste: pixel(
    14,
    16,
    '<path fill="#302745" d="M1 0h12v16H1z"/><path fill="#fffaf0" d="M2 1h10v14H2z"/><path fill="#415da1" d="M3 2h8v3H3zM3 7h7v1H3zM3 9h6v1H3zM3 13h8v1H3z"/>',
  ),
  mappe: pixel(
    16,
    16,
    '<path fill="#302745" d="M0 1h6v2h10v12H0z"/><path fill="#6ba2e3" d="M1 4h14v10H1z"/><path fill="#fffaf0" d="M4 5h9v8H4z"/><path fill="#415da1" d="M5 6h7v2H5zm0 5h3v1H5zm3-1h2v1H8zm2 1h2v1h-2z"/>',
  ),
  // A delivery note with a list of parts.
  lieferschein: pixel(
    14,
    16,
    '<path fill="#302745" d="M1 0h12v16H1z"/><path fill="#fff4c9" d="M2 1h10v14H2z"/><path fill="#c98a4b" d="M3 2h8v2H3z"/><path fill="#7a6f93" d="M3 6h7v1H3zm0 2h5v1H3zm0 2h7v1H3z"/>',
  ),
  // The same note with Ari's signature in red.
  unterschrift: pixel(
    14,
    16,
    '<path fill="#302745" d="M1 0h12v16H1z"/><path fill="#fff4c9" d="M2 1h10v14H2z"/><path fill="#c98a4b" d="M3 2h8v2H3z"/><path fill="#7a6f93" d="M3 6h7v1H3zm0 2h5v1H3z"/><path fill="#ec555f" d="M3 12h2v-1h1v1h2v-1h1v1h2v1H3z"/>',
  ),
  // Chapter 18: the temperature sensor for Hanne's cold room.
  sensor: pixel(
    14,
    16,
    '<path fill="#302745" d="M4 0h6v11h2v5H2v-5h2z"/><path fill="#d9dbe8" d="M5 1h4v10H5z"/><path fill="#ec555f" d="M6 6h2v7H6z"/><path fill="#ff9aa0" d="M6 6h1v2H6z"/><path fill="#6fe4d2" d="M3 12h8v3H3z"/><path fill="#302745" d="M7 2h2v1H7zm0 2h2v1H7z"/>',
  ),
  // The printed curve of the night in the cold room.
  kurve: pixel(
    14,
    16,
    '<path fill="#302745" d="M1 0h9l3 3v13H1z"/><path fill="#fffaf0" d="M2 1h7v3h3v11H2z"/><path fill="#d8cfbf" d="M10 1l2 2h-2z"/><path fill="#c9c4d6" d="M3 6h8v1H3z"/><path fill="#438462" d="M3 12h2v1H3zm2-1h2v1H5zm2-2h1v2H7zm1-2h1v2H8zm1 1h2v1H9z"/><path fill="#ec555f" d="M3 8h8v1H3z" opacity=".5"/>',
  ),
  // The new monitor in the tech room with curves.
  monitor: pixel(
    16,
    16,
    '<path fill="#302745" d="M0 2h16v10H0zm6 10h4v2h2v2H4v-2h2z"/><path fill="#1f2a3a" d="M1 3h14v8H1z"/><path fill="#6fe4d2" d="M2 9h2V8h2V6h2v1h2V5h2v2h2v1h-2v1h-2V7H8v1H6v2H2z"/><path fill="#ec555f" d="M2 4h12v1H2z" opacity=".6"/>',
  ),
  terminal: pixel(
    16,
    16,
    '<path fill="#302745" d="M1 1h14v10H1zm5 10h4v2h3v2H3v-2h3z"/><path fill="#2f4a5a" d="M2 2h12v8H2z"/><path fill="#6fe4d2" d="M3 3h5v1H3zm0 2h8v1H3zm0 2h6v1H3z"/><path fill="#87789f" d="M4 14h8v1H4z"/>',
  ),
}

export function courier({
  w,
  save,
  refresh,
  show,
  panel,
  close,
  row,
  btn,
  esc,
  grade,
  schema,
  table,
  talkBox,
  solved,
  cue,
  gain,
}) {
  let printedAt = -1e9
  const faceOf = (who) =>
    people[who] ? portrait(4, people[who].hair, people[who].coat) : face(who)
  const roleOf = (who) =>
    people[who]?.role ??
    { Nika: 'Technik', Juna: 'Empfang', Ari: 'Finanzen' }[who] ??
    ''
  const say = (who, text, extra = {}) =>
    talkBox.open({
      name: who,
      role: roleOf(who),
      face: faceOf(who),
      text,
      voice: recording(chainActor(who), text),
      ...extra,
    })
  const commit = () => {
    save()
    refresh()
  }

  // A stop on the map. Returns true when the errand handled the visit.
  // `more` adds the place's own choices, e.g. the shift at the fruit stand.
  function visit(place, more = []) {
    const now = stepAt(w, solved(), place)
    if (!now) {
      if (place === 'Drucker') {
        say(
          'Drucker',
          'Das Fach ist leer und die Lampe leuchtet grün. Gerade wartet nichts auf den Druck.',
          { face: icons.liste },
        )
        return true
      }
      if (place === 'Tarek' || place === 'Ida') {
        say(place, memory(w, place) ?? people[place].hello)
        return true
      }
      if (place === 'Sam') {
        say('Sam', memory(w, 'Sam') ?? people.Sam.hello)
        return true
      }
      if (place === 'Monitor') {
        say(
          'Monitor im Technikraum',
          'Zwei Kurven laufen über den Bildschirm: Kühlraum und Lager am Markt. Eine rote Linie markiert acht Grad. Darunter steht klein: Telegraf · InfluxDB · Grafana.',
          { face: icons.monitor },
        )
        return true
      }
      if (place === 'Terminal') {
        say(
          'Buchungsterminal',
          'Auf dem Bildschirm stehen Tareks Tabellen: film, saal, saalwart, vorstellung, gast, ticket und die Gästegruppen. Jede Zeile hat einen Schlüssel, jeder Verweis ein Ziel.',
          { face: icons.terminal },
        )
        return true
      }
      return false
    }
    const { step } = now
    if (step.kind === 'talk')
      say(step.who, step.text, {
        choices: [
          [
            step.accept,
            () => {
              complete(w, solved())
              commit()
              // Go straight to the query only when it waits at this place.
              if (stepAt(w, solved(), place)) query()
            },
          ],
          ['Gerade nicht', 'close'],
        ],
      })
    else if (step.kind === 'sql')
      say(step.who, step.text, {
        choices: [
          ['Abfrage schreiben', () => query()],
          ...more,
          ['Später', 'close'],
        ],
      })
    else if (step.kind === 'print' || step.kind === 'take') {
      complete(w, solved())
      commit()
      if (step.kind === 'print') {
        printedAt = performance.now()
        cue('print')
      } else cue('item')
      say(step.who ?? 'Drucker', step.text, {
        face: icons[step.gives] ?? icons.liste,
        onEnd: () => gained(step.gives),
      })
    } else if (step.kind === 'give') {
      if (!carrying(w, step.takes)) {
        say(
          step.who,
          'Hast du ' + items[step.takes].name + ' dabei? Ich warte hier.',
        )
        return true
      }
      const out = complete(w, solved())
      commit()
      cue('item')
      say(step.who, step.text, {
        onEnd: out?.reward ? () => reward(now.chain) : undefined,
      })
    }
    return true
  }

  // Short note when something lands in the bag.
  function gained(item) {
    const box = document.querySelector('#errand')
    if (!box || !item) return
    box.classList.remove('new')
    void box.offsetWidth
    box.classList.add('new')
  }

  function reward(chain) {
    gain(chain.reward)
    const [who, ...place] = (chain.from ?? 'Nika über Funk').split(' ')
    talkBox.open({
      name: who,
      role: place.join(' '),
      face: faceOf(who),
      text: chain.radio,
      voice: recording(radioActor(chain), chain.radio),
    })
  }

  // The query window for a step, in the style of the role jobs.
  function query() {
    const now = active(w, solved())
    if (!now || now.step.kind !== 'sql') return
    const { chain, index, step } = now
    const t = step.task
    const key = 'errand-' + chain.id + '-' + index
    const [question, tip] = t.hint.split('?')
    show(
      'Botengang · ' + chain.title,
      '<div class="grid"><div><span class="tag">' +
        esc(step.who) +
        ' · Schritt ' +
        (index + 1) +
        ' von ' +
        chain.steps.length +
        '</span><h2>' +
        readLine(t.prompt, chainActor(step.who)) +
        esc(t.prompt) +
        '</h2><p>' +
        esc(t.lesson) +
        '</p><details><summary>Tipp</summary><p>' +
        esc(question) +
        '?' +
        esc(tip || '') +
        '</p></details>' +
        schema(t, 0) +
        '</div><div><h3>' +
        (t.influx
          ? 'InfluxDB-Konsole'
          : t.mongo
            ? 'MongoDB-Konsole'
            : 'SQL-Editor') +
        '</h3><textarea id="sql" spellcheck="false" autocorrect="off" autocomplete="off" placeholder="' +
        (t.influx
          ? 'SELECT … FROM temperatur'
          : t.mongo
            ? 'db.feedback.find({ … })'
            : 'Schreibe hier deine Abfrage …') +
        '">' +
        esc(w.draft[key] || '') +
        '</textarea><small class="dim">Kein Zeitlimit · ' +
        (t.influx || t.mongo ? 'Simulation im Browser · ' : '') +
        'Die Abgabe prüft auch einen zweiten Datensatz.</small>' +
        row(
          btn('errand-turn', 'Abgeben ✓', true),
          btn('errand-try', '▷ Testen'),
        ) +
        '<div id="result" aria-live="polite"></div></div></div>',
      true,
    )
    const input = document.querySelector('#sql')
    input.oninput = () => {
      w.draft[key] = input.value
      save()
    }
    input.onkeydown = (e) => {
      if (e.ctrlKey && e.key === 'Enter') check(false)
    }
    attach(input, w, t, setup(0))
    input.focus({ preventScroll: true })
    let seq = 0
    async function check(submit) {
      const stamp = ++seq
      const out = document.querySelector('#result')
      out.textContent = 'Prüfe …'
      const res = await grade({
        task: t,
        input: input.value,
        submit,
        variant: 0,
      })
      if (!input.isConnected || stamp !== seq) return
      const result = res.result
        ? table(res.result.columns, res.result.values)
        : ''
      if (!res.ok || !submit) {
        if (submit) cue('retry')
        out.innerHTML =
          (res.error
            ? '<div class="error"><b>' +
              (t.influx || t.mongo ? 'Konsole' : 'SQL-Fehler') +
              '</b> · ' +
              esc(res.error) +
              '</div>'
            : !res.ok
              ? '<div class="error"><b>Noch nicht gelöst</b> · ' +
                esc(res.reason || 'Vergleiche dein Ergebnis mit dem Auftrag.') +
                '</div>'
              : '<div class="ok">Ausgeführt · Bereit zur Abgabe</div>') + result
        return
      }
      delete w.draft[key]
      complete(w, solved(), { result: res.result })
      commit()
      cue('pass')
      close()
      say(step.who, step.done, {
        onEnd: step.gives ? () => gained(step.gives) : undefined,
      })
      if (step.gives) cue('item')
    }
    query.check = check
  }

  // The bag: a fixed grid of slots. A click on an item shows its note and
  // takes it in the hand, a second click puts it back.
  const SLOTS = 12
  let picked = 0
  function bagPanel() {
    const now = active(w, solved())
    const list = bag(w)
    const past = chains.filter((c) => finished(w, c.id))
    picked = Math.min(picked, Math.max(0, list.length - 1))
    panel(
      'Tasche',
      (now
        ? '<div class="notice errandgoal"><b>Botengang · ' +
          esc(now.chain.title) +
          '</b><p>' +
          readLine(now.step.goal) +
          esc(now.step.goal) +
          '</p></div>'
        : '') +
        '<div class="slots">' +
        Array.from({ length: Math.max(SLOTS, list.length) }, (_, i) => {
          const x = list[i]
          if (!x) return '<span class="slot" aria-hidden="true"></span>'
          const name = esc(items[x.item].name)
          return (
            '<button class="slot" data-slot="' +
            i +
            '" title="' +
            name +
            '" aria-label="' +
            name +
            '">' +
            (icons[x.item] ?? icons.liste) +
            '</button>'
          )
        }).join('') +
        '</div><div id="bagnote" aria-live="polite"></div>' +
        (past.length
          ? '<details class="errandlog"><summary>Erledigte Botengänge · ' +
            past.length +
            '</summary>' +
            past
              .map(
                (c) =>
                  '<details><summary>' +
                  esc(c.title) +
                  '</summary>' +
                  Object.entries(c.memory)
                    .map(
                      ([name, line]) =>
                        '<p>' +
                        readLine(line, chainActor(name)) +
                        '<b>' +
                        esc(name) +
                        ':</b> ' +
                        esc(line) +
                        '</p>',
                    )
                    .join('') +
                  '</details>',
              )
              .join('') +
            '</details>'
          : ''),
    )
    const slots = [...document.querySelectorAll('[data-slot]')]
    const pick = (i) => {
      picked = i
      const x = list[i]
      const inHand = held(w) === x.item
      for (const [j, slot] of slots.entries()) {
        slot.classList.toggle('shown', i === j)
        slot.setAttribute('aria-pressed', String(list[j].item === held(w)))
      }
      document.querySelector('#bagnote').innerHTML =
        '<h2>' +
        esc(items[x.item].name) +
        '</h2><p>' +
        esc(items[x.item].note) +
        '</p><p class="dim">' +
        (inHand
          ? 'Du hältst das in der Hand. Ein Klick steckt es zurück.'
          : 'Ein Klick auf den Gegenstand nimmt ihn in die Hand.') +
        '</p>' +
        (x.result
          ? '<div class="printout">' +
            table(x.result.columns, x.result.values) +
            '</div>'
          : '')
    }
    for (const [i, slot] of slots.entries())
      slot.onclick = () => {
        w.held = held(w) === list[i].item ? null : list[i].item
        save()
        pick(i)
      }
    if (list.length) pick(picked)
  }

  // Bag button and the current errand above the footer.
  function hud() {
    const list = bag(w)
    const now = active(w, solved())
    const button = document.querySelector('#bag')
    if (button) {
      button.innerHTML =
        icons.bag + (list.length ? '<i>' + list.length + '</i>' : '')
      const label =
        'Tasche' +
        (list.length
          ? ' · ' +
            list.length +
            (list.length > 1 ? ' Gegenstände' : ' Gegenstand')
          : ' · leer')
      button.title = label
      button.setAttribute('aria-label', label)
    }
    const pill = document.querySelector('#errand')
    if (pill) {
      pill.hidden = !now
      if (now)
        pill.innerHTML =
          '<b>✉ ' +
          esc(now.chain.title) +
          '</b><span>' +
          esc(now.step.goal) +
          '</span>'
    }
  }

  // What the office canvas needs to draw markers and props.
  function view() {
    const now = active(w, solved())
    return {
      ...(target(w, solved()) || {}),
      down: now?.chain.id === 'funkstille',
      held: held(w),
      done: Object.fromEntries(chains.map((c) => [c.id, finished(w, c.id)])),
      printedAt,
    }
  }

  document.addEventListener('click', (e) => {
    const action = e.target.closest('[data-a]')?.dataset.a
    if (action === 'bag') bagPanel()
    if (action === 'errand-turn') query.check?.(true)
    if (action === 'errand-try') query.check?.(false)
  })
  return { visit, view, hud, bagPanel, places }
}
