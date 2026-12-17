import { shiftRequest } from './requests.js'
import { coin, gem } from './coin.js'
import { portrait } from './office.js'
import { names } from './district.js'
import { sideVoices } from './side-voices.js'
import { cue, speaker, readLine } from './sound.js'
import { sql } from './story.js'
import {
  heroes,
  unlocked,
  specialties,
  skillWindow,
  node,
  cost,
  blocker,
  secret,
  crewKeys,
  treeHTML,
  wireTree,
  buySkill,
} from './skills.js'
import { migrate, finishSide } from './levels.js'
import { setup } from './seeds.js'
import { initEnergy, tired } from './energy.js'
import { learn } from './memory.js'
import { attach } from './autocomplete.js'
import { dress } from './wardrobe.js'
export { heroes }

const branches = ['Heimstudium', 'Markthandel', 'Regietechnik']
const perks = [
  ['Lernheft', 'Bibliothek', 'Meisterklasse'],
  ['Stammkunden', 'Nachtzuschlag', 'Großauftrag'],
  ['Schnittplatz', 'Regiepult', 'Premierenbonus'],
]
// The shackle and the body move on their own when the lock opens.
const padlock =
  '<svg viewBox="0 0 24 28" aria-hidden="true" shape-rendering="crispEdges"><g class="shackle"><path fill="#302745" d="M6 2h12v2h2v12h-6V8h-4v8H4V4h2z"/><path fill="#c9c4d6" d="M7 4h10v1h1v10h-2V7h-1V6H9v1H8v8H6V5h1z"/></g><path fill="#302745" d="M1 12h22v15H1z"/><path fill="#ffcb74" d="M2 13h20v13H2z"/><path fill="#ffe7a4" d="M2 13h20v2H2z"/><path fill="#c98a3c" d="M2 24h20v2H2z"/><path fill="#302745" d="M10 17h4v3h-1v3h-2v-3h-1z"/></svg>'
// Skill prices of the first skilltree, refunded once as coins.
const oldPrices = {
  spark: 20,
  focus: 55,
  master: 100,
  purse: 20,
  gem: 85,
  discovery: 45,
  shoes: 20,
  snippet: 45,
  fields: 65,
  dash: 55,
}
export function init(state, count) {
  const fresh = !state.world
  const w = (state.world ??= {
    hero: 0,
    scene: 0,
    cash: count,
    coins: count * 50,
    jobs: 0,
    stars: 0,
    ranks: [0, 0, 0],
    rep: [0, 0, 0],
    xp: [0, 0, 0],
    draft: {},
    chat: {},
    v: 2,
  })
  if (!w.skills) {
    w.skills = {}
    if (count >= 32 || w.hero === 1) w.skills.juna = true
    if (count >= 62 || w.hero === 2) w.skills.nika = true
  }
  migrate(w, count)
  if (w.v !== 2) {
    // Old saves: WP and old skills become coins, WP start again from the
    // solved cases and part of the practice runs. Roles stay unlocked.
    let refund = w.cash || 0
    for (const [k, price] of Object.entries(oldPrices))
      if (w.skills[k]) refund += price
    const runs = Object.values(w.runs).reduce((a, b) => a + b, 0)
    w.coins = (w.coins || 0) + refund * 2
    w.cash = count + Math.floor(runs * 0.3)
    w.skills = Object.fromEntries(
      ['juna', 'nika', 'milo'].filter((k) => w.skills[k]).map((k) => [k, true]),
    )
    w.stars = 0
    w.v = 2
  }
  for (const id of Object.keys(state.done || {})) learn(w, +id)
  initEnergy(w)
  dress(w)
  w.drills ??= 0
  w.stories ??= [0, 0, 0, 0]
  w.xp[3] ??= 0
  if (!w.did) {
    // Saves from before one-off jobs: what each person has surely done.
    w.did = {}
    if (w.stories[0])
      for (let b = 0; b < 3; b++)
        for (let n = 0; n < Math.min(3, w.rep[b]); n++)
          w.did[jobKey(b, 0, n)] = true
    for (let h = 1; h < 4; h++)
      for (let n = 0; n < w.stories[h]; n++) w.did[jobKey(0, h, n)] = true
  }
  if (fresh) w.v = 2
  return w
}
// Role jobs are one-off too: three per branch for Elias (four at home) and
// three per colleague. The key says which one is done.
const rounds = (b, h) => (h === 0 && b === 0 ? [0, 1, 2, 5] : [0, 1, 2])
export const jobKey = (b, h, n) => (h ? h + '-' + n : '0-' + b + '-' + n)
export const DRILLS = 5
export const branchOf = (scene) => [null, null, 0, 2, 1][scene]
// The next job nobody has done yet, or undefined.
export const nextJob = (w, b, h = w.hero) =>
  b == null ? undefined : rounds(b, h).find((n) => !w.did[jobKey(b, h, n)])
