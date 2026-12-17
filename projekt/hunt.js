import { readLine } from './sound.js'
// Clue, two intermediate finds, destination, delivery line.
export const routes = [
  [
    'Der Fundservice',
    'Ein Gast vermisst ein rotes Band. Wo sammelt sich nach einer langen Schicht das Kleingeld?',
    0,
    'Unter dem Polster liegt nur ein Zettel. „Hinter dem Brett mit den bunten Notizen.“',
    1,
    'Am Reißnagel hängt ein rotes Stoffband. Wer kontrolliert die Eintrittskarten?',
    0,
    'Juna knotet das Band um Miras Handgelenk. Zum Dank steckt Mira dir einen Stern zu.',
  ],
  [
    'Schwarzer Kaffee',
    'Im Technikraum klappert ein Schlüssel in einem Kasten voller blinkender Lichter.',
    2,
    'Er öffnet die Schublade unter dem Tisch mit dem grünen Bildschirm. An diesem Platz sitzt du selbst.',
    3,
    'Eine Tüte Espressobohnen! Auf dem Etikett steht „Für die Person mit den meisten Belegen“.',
    3,
    'Ari macht aus den Bohnen einen doppelten Espresso. Auf dem Milchschaum schwimmt ein kleiner Stern.',
  ],
  [
    'Falscher Flieger',
    'Suche am südlichen Ausgang nach einem Papierflugzeug.',
    4,
    'Innen steht ein Rätsel. „Ich wachse neben der Tür zur Technik und trinke nur Wasser.“',
    5,
    'In den Blättern steckt der zweite Flieger. Beide gehören der Person, die den Shuttle organisiert.',
    1,
    'Milo schickt sie im hohen Bogen über die Schreibtische. Der rote gewinnt knapp.',
  ],
  [
    'Das sechste Kabel',
    'Irgendwo bei den Kaffeetassen liegt ein grüner Stecker.',
    6,
    'Am Kabel hängt ein Schild. „Das andere Ende liegt unter dem Sofa.“',
    0,
    'Du ziehst das Kabel vorsichtig frei. Bring es zur Person, die den Projektor repariert.',
    2,
    'Nika verbindet die Lautsprecher. Für einen Moment erklingt Musik aus dem alten Kino.',
  ],
  [
    'Eingefroren',
    'Die Scheibe hinter dem Empfang beschlägt. Was steht im Fenster?',
    7,
    'Mit dem Finger hat jemand ein großes X gezeichnet. Die gleiche Markierung steht an einem Serverschrank.',
    2,
    'Ein kaltes Kühlkissen! Die Person am Empfang hat sich beim Stempeln die Hand gestoßen.',
    0,
    'Juna legt die Hand auf das Kissen. Die Schwellung geht schon zurück.',
  ],
  [
    'Die Botschaft',
    'Auf deinem Schreibtisch blinkt eine ungelesene Nachricht.',
    3,
    '„Die kleine Pflanze beim Empfang braucht einen Namen. Mein Vorschlag hängt bei den Notizen.“',
    1,
    'Auf dem Zettel steht „Sir Blatt“. Gib die Wahl der Person, die sich um die Bühnenausstattung kümmert.',
    1,
    'Milo steckt ein winziges Namensschild in den Blumentopf. Sir Blatt ist jetzt Teil der Crew.',
  ],
  [
    'Das Echo',
    'Bei der Pflanze am Eingang zur Technik rauscht etwas.',
    5,
    'Ein Diktiergerät spielt ein Hupen ab. Das kam bestimmt vom Haupteingang im Süden.',
    4,
    'Eine alte Hupe liegt auf der Stufe. Die Person aus der Technik hat dafür sicher Verwendung.',
    2,
    'Nika baut die Hupe als Pausengong ein. Bei der Probe erschrickt sie selbst am meisten.',
  ],
  [
    'Zuckerspur',
    'Eine Ameise krabbelt über die Pinnwand.',
    1,
    'Die Spur führt zum Kaffee. Unter einer Tasse klebt etwas.',
    6,
    'Eine Kinokarte von vor 30 Jahren, komplett verklebt. Bring sie der Person aus der Abrechnung.',
    3,
    'Ari löst den Zucker mit etwas Dampf. Auf der Rückseite steht „Für meine zwei Kinder“.',
  ],
  [
    'Vollmond',
    'Die Luft am unteren Eingang ist kühl. Auf der Stufe glitzert es.',
    4,
    'Ein winziger Spiegel zeigt auf das große Fenster hinter Juna.',
    7,
    'Ein zweiter Spiegel! Damit kann der Produktionsleiter den Mond auf die Bühne werfen.',
    1,
    'Milo wirft einen Lichtfleck auf die Leinwand. Für einen Augenblick wirkt es wie eine Mondfinsternis.',
  ],
  [
    'Der letzte Stern',
    'Der Preis der Crew wartet in einer Ritze im Sofa.',
    0,
    'Die Schachtel ist leer. Ein Fingerabdruck führt zur Tastatur deines Computers.',
    3,
    'Unter der Tastatur klebt ein goldener Stern für die Person, die den ersten Gast begrüßt hat.',
    0,
    'Juna steckt den Stern auf ihre Jacke. Die ganze Crew klatscht. Auf dem goldenen Rand steht dein Name.',
  ],
]
export const places = [
  [251, 98, 'Sofa'],
  [91, 60, 'Pinnwand'],
  [353, 86, 'Server'],
  [121, 134, 'Tastatur'],
  [248, 246, 'Eingang'],
  [304, 96, 'Pflanze'],
  [409, 206, 'Tasse'],
  // The window behind the reception.
  [154, 50, 'Fenster'],
]
// Lost-property counter: brass sign, kraft-paper tags and stamped index cards.
const counter = (stars, body, foot = '') =>
  '<div class="lostfound"><div class="lf-sign"><b>FUNDBÜRO</b><span>★ ' +
  stars +
  ' / 10 zurückgegeben</span></div><div class="lf-desk">' +
  body +
  '</div>' +
  (foot ? '<div class="lf-foot">' + foot + '</div>' : '') +
  '</div>'
