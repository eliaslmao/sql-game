import { siteOf } from './district.js'
import { requestFor } from './requests.js'
import { missions, cast } from './campaign.js'
import { coin, gem } from './coin.js'
import { theme, stations, colors, sideTasks } from './errands.js'
import {
  level,
  goalText,
  levelProgress,
  ready,
  sidePay,
  finishSide,
} from './levels.js'
import { bugTask } from './bugs.js'
import { faded, practise } from './memory.js'
import { tired } from './energy.js'
import {
  branchOf,
  nextJob,
  nextDrill,
  doneJobs,
  contract,
  drill,
  heroes,
  DRILLS,
} from './loop.js'

export const practiceKey = (n, k) => 'side' + n + '_' + k
// All side tasks of a topic: two variants, the case steps and maybe a colleague.
export function topicTasks(n) {
  const list = sideTasks(n).map((t, k) => [k, t])
  const bug = bugTask(n)
  if (bug) list.push(['bug', bug])
  return list
}
// Each side task counts once. What is left to do, and what the food truck
// serves again: finished tasks, and for a faded topic also its case steps.
export const openTasks = (w, n) =>
  topicTasks(n).filter(([k]) => !w.runs[practiceKey(n, k)])
export const againTasks = (w, n) =>
  topicTasks(n).filter(
    ([k, t]) =>
      w.runs[practiceKey(n, k)] || (faded(w, n) && t.source !== undefined),
  )