export const nextDrill = (w) => (w.drills < DRILLS ? w.drills : undefined)
// Finished jobs for the food truck: [branch, hero, round].
export function doneJobs(w) {
  const list = []
  for (let b = 0; b < 3; b++)
    for (const n of rounds(b, 0))
      if (w.did[jobKey(b, 0, n)]) list.push([b, 0, n])
  for (let h = 1; h < 4; h++)
    for (const n of rounds(0, h).slice(0, 3))
      if (w.did[jobKey(0, h, n)]) list.push([Math.min(h, 2), h, n])
  return list
}
export function drill(n) {
  const [table, cols, reason] = [
    ['buchung', 'nr, gast', 'Der Empfang druckt die Gästeliste.'],
    ['produkt', 'name, preis', 'Am Stand fehlt das Preisschild.'],
    ['team', 'vorname, nachname', 'Der Nachtdienst braucht Namensschilder.'],
    ['flug', 'id, ziel', 'Das Shuttle braucht die Zielliste.'],
    ['koffer', 'nr, kg', 'Das Gepäck wird gewogen.'],
  ][n % 5]
  return sql(
    table,
    reason +
      ' Zeige für alle Zeilen in ' +
      table +
      ' die Spalten ' +
      cols +
      ' in dieser Reihenfolge.',
    'SELECT ' + cols + ' FROM ' + table,
    'SELECT wählt Spalten aus. Nach FROM steht der Tabellenname.',
    'SELECT nr, platz FROM buchung',
    'Welche Spalten brauchst du? Trenne sie durch ein Komma.',
  )
}
function specialty(h, n) {
  const examples = [
    [],
    [
      [
        'posten',
        'Wie viele Artikel wurden pro Bon verkauft? Zeige fk_rechnung und die Summe der Menge.',
        'SELECT fk_rechnung,SUM(menge) FROM posten GROUP BY fk_rechnung',
        'GROUP BY bildet eine Gruppe pro Bon.',
      ],
      [
        'buchung',
        'Für den Einlass brauchen wir pro Raum die Anzahl der Buchungen. Zeige raum und Anzahl.',
        'SELECT raum,COUNT(*) FROM buchung GROUP BY raum',
        'COUNT(*) zählt auch Einträge ohne Sitzplatz.',
      ],
      [
        'produkt',
        'Wie hoch ist der mittlere Preis aller Artikel?',
        'SELECT AVG(preis) FROM produkt',
        'AVG berechnet den Mittelwert.',
      ],
    ],
    [
      [
        'team bereich',
        'Nika plant den Funkkanal. Zeige nachname und titel für alle Personen mit zugeordnetem Bereich.',
        'SELECT nachname,titel FROM team JOIN bereich USING(abt)',
        'Verbinde gleichnamige Schlüssel über USING.',
      ],
      [
        'flug koffer',
        'Zeige pro Koffer die Koffernummer und das Flugziel.',
        'SELECT nr,ziel FROM koffer JOIN flug ON fk_flug=id',
        'ON vergleicht den Fremdschlüssel mit der Flug-ID.',
      ],
      [
        'posten produkt',
        'Liste zu jedem verkauften Posten den Produktnamen und die Menge.',
        'SELECT name,menge FROM posten JOIN produkt ON fk_produkt=id',
        'Verbinde fk_produkt mit id.',
      ],
    ],
    [
      [
        'produkt',
        'Welche Artikel kosten mehr als der Durchschnitt? Zeige name und preis.',
        'SELECT name,preis FROM produkt WHERE preis>(SELECT AVG(preis) FROM produkt)',
        'Vergleiche jeden Preis mit einer Unterabfrage für den Mittelwert.',
      ],
      [
        'team',
        'Milo prüft die Gagen. Zeige alle Nachnamen mit dem höchsten Gehalt.',
        'SELECT nachname FROM team WHERE gehalt=(SELECT MAX(gehalt) FROM team)',
        'Eine Unterabfrage mit MAX liefert den Spitzenwert.',
      ],
      [
        'flug koffer',
        'Für den Transport braucht Milo die Flug-IDs aller Flüge mit Gepäck. Nutze eine Unterabfrage.',
        'SELECT id FROM flug WHERE id IN (SELECT fk_flug FROM koffer)',
        'IN prüft die Zugehörigkeit zur inneren Ergebnismenge.',
      ],
    ],
  ]
  const [tables, prompt, answer, lesson] = examples[h][n % 3]
  return sql(
    tables,
    prompt,
    answer,
    lesson,
    'SELECT nr FROM buchung',
    'Welche Tabellen brauchst du? ' + lesson,
    h === 3
      ? {
          require: /\(\s*select/i.source,
          requireHint: 'Setze hier eine Unterabfrage ein.',
        }
      : {},
  )
}

export function contract(branch, n, hero) {
  if (hero > 0) return specialty(hero, n)
  const pick = (a) => a[n % a.length]
  const seat = pick([7, 8, 9, 10, 5]),
    p = pick([3, 5, 4, 6]),
    cut = pick([2800, 3000, 3200, 3500])
  const tasks = [
    [
      [
        'buchung',
        'Für dein Notizbuch brauchst du nr und gast für Plätze ab ' +
          seat +
          ' einschließlich.',
        'SELECT nr,gast FROM buchung WHERE platz>=' + seat,
        'WHERE filtert einzelne Zeilen. >= nimmt die Grenze mit.',
        'SELECT gast FROM buchung WHERE nr>=419',
      ],
      [
        'team',
        'Schreibe vorname und nachname für alle mit Gehalt über ' +
          cut +
          ' auf.',
        'SELECT vorname,nachname FROM team WHERE gehalt>' + cut,
        'Liste mehrere Spalten mit Komma auf. > schließt die Grenze aus.',
        'SELECT id FROM team WHERE gehalt>3000',
      ],
      [
        'buchung',
        'Welche Gäste haben keinen Platz? Gib die eindeutigen Namen aus.',
        'SELECT DISTINCT gast FROM buchung WHERE platz IS NULL',
        'DISTINCT entfernt doppelte Zeilen. IS NULL sucht fehlende Werte.',
        'SELECT nr FROM buchung WHERE storno IS NULL',
      ],
    ],
    [
      [
        'produkt',
        'Zeige name und preis der Marktartikel bis einschließlich ' +
          p +
          ' Euro.',
        'SELECT name,preis FROM produkt WHERE preis<=' + p,
        'Ein Vergleich mit <= lässt kleinere und gleiche Werte durch.',
        'SELECT id FROM produkt WHERE preis<=5',
      ],
      [
        'posten',
        'Wie viele Stück sind auf Bon ' +
          (10 + (n % 4)) +
          '? Gib nur die Summe aus.',
        'SELECT SUM(menge) FROM posten WHERE fk_rechnung=' + (10 + (n % 4)),
        'SUM addiert die Werte einer Spalte nach dem Filtern.',
        'SELECT SUM(menge) FROM posten',
      ],
      [
        'produkt',
        'Der Markt gibt ' +
          p +
          ' Euro Zuschlag. Zeige name und den neuen Preis.',
        'SELECT name,preis+' + p + ' FROM produkt',
        'Berechne eine Ausgabespalte direkt im SELECT.',
        'SELECT preis*2 FROM produkt',
      ],
    ],
    [
      [
        'team',
        'Liste vorname und gehalt für Abteilung ' +
          (1 + (n % 2)) +
          ' in absteigender Gehaltsfolge, bei Gleichstand nach Vorname.',
        'SELECT vorname,gehalt FROM team WHERE abt=' +
          (1 + (n % 2)) +
          ' ORDER BY gehalt DESC,vorname',
        'ORDER BY sortiert von links nach rechts. DESC dreht die Richtung um.',
        'SELECT id FROM team ORDER BY id DESC',
      ],
      [
        'bereich team',
        'Zeige vorname und Bereichstitel für alle zugeordneten Personen.',
        'SELECT vorname,titel FROM team JOIN bereich USING(abt)',
        'JOIN verbindet passende Schlüssel. USING nennt die gemeinsame Spalte.',
        'SELECT id FROM team JOIN bereich USING(abt)',
      ],
      [
        'flug koffer',
        'Zeige für jeden Flug mit Gepäck die Flug-ID und das Gesamtgewicht.',
        'SELECT id,SUM(kg) FROM flug JOIN koffer ON id=fk_flug GROUP BY id',
        'Bilde nach dem Join eine Gruppe pro Flug.',
        'SELECT fk_flug,COUNT(*) FROM koffer GROUP BY fk_flug',
      ],
    ],
  ]
  const [tables, prompt, answer, lesson, example] =
    branch === 0 && n % 4 === 2
      ? [
          'team',
          'Elias · Schreibe für die Nachtschule alle Nachnamen aus Abteilung ' +
            (1 + (n % 2)) +
            ' ohne Dopplungen auf.',
          'SELECT DISTINCT nachname FROM team WHERE abt=' + (1 + (n % 2)),
          'DISTINCT zeigt jeden Nachnamen einmal.',
          'SELECT DISTINCT abt FROM team',
        ]
      : tasks[branch][n % 3]
  return sql(
    tables,
    prompt,
    answer,
    lesson,
    example,
    'Welche Daten brauchst du? ' + lesson,
    { order: answer.includes('ORDER BY') },
  )
}
export const arcs = [
  [
    'Der erste Dienst',
    'Elias übernimmt die Nachtschicht. Die Übergabe liegt noch in drei unsortierten Listen.',
    'Das Team hat jetzt eine gemeinsame Übersicht. Die erste Schicht kann beginnen.',
  ],
  [
    'Lichter am Markt',
    'Juna plant eine Spätvorstellung. Drei Abrechnungen entscheiden, ob sie den Platz öffnen kann.',
    'Der Vorverkauf reicht! Juna schaltet die Lichter am Markt ein.',
  ],
  [
    'Signal über dem Fluss',
    'Nika verbindet die beiden Studios. Dafür müssen drei Listen richtig zugeordnet werden.',
    'Das Testbild kommt in Studio 12 an.',
  ],
  [
    'Die Nachtpremiere',
    'Milo prüft die letzten Ausnahmen, bevor er den Film freigibt.',
    'Alle Listen stimmen. Über dem Platz leuchtet wieder der Schriftzug zur Premiere.',
  ],
]
export function loop({
  w,
  save,
  refresh,
  close,
  panel,
  show,
  row,
  btn,
  esc,
  grade,
  schema,
  table,
  tutor,
  lv,
  clock,
  tiredPanel,
  offer,
  reward: gain,
  tell,
}) {
  const commit = () => {
    save()
    refresh()
  }
  const bonus = () => Math.floor(w.xp[w.hero] / 3)
  // Role jobs pay coins. Location upgrades and role level raise the pay.
  const pay = (b) =>
    2 *
    (12 +
      5 * w.ranks[b] +
      bonus() * 2 +
      w.ranks[1] * 2 +
      (w.ranks[0] && b === 0 ? 2 * w.ranks[0] : 0) +
      (b === w.hero || (w.hero === 3 && b === 2) ? 6 : 0))
  const upgradeCost = (rank) => (rank + 1) * 100
  function upgrades(focus) {
    const cards = branches
      .map((name, b) => {
        const rank = w.ranks[b],
          price = upgradeCost(rank),
          jobs = w.rep[b]
        const ready = jobs > rank && w.coins >= price
        const wait =
          jobs <= rank ? 'Erledige hier zuerst einen weiteren Auftrag.' : ''
        const effect = [
          '+14 ' + coin + ' pro Auftrag zu Hause',
          '+10 ' + coin + ' am Markt und +4 ' + coin + ' an allen drei Orten',
          '+10 ' + coin + ' pro Auftrag in Studio 12',
        ][b]
        const art = [
          'M1 8h2V6h2V4h2V2h2v2h2v2h2v2h2v2h-2v5H9v-5H7v5H3v-5H1z',
          'M2 2h12v2h1v4H1V4h1zM2 9h2v4h8V9h2v6H2zM6 10h4v2H6z',
          'M1 2h14v10H9v2h3v1H4v-1h3v-2H1zm2 2v6h10V4zM6 5l5 2-5 2z',
        ][b]
        return `<section class="skillcard" style="--tint:${['#efb1d0', '#86e6bb', '#91c9ff'][b]}">
      <div class="emblem"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${art}"/></svg></div>
      <h2>${['Zuhause', 'Markt', 'Studio 12'][b]}</h2><b>${name} · Level ${rank}/3</b>
      <p>${effect} je Level.</p>
      <ol>${perks[b].map((p, i) => `<li class="${rank > i ? 'lit' : ''}">${rank > i ? '✓' : i + 1}　${p}</li>`).join('')}</ol>
      ${rank < 3 ? `<button data-a="buy-${b}" ${ready ? '' : 'disabled'} title="${wait}">Ausbauen · ${coin} ${price}</button>` : '<strong>✓ Fertig</strong>'}
      </section>`
      })
      .join('')
    show(
      'Skilltree',
      skillWindow(
        w,
        lv(),
        'upgrades',
        '<div class="collection"><h1>Orte ausbauen</h1><p>Erledige Rollenaufträge vor Ort. Nach dem ersten, zweiten und dritten Auftrag kannst du den Ort jeweils um ein Level ausbauen.</p><div class="roster sites">' +
          cards +
          '</div></div>',
      ),
    )
    if (focus != null)
      document
        .querySelectorAll('.skillcard')
        [focus]?.scrollIntoView({ block: 'nearest' })
  }
  function tree(k = 'start') {
    show('Skilltree', treeHTML(w, lv()))
    wireTree(w, lv(), k)
  }
  function team(focus) {
    const fresh = []
    const cards = heroes
      .map((name, i) => {
        const k = crewKeys[i],
          skill = node(k),
          known = unlocked(w, i),
          why = blocker(w, k, lv()),
          locked = secret(w, k, lv())
        // The lock opens once, the first time the crew is seen at its level.
        const opening = i > 0 && !locked && !known && !w.opened?.[k]
        if (opening) fresh.push(k)
        const next = 3 - (w.xp[i] % 3)
        return `<section class="skillcard ${focus === i ? 'chosen' : ''} ${locked ? 'sealed' : ''}" style="--tint:${['#ffdc87', '#ffab9d', '#b9acff', '#84dfc6'][i]}">
      ${
        locked || opening
          ? `<div class="lockcover ${opening ? 'opening' : ''}">${padlock}${locked ? `<b>Freigeschaltet ab Level ${skill[4]}</b>` : ''}</div>`
          : ''
      }
      <div class="emblem">${portrait(i)}</div><h2>${name}</h2>
      <b>${specialties[i]}</b>
      <p>${known ? 'Stufe ' + (1 + Math.floor(w.xp[i] / 3)) + ' · Noch ' + next + (next === 1 ? ' Runde' : ' Runden') + ' bis zum Aufstieg.' : skill[7]}</p>
      ${
        known
          ? `<small>${w.hero === i ? 'Aktive Rolle' : 'Freigeschaltet'}</small><button data-a="hero-${i}">${w.hero === i ? 'Weiterspielen' : 'Spielen'}</button>`
          : `<div class="price">${cost(skill)}</div><small>${locked ? '' : why || 'Bereit'}</small><button data-a="skill-${k}" ${why ? 'disabled' : ''}>Freischalten</button>`
      }
      </section>`
      })
      .join('')
    show(
      'Skilltree',
      skillWindow(
        w,
        lv(),
        'team',
        '<div class="collection"><h1>Deine Crew</h1><p>Alle teilen die Skills. Drei Rollenaufträge oder Trainingsrunden steigern die aktive Rolle um eine Stufe und bringen danach +4 ' +
          coin +
          ' pro Auftrag.</p><div class="roster">' +
          cards +
          '</div></div>',
      ),
    )
    if (fresh.length) {
      w.opened ??= {}
      for (const k of fresh) w.opened[k] = true
      save()
      cue('pass')
    }
    if (focus != null)
      document
        .querySelectorAll('.skillcard')
        [focus]?.scrollIntoView({ block: 'nearest' })
  }
  // Only doors call this: the town has no fast travel.
  function travel(i, viaDoor = false) {
    w.arrival = i === 4 ? 'market' : viaDoor ? 'door' : 'center'
    w.travelId = (w.travelId || 0) + 1
    w.scene = i
    commit()
    close()
  }
  // again: a finished job [branch, hero, round] repeated at the food truck.
  // Returns false when there is nothing left to do here.
  function job(training = false, resume = false, again = null) {
    const h = again ? again[1] : w.hero
    const b = again ? again[0] : branchOf(w.scene)
    const n = again ? again[2] : training ? nextDrill(w) : nextJob(w, b, h)
    if (again ? w.scene !== 1 : b == null || (training && w.scene !== 4))
      return false
    if (n === undefined) return false
    if (!resume && tired(w)) return tiredPanel()
    const t = training ? drill(n) : contract(b, n, h),
      key =
        (again ? 'r' + n + '-' : '') + (training ? 'training' : b + '-' + h),
      reward = training ? 20 : pay(b)
    // The truck skips the conversation: the story has been told already.
    if (!resume && !again)
      return offer(shiftRequest(b, n, h, training, t), () =>
        job(training, true),
      )
    show(
      (again ? 'Foodtruck' : names[w.scene]) + ' · ' + heroes[h],
      '<div class="grid"><div><span class="tag">' +
        (training ? 'SELECT-Training' : branches[b]) +
        (again ? ' · Wiederholung' : '') +
        ' · +' +
        reward +
        ' Münzen</span>' +
        (!training && !again && w.stories[h] < 3
          ? '<p><b>' +
            arcs[h][0] +
            ' · ' +
            (w.stories[h] + 1) +
            '/3</b><br>' +
            readLine(arcs[h][1]) +
            arcs[h][1] +
            '</p>'
          : '') +
        '<h2>' +
        speaker(sideVoices[t.prompt]) +
        ' ' +
        esc(t.prompt) +
        '</h2><p>' +
        esc(t.lesson) +
        '</p>' +
        schema(t, n % 2) +
        '</div><div><div id="timer"></div><textarea id="sql" spellcheck="false">' +
        esc(w.draft[key] || '') +
        '</textarea>' +
        row(
          btn('turn', 'Abgeben', true),
          btn('tryjob', 'Testen'),
          w.skills.phone ? btn('call', 'Lehrer fragen') : '',
        ) +
        '<div id="result"></div></div></div>',
      true,
    )
    const id = 'job' + key
    clock.start(id, t, training ? 1 : Math.max(h + 1, b + 1))
    const input = document.querySelector('#sql'),
      out = document.querySelector('#result')
    input.oninput = () => {
      w.draft[key] = input.value
      clock.typing()
      save()
    }
    attach(input, w, t, setup(0))
    const call = document.querySelector('[data-a=call]')
    if (call)
      call.onclick = () =>
        tutor(t, input.value, id, () => job(training, true, again))
    let seq = 0
    async function check(submit) {
      const stamp = ++seq
      const result = await grade({
        task: t,
        input: input.value,
        submit,
        variant: n % 2,
      })
      if (!input.isConnected || stamp !== seq) return
      if (!result.ok) {
        out.innerHTML =
          '<p>' +
          esc(result.error || result.reason || 'Ergebnis') +
          '</p>' +
          (result.result
            ? table(result.result.columns, result.result.values)
            : '')
        return
      }
      const time = clock.stop(id)
      const finale = !training && !again && w.stories[h] === 2
      if (!training && !again) w.stories[h] = Math.min(3, w.stories[h] + 1)
      const got = finishSide(w, id, {
        ...time,
        base: reward + (finale ? 30 : 0),
        xp: false,
      })
      cue('pass')
      w.xp[w.hero]++
      if (training && !again) w.drills++
      if (!training) {
        w.rep[b]++
        w.did[jobKey(b, h, n)] = true
      }
      delete w.draft[key]
      delete w.chat['job' + key]
      w.jobs++
      if (!training && !again)
        for (let i = 0; i < 4; i++) {
          delete w.draft[b + '-' + i]
          delete w.chat['job' + b + '-' + i]
        }
      commit()
      close()
      gain(got)
      if (finale) tell(arcs[h][0], arcs[h][2])
    }
    document.querySelector('[data-a=turn]').onclick = () => check(true)
    document.querySelector('[data-a=tryjob]').onclick = () => check(false)
  }
  document.addEventListener('click', (e) => {
    const [a, k] = e.target.closest('button')?.dataset.a?.split('-') || [],
      i = +k
    if (a === 'tree') tree()
    if (a === 'upgrades') upgrades()
    if (a === 'drill') job(true)
    if (a === 'redrill') job(true, false, [1, 0, i])
    if (a === 'rejob')
      job(
        false,
        false,
        e.target.closest('button').dataset.a.split('-').slice(1).map(Number),
      )
    if (a === 'skill' && buySkill(w, k, lv())) {
      commit()
      cue('pass')
      if (crewKeys.includes(k)) team(crewKeys.indexOf(k))
      else tree(k)
    }
    if (a === 'locked') team(i)
    if (a === 'team') team()
    if (a === 'hero' && unlocked(w, i)) {
      w.hero = i
      commit()
      close()
    }
    if (a === 'job') job()
    if (a === 'buy') {
      const r = w.ranks[i],
        cost = upgradeCost(r)
      if (r < 3 && w.coins >= cost && w.rep[i] > r) {
        w.ranks[i]++
        w.coins -= cost
        commit()
        upgrades(i)
      }
    }
  })
  return { job, travel, team, tree }
}