const steps = ['Spur 1', 'Spur 2', 'Übergabe']
const tracker = (stage, done = false) =>
  '<ol class="lf-steps">' +
  steps
    .map(
      (t, i) =>
        '<li class="' +
        (done || i < stage ? 'done' : i === stage ? 'now' : '') +
        '">' +
        t +
        '</li>',
    )
    .join('') +
  '</ol>'
const card = (no, title, text, extra = '') =>
  '<article class="lf-card"><div class="lf-head"><span>SUCHAUFTRAG</span><span>Nr. ' +
  String(no).padStart(3, '0') +
  '</span></div><h1>' +
  title +
  '</h1>' +
  text +
  extra +
  '</article>'
export function hunt({ state, save, refresh, panel, btn, row, chapter, cast }) {
  const s = state.side
  const stars = () => routes.filter((_, i) => s['star' + i]).length
  const active = () => s.route != null
  const target = () => {
    if (!active()) return -1
    const route = routes[s.route]
    return s.stage === 2 ? route[6] : route[s.stage === 0 ? 2 : 4] + 7
  }
  function list() {
    panel(
      'Fundbüro',
      counter(
        stars(),
        '<p class="lf-intro">Zehn Fundsachen warten auf ihre Besitzer. Wähle einen Anhänger, folge den Hinweisen durchs Büro und übergib den Fund persönlich.</p><div class="lf-tags">' +
          routes
            .map(
              ([title], i) =>
                '<button data-a="trail-' +
                i +
                '" class="ticket' +
                (s['star' + i] ? ' found' : '') +
                '" ' +
                // Found things stay found; the food truck offers them again.
                (i >= chapter() || s['star' + i] ? 'disabled' : '') +
                '><span class="no">' +
                String(i + 1).padStart(2, '0') +
                '</span><span class="what">' +
                (i >= chapter() ? 'ab Kapitel ' + (i + 1) : title) +
                '</span>' +
                (s['star' + i] ? '<span class="stamp">★ zurück</span>' : '') +
                '</button>',
            )
            .join('') +
          '</div>',
      ),
    )
  }
  function clue() {
    const r = routes[s.route]
    panel(
      'Fundbüro',
      counter(
        stars(),
        card(
          s.route + 1,
          r[0],
          tracker(s.stage) +
            '<p class="talk">' +
            readLine(r[1 + s.stage * 2]) +
            r[1 + s.stage * 2] +
            '</p>',
        ),
        row(
          btn('close', 'Im Büro suchen', true),
          btn('stoptrail', 'Spur zurücklegen'),
        ),
      ),
    )
  }
  function stop() {
    s.route = null
    s.stage = 0
    save()
    refresh()
  }
  function visit(i) {
    if (!active()) return false
    if (i !== target()) {
      panel(
        'Fundbüro',
        counter(
          stars(),
          card(
            s.route + 1,
            routes[s.route][0],
            '<p class="lf-miss">Hier ist keine Spur.</p><p>' +
              readLine(routes[s.route][1 + s.stage * 2]) +
              routes[s.route][1 + s.stage * 2] +
              '</p>',
          ),
          row(
            btn('close', 'Weitersuchen', true),
            btn('stoptrail', 'Zur Hauptstory'),
          ),
        ),
      )
      return true
    }
    if (s.stage < 2) {
      s.stage++
      save()
      refresh()
      clue()
    } else {
      const r = routes[s.route]
      s['star' + s.route] = true
      stop()
      panel(
        'Fundbüro',
        counter(
          stars(),
          card(
            routes.indexOf(r) + 1,
            r[0],
            tracker(3, true) +
              '<p class="talk">' +
              readLine(r[7]) +
              r[7] +
              '</p>',
            '<span class="lf-done">Zugestellt an ' + cast[i] + ' ★</span>',
          ),
          row(
            btn('close', 'Zurück ins Büro', true),
            btn('hunt', 'Weitere Funde'),
          ),
        ),
      )
    }
    return true
  }
  document.addEventListener('click', (e) => {
    const cmd = e.target.closest('button')?.dataset.a
    if (cmd === 'hunt') {
      state.world.scene = 0
      save()
      refresh()
      if (active()) clue()
      else list()
    }
    if (cmd === 'stoptrail') {
      stop()
      list()
    }
    if (cmd === 'clue') clue()
    if (cmd?.startsWith('trail-')) {
      s.route = Number(cmd.split('-')[1])
      s.stage = 0
      save()
      refresh()
      clue()
    }
  })
  const found = () =>
    routes.map(([title], i) => [i, title]).filter(([i]) => s['star' + i])
  return { active, target, visit, stars, list, clue, found }
}
