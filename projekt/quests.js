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

export const practiceKey = (n, k) => 'side' + n + '_' + k
// All side tasks of a topic: two variants, the case steps and maybe a colleague.
export function topicTasks(n) {
  const list = sideTasks(n).map((t, k) => [k, t])
  const bug = bugTask(n)
  if (bug) list.push(['bug', bug])
  return list
}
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
}) {
  const canStart = () => ready(w, completed())
  const here = (site) => siteOf(w.scene) === site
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
          const count = missions.filter(
            (x) => state.done[x.id] && theme(x.id).site === i,
          ).length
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
              : count || i
                ? '　<span class="sidemark">★</span>'
                : '') +
            (here(i) ? '　· Du bist hier' : '') +
            '</b><small>' +
            focus[i] +
            '</small><small>' +
            count +
            (count === 1 ? ' Thema' : ' Themen') +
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
    const n = completed()
    const topics = missions.filter(
      (x) => state.done[x.id] && theme(x.id).site === filter,
    )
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
              filter > 0 ? btn('job', 'Rollenauftrag · Münzen') : '',
              filter === 1 ? btn('drill', 'SELECT-Training · Münzen') : '',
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
        '<h3>Thema zum Üben wählen</h3><div class="cards">' +
        entries +
        '</div><p class="nohits" ' +
        (entries ? 'hidden' : '') +
        '>Hier gibt es noch keine passenden Übungen.</p>',
    )
    const search = document.querySelector('.findtopic')
    if (search)
      search.oninput = () => {
        const q = search.value.toLowerCase().trim()
        const cards = [...document.querySelectorAll('.errand')]
        for (const card of cards)
          card.hidden = !(card.textContent + ' ' + card.dataset.search)
            .toLowerCase()
            .includes(q)
        document.querySelector('.nohits').hidden = cards.some((c) => !c.hidden)
      }
  }
  function topic(n) {
    if (!state.done[n]) return
    const { name, site } = theme(n),
      m = missions[n - 1],
      there = here(site),
      fade = faded(w, n)
    const { xp, coins } = sidePay(w, n)
    const cards = topicTasks(n)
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
      stations[site] + ' · ' + cast[m.actor],
      progress() +
        '<h2>Lv. ' +
        n +
        ' · ' +
        name +
        (fade ? ' · ◌ verblasst' : '') +
        '</h2>' +
        (there
          ? fade
            ? '<p>Dieses Thema ist verblasst. Die nächste Lösung frischt es auf und bringt +2 WP.</p>'
            : ''
          : '<p class="dim">Diese Aufgaben warten in ' +
            stations[site] +
            '. Geh dorthin, um sie zu starten.</p>') +
        row(btn('place-' + site, '← Themen vor Ort')) +
        '<div class="cards">' +
        cards +
        '</div>',
    )
  }
  function suggestion(colleague = false) {
    const list = missions.filter(
      (m) => state.done[m.id] && here(theme(m.id).site),
    )
    if (colleague) {
      for (const m of list) {
        const bug = bugTask(m.id)
        if (bug && !w.runs[practiceKey(m.id, 'bug')])
          return { ...bug, key: 'bug' }
      }
      if (!list.length && [2, 3].includes(w.scene))
        return { who: w.scene === 2 ? 1 : 2, job: true }
    }
    for (const m of list.slice().reverse()) {
      const pending = topicTasks(m.id).find(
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
    const keys = topicTasks(last.id).map(([k]) => k)
    const count = (k) => w.runs[practiceKey(last.id, k)] || 0
    const key = keys.sort((a, b) => count(a) - count(b))[0]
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
    if (!here(site)) return walk(site, 'Diese Nebenmission')
    const key = practiceKey(n, k)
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
    return offer(requestFor(missions[n - 1], t), start, !!state.clock[key])
  }
  function resolve(m, evidence) {
    const key = practiceKey(m.id, m.practice)
    const wasReady = canStart()
    const time = clock.stop(key),
      solution = !!state.solution[key]
    const fade = !solution && practise(w, m.id)
    const got = finishSide(w, key, { id: m.id, solution, faded: fade, ...time })
    for (const field of ['draft', 'help', 'hint', 'tries', 'solution', 'free'])
      delete state[field][key]
    delete w.chat[key]
    save()
    refresh()
    panel(
      'Nebenmission geschafft · ' + stations[siteOf(w.scene)],
      progress() +
        '<h1>+' +
        got.xp +
        ' XP　' +
        coin +
        ' +' +
        got.coins +
        (got.wp ? '　' + gem + ' +' + got.wp + ' WP' : '') +
        '</h1>' +
        (time.late
          ? '<p class="dim">Über der Zeit: Münzen ja, aber keine XP und kein Zeitbonus. Mehr Zeit gibt es im Skilltree.</p>'
          : time.fast
            ? '<p class="dim">Schnell gelöst: Zeitbonus' +
              (w.skills.serie1 && w.streak > 1 ? ' · Serie ' + w.streak : '') +
              '</p>'
            : '') +
        (fade ? '<p>Thema aufgefrischt · +2 WP enthalten.</p>' : '') +
        (solution ? '<p class="dim">Mit Musterlösung: keine WP.</p>' : '') +
        (!wasReady && canStart()
          ? '<h2>Neue Hauptmission · ' + current().title + '</h2>'
          : '') +
        evidence +
        row(
          canStart() && current() ? btn('next', 'Zur Hauptmission', true) : '',
          btn('topic-' + m.id, 'Weiter üben', !canStart()),
          btn('board', 'Anderes Thema'),
          btn('tree', 'Skilltree'),
        ),
    )
  }
  return {
    suggestion,
    suggest,
    board,
    mapLegend,
    next,
    topic,
    begin,
    resolve,
    footer,
    canStart,
  }
}