export function quests({
  state,
  w,
  completed,
  current,
  panel,
  row,
  btn,
  esc,
  briefing,
  work,
  save,
  refresh,
  tiredPanel,
  clock,
  offer,
  found,
  close,
  reward,
  compare,
}) {
  const canStart = () => ready(w, completed())
  const here = (site) => siteOf(w.scene) === site
  const topicsAt = (site) =>
    missions.filter((x) => state.done[x.id] && theme(x.id).site === site)
  const openAt = (site) =>
    topicsAt(site).filter((x) => openTasks(w, x.id).length)
  // Where something is left to do, by scene. Drives all blue stars.
  function open() {
    const desk = [0, 1, 2, 3, 4].map((scene) => {
      const site = siteOf(scene)
      return (
        site >= 0 &&
        (openAt(site).length > 0 ||
          (scene !== 4 && nextJob(w, branchOf(scene)) !== undefined))
      )
    })
    const stand = nextJob(w, 1) !== undefined,
      training = nextDrill(w) !== undefined
    return {
      desk,
      stand,
      training,
      scene: desk.map((x, i) => x || (i === 4 && (stand || training))),
    }
  }
  // Nothing left here: say where the next work is.
  function elsewhere() {
    const places = stations
      .map((name, i) => [name, openAt(i).length, i])
      .filter(([, count, i]) => count && !here(i))
      .map(([name, count]) => name + ' (' + count + ')')
    return (
      (places.length
        ? '<p><b>Neue Nebenmissionen:</b> ' + places.join(', ') + '</p>'
        : '') +
      '<p class="dim">Erledigte und verblasste Aufträge gibt es am Foodtruck auf dem Kinoplatz noch einmal.</p>'
    )
  }
  const progress = () => {
    const n = completed(),
      lv = level(w, n)
    return (
      '<div class="xpstrip"><b>Level ' +
      lv +
      ' · ' +
      w.totalXP +
      ' XP</b><span>' +
      goalText(w, n) +
      '</span></div>'
    )
  }
  // Without fast travel the player walks there. The ! marks the way.
  function walk(site, what) {
    panel(
      'Unterwegs',
      '<h2>' +
        esc(what) +
        ' wartet in ' +
        stations[site] +
        '</h2><p>Geh zu Fuß hin: Auf dem Kinoplatz zeigt das gelbe Ausrufezeichen den nächsten Fall. Blaue Sterne markieren Nebenaufträge. Durch die gestreiften Stände kommst du in die Markthalle.</p>' +
        row(btn('map', 'Karte ansehen'), btn('close', 'Los geht’s', true)),
    )
  }
  function next() {
    const m = current()
    if (!m || !canStart()) return board()
    const site = theme(m.id).site
    if (!here(site)) return walk(site, 'Der nächste Fall')
    if (state.accepted) work(m)
    else briefing(m)
  }
  function footer() {
    const m = current(),
      n = completed(),
      bar = levelProgress(w, n)
    document.querySelector('#level').innerHTML =
      'Level ' +
      bar.lv +
      ' <progress max="' +
      bar.max +
      '" value="' +
      (n === missions.length ? bar.max : bar.value) +
      '"></progress> ' +
      w.totalXP +
      ' XP'
    const ticket = (action, label, title) =>
      btn(action, '<small>' + label + '</small><span>' + esc(title) + '</span>')
    if (!m)
      return ticket(
        'board',
        goalText(w, n) + ' · ' + n + ' / ' + missions.length,
        'Weiter üben',
      )
    if (!canStart()) return ticket('board', 'Nebenmissionen', goalText(w, n))
    return ticket('next', 'Mission ' + m.id, m.title)
  }
  function mapLegend() {
    const focus = [
      'Gäste, Filter und Personal',
      'Verkauf, Summen und Belege',
      'Funktionen und Tabellendesign',
      'Flüge, JOINs und Technik',
    ]
    const m = current()
    return (
      '<div class="legend">' +
      stations
        .map((name, i) => {
          const count = openAt(i).length
          const active = m && canStart() && theme(m.id).site === i
          return (
            '<button data-a="place-' +
            i +
            '" style="--site:' +
            colors[i] +
            '"><b>' +
            name +
            (active
              ? '　<span class="mainmark">!</span>'
              : open().scene[[0, 4, 2, 3][i]]
                ? '　<span class="sidemark">★</span>'
                : '') +
            (here(i) ? '　· Du bist hier' : '') +
            '</b><small>' +
            focus[i] +
            '</small><small>' +
            count +
            (count === 1 ? ' offenes Thema' : ' offene Themen') +
            (active ? ' · Hauptmission' : '') +
            '</small></button>'
          )
        })
        .join('') +
      '</div>'
    )
  }
  function board(filter = siteOf(w.scene)) {
    if (filter < 0) return document.querySelector('#mini').click()
    const topics = openAt(filter)
    const help = topics
      .map((x) => bugTask(x.id))
      .filter((t) => t && !w.runs[practiceKey(t.id, 'bug')])
    const old = topics.filter((x) => faded(w, x.id)).length
    const entries = topics
      .map((x) => {
        const { site, name } = theme(x.id),
          tasks = topicTasks(x.id)
        const done = tasks.filter(([k]) => w.runs[practiceKey(x.id, k)]).length
        const fade = faded(w, x.id),
          bug = bugTask(x.id) && !w.runs[practiceKey(x.id, 'bug')]
        return (
          '<button class="errand' +
          (fade ? ' faded' : '') +
          '" data-search="' +
          esc(x.steps.map((t) => t.lesson).join(' ')) +
          '" style="--site:' +
          colors[site] +
          '" data-a="topic-' +
          x.id +
          '"><span>Lv. ' +
          x.id +
          '</span><div><b>' +
          name +
          (fade ? ' · ◌ verblasst' : '') +
          (bug ? ' · ✉ Kollege' : '') +
          '</b><small>' +
          stations[site] +
          (here(site) ? ' · hier' : '') +
          ' · ' +
          cast[x.actor] +
          ' · ' +
          x.title +
          '</small></div><strong>' +
          done +
          ' / ' +
          tasks.length +
          ' ›</strong></button>'
        )
      })
      .join('')
    panel(
      'Aufträge · ' + stations[filter],
      progress() +
        (old
          ? '<p>Verblasste Themen bringen beim Auffrischen +2 WP.</p>'
          : '') +
        (!here(filter)
          ? '<p>Zum Starten gehst du nach ' + stations[filter] + '.</p>'
          : '') +
        (here(filter)
          ? row(
              nextJob(w, branchOf(w.scene)) !== undefined
                ? btn('job', 'Rollenauftrag · Münzen')
                : '',
              filter === 1 && nextDrill(w) !== undefined
                ? btn('drill', 'SELECT-Training · Münzen')
                : '',
            )
          : '') +
        (help.length && here(filter)
          ? '<details class="requests" open><summary>Fehlersuche im Team · ' +
            help.length +
            '</summary>' +
            help
              .map((t) =>
                btn(
                  'side-' + t.id + '-bug',
                  cast[t.who] + ' · ' + theme(t.id).name,
                ),
              )
              .join('') +
            '</details>'
          : '') +
        (topics.length > 3
          ? '<input type="search" class="findtopic" placeholder="Thema, Person oder Level suchen …" aria-label="Themen durchsuchen">'
          : '') +
        (entries
          ? '<h3>Thema zum Üben wählen</h3><div class="cards">' +
            entries +
            '</div><p class="nohits" hidden>Dazu ist hier nichts offen.</p>'
          : '<h3>Hier ist gerade nichts offen</h3>') +
        elsewhere(),
    )
    searchCards()
  }
  function searchCards() {
    const search = document.querySelector('.findtopic')
    if (search)
      search.oninput = () => {
        const q = search.value.toLowerCase().trim()
        const cards = [...document.querySelectorAll('.errand')]
        for (const card of cards)
          card.hidden = !(card.textContent + ' ' + (card.dataset.search || ''))
            .toLowerCase()
            .includes(q)
        document.querySelector('.nohits').hidden = cards.some((c) => !c.hidden)
      }
  }
  // again: at the food truck, with everything that is already done.
  function topic(n, again = false) {
    if (!state.done[n]) return
    const { name, site } = theme(n),
      m = missions[n - 1],
      there = again ? w.scene === 1 : here(site),
      fade = faded(w, n)
    const { xp, coins } = sidePay(w, n)
    const tasks = again ? againTasks(w, n) : openTasks(w, n)
    const cards = tasks
      .sort((a, b) => Number(!!b[1].bug) - Number(!!a[1].bug))
      .map(([k, t]) => {
        const runs = w.runs[practiceKey(n, k)] || 0
        return (
          '<button class="errand taskcard' +
          (t.bug ? ' bug' : '') +
          '" style="--site:' +
          colors[site] +
          '" data-a="side-' +
          n +
          '-' +
          k +
          '" ' +
          (there ? '' : 'disabled') +
          '><div><small>' +
          (t.bug
            ? '✉ ' + cast[t.who] + ' braucht Hilfe'
            : k < 2
              ? 'Auftrag ' + (k + 1)
              : 'Aus dem Fall · Teil ' + (k - 1)) +
          (runs ? ' · ✓ ' + runs + '×' : ' · Neu') +
          '</small>' +
          esc(t.bug ? '„' + t.line + '“ ' + t.prompt : t.prompt) +
          '</div><strong>+' +
          xp +
          ' XP<br>' +
          coin +
          ' +' +
          coins +
          (fade ? '<br>' + gem + ' +2' : '') +
          '</strong></button>'
        )
      })
      .join('')
    panel(
      again ? 'Foodtruck' : stations[site] + ' · ' + cast[m.actor],
      progress() +
        '<h2>Lv. ' +
        n +
        ' · ' +
        name +
        (fade ? ' · ◌ verblasst' : '') +
        '</h2>' +
        (!tasks.length
          ? '<p>Alle Nebenmissionen zu diesem Thema sind erledigt.</p>'
          : there
            ? fade
              ? '<p>Dieses Thema ist verblasst. Die nächste Lösung frischt es auf und bringt +2 WP.</p>'
              : ''
            : '<p class="dim">Diese Aufgaben warten in ' +
              stations[site] +
              '. Geh dorthin, um sie zu starten.</p>') +
        row(
          again
            ? btn('truck', '← Foodtruck')
            : btn('place-' + site, '← Themen vor Ort'),
        ) +
        '<div class="cards">' +
        cards +
        '</div>' +
        (again || tasks.length ? '' : elsewhere()),
    )
  }
  // The food truck on the square serves finished work a second time.
  function truck() {
    if (w.scene !== 1) return
    const card = (x) => {
      const { site, name } = theme(x.id)
      const tasks = againTasks(w, x.id)
      return (
        '<button class="errand' +
        (faded(w, x.id) ? ' faded' : '') +
        '" data-search="' +
        esc(stations[site] + ' ' + x.steps.map((t) => t.lesson).join(' ')) +
        '" style="--site:' +
        colors[site] +
        '" data-a="again-' +
        x.id +
        '"><span>Lv. ' +
        x.id +
        '</span><div><b>' +
        name +
        '</b><small>' +
        stations[site] +
        ' · ' +
        x.title +
        '</small></div><strong>' +
        tasks.length +
        ' ›</strong></button>'
      )
    }
    const topics = missions.filter(
      (x) => state.done[x.id] && againTasks(w, x.id).length,
    )
    const old = topics.filter((x) => faded(w, x.id)),
      rest = topics.filter((x) => !faded(w, x.id))
    const jobs = [
      ...doneJobs(w).map(([b, h, n]) => [
        'rejob-' + b + '-' + h + '-' + n,
        heroes[h],
        contract(b, n, h).prompt,
      ]),
      ...Array.from({ length: Math.min(DRILLS, w.drills) }, (_, n) => [
        'redrill-' + n,
        'SELECT-Training',
        drill(n).prompt,
      ]),
    ]
    const finds = found()
    const section = (title, count, body, isOpen) =>
      count
        ? '<details class="truckpart" ' +
          (isOpen ? 'open' : '') +
          '><summary>' +
          title +
          ' · ' +
          count +
          '</summary>' +
          body +
          '</details>'
        : ''
    panel(
      'Foodtruck „Nachschlag“',
      progress() +
        '<p>' +
        (topics.length || jobs.length || finds.length
          ? 'Hier gibt es alles, was du schon erledigt hast, noch einmal. Verblasste Themen bringen beim Auffrischen +2 WP.'
          : 'Noch ist die Karte leer. Was du erledigt hast, kannst du hier später wiederholen.') +
        '</p>' +
        (topics.length > 3
          ? '<input type="search" class="findtopic" placeholder="Thema, Ort oder Level suchen …" aria-label="Erledigtes durchsuchen">'
          : '') +
        section(
          '◌ Verblasst',
          old.length,
          '<div class="cards">' + old.map(card).join('') + '</div>',
          true,
        ) +
        section(
          'Erledigte Nebenmissionen',
          rest.length,
          '<div class="cards">' + rest.map(card).join('') + '</div>',
          true,
        ) +
        section(
          'Rollenaufträge und Training',
          jobs.length,
          '<div class="cards">' +
            jobs
              .map(
                ([action, who, prompt]) =>
                  '<button class="errand taskcard" data-a="' +
                  action +
                  '"><div><small>' +
                  who +
                  '</small>' +
                  esc(prompt) +
                  '</div><strong>' +
                  coin +
                  '</strong></button>',
              )
              .join('') +
            '</div>',
        ) +
        section(
          'Fundbüro',
          finds.length,
          '<p class="dim">Die Suche läuft in Studio 11.</p>' +
            row(...finds.map(([i, title]) => btn('trail-' + i, title))),
        ) +
        '<p class="nohits" hidden>Dazu hast du noch nichts erledigt.</p>',
    )
    searchCards()
  }
  function suggestion(colleague = false) {
    // Only what has not been done yet.
    const list = openAt(siteOf(w.scene))
    if (colleague) {
      for (const m of list) {
        const bug = bugTask(m.id)
        if (bug && !w.runs[practiceKey(m.id, 'bug')])
          return { ...bug, key: 'bug' }
      }
      if (
        !list.length &&
        [2, 3].includes(w.scene) &&
        nextJob(w, branchOf(w.scene)) !== undefined
      )
        return { who: w.scene === 2 ? 1 : 2, job: true }
    }
    for (const m of list.slice().reverse()) {
      const pending = openTasks(w, m.id).find(
        ([k]) => state.clock[practiceKey(m.id, k)],
      )
      if (pending)
        return {
          id: m.id,
          key: pending[0],
          who: pending[1].who ?? m.actor,
          bug: pending[1].bug,
        }
    }
    const last = list.at(-1)
    if (!last) return false
    const key = openTasks(w, last.id)[0][0]
    return key === 'bug'
      ? { ...bugTask(last.id), key }
      : { id: last.id, who: last.actor, key }
  }
  function suggest() {
    const task = suggestion()
    if (!task) return false
    return begin(task.id, task.key)
  }
  function begin(n, k) {
    if (!state.done[n]) return
    k = k === 'bug' ? 'bug' : +k
    const t = k === 'bug' ? bugTask(n) : sideTasks(n)[k]
    if (!t) return
    const site = theme(n).site
    const key = practiceKey(n, k)
    const again = w.scene === 1 && againTasks(w, n).some(([x]) => x === k)
    if (!again && w.runs[key]) return topic(n)
    if (!again && !here(site)) return walk(site, 'Diese Nebenmission')
    if (!state.clock[key] && tired(w)) return tiredPanel()
    const start = () =>
      work(
        {
          ...missions[n - 1],
          practice: k,
          steps: [t],
          title: t.bug ? cast[t.who] + ' braucht Hilfe' : theme(n).name,
        },
        0,
        true,
      )
    // The truck skips the conversation: it has been heard already.
    if (again) return start()
    return offer(requestFor(missions[n - 1], t), start, !!state.clock[key])
  }
  // proof: a model solution to compare with, if the task has one.
  function resolve(m, proof) {
    const key = practiceKey(m.id, m.practice)
    const time = clock.stop(key),
      solution = !!state.solution[key]
    const fade = !solution && practise(w, m.id)
    const got = finishSide(w, key, { id: m.id, solution, faded: fade, ...time })
    for (const field of ['draft', 'help', 'hint', 'tries', 'solution', 'free'])
      delete state[field][key]
    delete w.chat[key]
    save()
    close()
    reward(got)
    if (proof) compare(m, proof)
  }
  return {
    suggestion,
    suggest,
    board,
    mapLegend,
    next,
    topic,
    truck,
    open,
    left: (n) => openTasks(w, n).length,
    begin,
    resolve,
    footer,
    canStart,
  }
}
