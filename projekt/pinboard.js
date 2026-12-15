// The notice board in Studio 11: small notes that tell side stories. Nothing
// here is needed to finish the game, but some notes hint at later chapters
// and a few change when the story has moved on.

// Pixel art from rectangles: "color x y w h", separated by semicolons.
const art = (w, h, list) =>
  '<svg viewBox="0 0 ' +
  w +
  ' ' +
  h +
  '" aria-hidden="true" shape-rendering="crispEdges">' +
  list
    .trim()
    .split(/\s*;\s*/)
    .filter(Boolean)
    .map((line) => {
      const [fill, x, y, a, b] = line.split(/\s+/)
      return (
        '<rect fill="#' +
        fill +
        '" x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        a +
        '" height="' +
        b +
        '"/>'
      )
    })
    .join('') +
  '</svg>'

const pictures = {
  // Two overlapping sets and a plus sign.
  sets: art(
    28,
    18,
    `302745 4 2 9 1; 302745 2 4 1 9; 302745 3 3 1 1; 302745 13 3 1 1; 302745 14 4 1 9;
    302745 3 13 1 1; 302745 4 14 9 1; 302745 13 13 1 1; ec555f 11 2 9 1; ec555f 9 4 1 9;
    ec555f 10 3 1 1; ec555f 20 3 1 1; ec555f 21 4 1 9; ec555f 10 13 1 1; ec555f 11 14 9 1;
    ec555f 20 13 1 1; ffcb74 10 5 4 7; 302745 5 8 3 1; 302745 17 7 1 3; 302745 16 8 3 1;
    302745 24 4 3 1; 302745 24 6 3 1; 302745 24 11 1 3; 302745 25 10 2 1; 302745 26 11 1 2`,
  ),
  // A light desk with one lamp beam on an empty chair.
  light: art(
    28,
    18,
    `2b2a49 0 0 28 18; ffe7a4 12 4 4 2; ffd98055 11 6 6 2; ffd98055 10 8 8 3; ffd98055 8 11 12 4;
    302745 11 1 6 3; c9c4d6 12 1 4 2; c98a4b 12 9 1 6; c98a4b 12 11 5 1; c98a4b 16 11 1 4;
    57495c 0 15 28 3; 6fe4d2 2 12 1 1; ec555f 4 12 1 1; ffcb74 6 12 1 1; 4a4458 1 13 7 2`,
  ),
  teddy: art(
    28,
    18,
    `302745 8 1 4 4; 302745 16 1 4 4; c98a4b 9 2 2 2; c98a4b 17 2 2 2; 302745 8 3 12 8;
    c98a4b 9 4 10 6; 302745 7 10 14 8; c98a4b 8 11 12 7; f1cf9a 12 12 4 5; f1cf9a 12 7 4 3;
    302745 11 6 1 1; 302745 16 6 1 1; 302745 13 7 2 1; 6fb3a8 17 12 8 4; fffaf0 18 13 3 1;
    302745 22 13 1 1; 302745 22 14 1 1`,
  ),
  // A sandwich with a bite missing.
  bread: art(
    28,
    18,
    `302745 4 5 18 10; 302745 6 4 14 1; e8b36a 5 6 16 3; f6d9a0 6 5 14 2; ffd472 4 9 18 2;
    ffd472 7 11 2 1; ffd472 14 11 3 1; 88b860 5 11 2 1; 88b860 10 11 3 1; c98a4b 5 12 16 2;
    fffaf0 19 3 5 5; fffaf0 18 6 3 3; fffaf0 21 7 4 3`,
  ),
  // Old photograph: a man at a microphone in front of a curtain.
  photo: art(
    28,
    18,
    `5b4a3f 0 0 28 18; d9c39b 1 1 26 16; b08d62 1 1 26 11; 8f6d4a 3 1 2 11; 8f6d4a 8 1 2 11;
    8f6d4a 13 1 2 11; 8f6d4a 18 1 2 11; 8f6d4a 23 1 2 11; 6e5440 1 12 26 5; 3a2d2a 11 4 5 2;
    f0dcb8 11 6 5 4; 3a2d2a 12 7 1 1; 3a2d2a 14 7 1 1; 3a2d2a 10 10 7 6; f0dcb8 13 10 1 3;
    f0dcb8 18 5 2 2; 3a2d2a 17 7 2 4; 3a2d2a 7 8 1 9; 3a2d2a 6 6 3 3`,
  ),
  // The ornate A from the old stage plans.
  sign: art(
    28,
    18,
    `415da1 13 1 2 2; 415da1 12 3 4 2; 415da1 11 5 2 3; 415da1 15 5 2 3; 415da1 10 8 8 2;
    415da1 9 10 2 4; 415da1 17 10 2 4; 415da1 7 14 5 2; 415da1 16 14 5 2; 415da1 5 12 2 2;
    415da1 21 12 2 2; 415da1 4 9 1 3; 415da1 23 9 1 3; 6ba2e3 13 5 2 1; 6ba2e3 12 10 4 1`,
  ),
  // Seven little film frames, one for every evening.
  week: art(
    28,
    18,
    `302745 0 4 28 10; fffaf0 1 5 2 1; fffaf0 5 5 2 1; fffaf0 9 5 2 1; fffaf0 13 5 2 1;
    fffaf0 17 5 2 1; fffaf0 21 5 2 1; fffaf0 25 5 2 1; fffaf0 1 12 2 1; fffaf0 5 12 2 1;
    fffaf0 9 12 2 1; fffaf0 13 12 2 1; fffaf0 17 12 2 1; fffaf0 21 12 2 1; fffaf0 25 12 2 1;
    ec555f 1 7 2 4; ef8a4c 5 7 2 4; ffcb74 9 7 2 4; 88b860 13 7 2 4; 6fe4d2 17 7 2 4;
    6ba2e3 21 7 2 4; b9a6ff 25 7 2 4`,
  ),
  pizza: art(
    28,
    18,
    `302745 4 2 20 3; e8b36a 5 3 18 2; ffd472 6 5 16 2; ffd472 7 7 14 2; ffd472 8 9 12 2;
    ffd472 10 11 8 2; ffd472 12 13 4 2; ffd472 13 15 2 1; ec555f 8 6 3 2; ec555f 16 6 3 2;
    ec555f 12 9 3 2; 88b860 12 6 1 1; 88b860 20 5 1 1; 88b860 16 10 1 1; 302745 13 16 2 1`,
  ),
  // A triangle with its beater and a note.
  triangle: art(
    28,
    18,
    `8e88a6 11 2 2 2; 8e88a6 10 4 2 2; 8e88a6 9 6 2 2; 8e88a6 8 8 2 2; 8e88a6 7 10 2 2;
    8e88a6 6 12 2 2; 8e88a6 5 14 15 2; 8e88a6 13 4 2 2; 8e88a6 14 6 2 2; 8e88a6 15 8 2 2;
    8e88a6 16 10 2 2; c98a4b 20 8 1 6; 302745 23 2 1 6; 302745 23 2 4 1; 302745 26 2 1 4;
    302745 21 7 3 2; 302745 25 5 2 2`,
  ),
  // Sir Blatt in his pot under a rain cloud.
  plant: art(
    28,
    18,
    `ca7370 10 12 8 5; ffb180 9 11 10 2; 438462 13 4 2 7; 73d5a0 9 5 3 3; 438462 11 8 2 2;
    73d5a0 16 4 3 3; 438462 15 7 2 2; 73d5a0 13 2 2 3; c9c4d6 20 2 6 3; c9c4d6 21 1 3 1;
    6ba2e3 21 6 1 2; 6ba2e3 24 7 1 2`,
  ),
  // Stairs down to a door with light under it.
  cellar: art(
    28,
    18,
    `3a3450 0 0 28 18; 7a6f93 0 3 7 2; 7a6f93 4 6 7 2; 7a6f93 8 9 7 2; 7a6f93 12 12 7 2;
    5a527f 0 5 4 13; 5a527f 4 8 4 10; 5a527f 8 11 4 7; 5a527f 12 14 4 4; 302745 19 4 8 13;
    8a5a43 20 5 6 11; ffcb74 20 16 6 1; ffe7a4 18 17 10 1; ffcb74 24 10 1 2`,
  ),
  // One half of a cinema ticket, torn down the middle.
  ticket: art(
    28,
    18,
    `302745 4 4 18 10; f3bd72 5 5 16 8; fffaf0 7 7 8 1; fffaf0 7 9 5 1; 302745 17 7 3 1;
    302745 17 8 1 1; 302745 19 8 1 1; 302745 17 9 3 1; 302745 17 10 1 1; 302745 19 10 1 1;
    302745 17 11 3 1; f7e7c4 21 4 2 2; f7e7c4 20 6 3 2; f7e7c4 21 8 2 2; f7e7c4 20 10 3 2;
    f7e7c4 21 12 2 2`,
  ),
  // Mira's folded ticket with the one readable number.
  mira: art(
    28,
    18,
    `302745 3 3 22 12; fff1c7 4 4 20 10; e0cfa0 13 4 2 10; 8fb6d8 5 5 4 3; 8fb6d8 18 10 5 3;
    302745 6 9 1 3; 302745 8 9 1 3; 302745 7 11 1 1; 302745 10 9 1 4; 302745 16 5 3 1;
    302745 18 6 1 3`,
  ),
  // Three apples in a row.
  apples: art(
    28,
    18,
    `302745 2 7 7 8; ec555f 3 8 5 6; ff9aa0 4 9 1 2; 438462 5 5 1 2; 302745 11 7 7 8;
    88b860 12 8 5 6; c8e89a 13 9 1 2; 438462 14 5 1 2; 302745 20 7 7 8; ec555f 21 8 5 6;
    ff9aa0 22 9 1 2; 438462 23 5 1 2; b98155 0 15 28 2`,
  ),
}

// Card colors match the notes on the wall in office.js.
const card = (id, color, picture, title, lines, extra = {}) => ({
  id,
  color,
  picture: pictures[picture],
  title,
  lines,
  ...extra,
})
// Lines are plain text, a leading dash marks the signature. An array is a
// comment somebody added by hand.
// done: solved cases, w: the world with the finds from the crate.
export function notes(done, w = {}) {
  const teddy = (w.finds || []).includes(1)
  const strips = 6 - (w.strips || 0)
  const list = [
    card(
      'nachhilfe',
      'gelb',
      'sets',
      'Mathe-Nachhilfe',
      [
        'Mengen, Logik und alles, wovor dir graut. Die erste Stunde ist gratis. Ich bringe ein Whiteboard mit, du bringst Kaffee mit.',
        'T., zu finden in Studio 12. Meistens nachts.',
        ...(done >= 88
          ? [['Er meint das mit dem Whiteboard ernst.', 'Milo']]
          : []),
      ],
      { strips },
    ),
    done < 25
      ? card('licht', 'rosa', 'light', 'Aushilfe gesucht', [
          'Für ein Lichtpult, an dem niemand sitzt. Du brauchst ein gutes Auge, schwarzes Klebeband und keine Angst im Dunkeln.',
          'Bitte bei Milo in der Regie melden.',
          [
            'Da war gestern jemand mit einem grauen Koffer. Hat aber keinen Namen gesagt.',
            'Juna',
          ],
        ])
      : card('licht2', 'rosa', 'light', 'Lichtpult: besetzt!', [
          'Für ein Lichtpult, an dem niemand sitzt.',
          ['Jetzt sitzt jemand dran. Danke, Ida!', 'Milo'],
          ['Das Klebeband war übrigens meins.', 'Ida'],
        ]),
    card('teddy', 'weiss', 'teddy', 'Vermisst: Teddy', [
      'Braun, weich, sehr höflich. Er trägt eine Eintrittskarte um den Hals und hört auf „Herr Direktor“.',
      'Wer ihn sieht, gibt ihn bitte im Fundbüro ab.',
      ...(teddy
        ? [
            [
              'Er sitzt drüben in der Krimskrams-Kiste. Es geht ihm gut.',
              'ein Finder',
            ],
          ]
        : [['Hat schon jemand in der Kiste im Fundbüro nachgesehen?', 'Nika']]),
    ]),
    card('brot', 'gruen', 'bread', 'An den Brotdieb', [
      'Wer am Dienstag mein Käsebrot aus dem Kühlschrank genommen hat: Ich hebe alle Belege auf. Wirklich alle.',
      '– Ari',
      ['Es war Milo.', 'Nika'],
      ['War ich nicht!', 'Milo'],
      ['Auf deinem Pullover klebt Käse.', 'Juna'],
    ]),
    card('foto', 'weiss', 'photo', 'Foto: Erste Nacht', [
      'Ein altes Foto vom großen Saal. Ein Mann steht am Mikrofon und winkt jemandem hinter der Kamera.',
      'Auf der Rückseite steht: „Vor dem ersten Wort tief Luft holen.“',
      ['Bitte hängen lassen. Das ist mein Papa.', 'Juna'],
    ]),
    card('zeichen', 'weiss', 'sign', 'Wer kennt dieses A?', [
      'Dieses Zeichen steht auf der Rückseite von allen alten Bühnenplänen. Niemand weiß, wer es gemalt hat.',
      'Hinweise bitte an Milo.',
      ['Ich habe es schon einmal gesehen. Auf einer nassen Karte.', 'Juna'],
      ...(done >= 49
        ? [['Plattenarchiv. Fragt nicht, woher ich das weiß.', 'Ida']]
        : []),
    ]),
    done <= 86
      ? card('idee', 'gelb', 'week', 'Idee für später', [
          'Eine ganze Woche Kino. Jeden Abend ein anderer Film. Zu groß für uns?',
          '– Juna',
          ['Viel zu groß.', 'Ari'],
          ['Also ja.', 'Juna'],
          [
            'Wer macht das Licht? Wer macht die Kasse? Wer macht Popcorn?',
            'Milo',
          ],
        ])
      : card('woche', 'gelb', 'week', 'Festivalwoche!', [
          'Eine ganze Woche Kino. Jeden Abend ein anderer Film.',
          ['Ich nehme alles zurück. Es ist genau richtig groß.', 'Ari'],
          ['Popcorn ist immer noch offen.', 'Milo'],
        ]),
    card('pizza', 'rosa', 'pizza', 'Pizza von nebenan', [
      'Zwei Pizzen bestellen, zwei Pizzen bekommen. Das ist unser Versprechen.',
      'Online-Bestellung: kommt bald. Das sagen wir allerdings seit drei Jahren.',
      [
        'Deren Bestellzettel würde ich gern einmal aufräumen.',
        'T. aus Studio 12',
      ],
    ]),
    card('verein', 'gruen', 'triangle', 'Triangel gesucht', [
      'Der Musikverein sucht jemanden für die Triangel. Noten lesen hilft. Zählen können hilft mehr.',
      'Probe jeden Donnerstag, danach gibt es Kuchen.',
      '– Nika',
      ['Wie viele Einsätze hat man da?', 'Milo'],
      ['Einen. Aber der muss sitzen.', 'Nika'],
    ]),
    card('giessen', 'gruen', 'plant', 'Gießplan', [
      'Montag: Juna. Dienstag: Nika. Mittwoch: entfällt, es regnet.',
      '– Milo',
      ['Die Pflanze steht drinnen, Milo.', 'Nika'],
      ['Sie hat mich angeseufzt. Ich gieße jetzt täglich.', 'Ari'],
    ]),
    card('keller', 'weiss', 'cellar', 'Licht im Keller', [
      'Wer auch immer zuletzt im Keller war: Bitte das Licht ausmachen. Unter der Tür ist es seit Tagen hell.',
      ['Ich habe gar keinen Schlüssel für den Keller.', 'Nika'],
      ['Ich auch nicht.', 'Juna'],
      done >= 87
        ? ['Gefunden! Da unten steht ein ganzes Filmarchiv.', 'Juna']
        : ['Dann hat es wohl jemand von innen angemacht.', 'Milo'],
    ]),
    card('karte', 'gelb', 'ticket', 'Halbe Kinokarte', [
      'Beim Fegen gefunden: eine halbe Kinokarte, Platz 8. Die Reihe steht auf der anderen Hälfte.',
      'Wer die andere Hälfte hat, darf sich gern melden. Auch nach dreißig Jahren.',
      ['Schaut mal unter die Sofakissen. Da liegt immer etwas.', 'Milo'],
    ]),
  ]
  // Later arrivals push in at the front, like on a real board.
  if (done >= 12)
    list.unshift(
      card('aepfel', 'gruen', 'apples', 'Hannes Angebot', [
        'Nur diese Woche: drei Äpfel zum Preis von drei Äpfeln.',
        'Obststand am Markt, gleich neben der gestreiften Markise.',
        '– Hanne',
        ['Ich habe nachgerechnet. Es stimmt.', 'Ari'],
      ]),
    )
  if (done >= 86)
    list.unshift(
      card('mira', 'weiss', 'mira', 'Miras Karte', [
        'Die Karte mit dem Knick. Nach der Premiere hat Mira sie hier aufgehängt.',
        'Nur eine Zahl ist noch lesbar. Mehr war auch nicht nötig.',
        ['Danke, dass ihr aufgemacht habt.', 'Mira'],
      ]),
    )
  return list
}

export function pinboard({ w, save, show, esc, cue, solved }) {
  const cards = () => notes(solved(), w)
  const read = () => (w.read ??= {})
  const face = (n) =>
    '<i class="pin" aria-hidden="true"></i><span class="picture">' +
    n.picture +
    '</span>'
  function open() {
    show(
      'Pinnwand',
      '<div class="pinboard"><div class="cork">' +
        cards()
          .map(
            (n) =>
              '<button class="note ' +
              n.color +
              (read()[n.id] ? '' : ' fresh') +
              '" data-note="' +
              n.id +
              '">' +
              face(n) +
              '<b>' +
              esc(n.title) +
              '</b></button>',
          )
          .join('') +
        '</div><div class="noteview" hidden></div></div>',
    )
    const board = document.querySelector('.pinboard')
    const pane = board.querySelector('.noteview')
    let from
    const back = () => {
      pane.hidden = true
      from?.focus({ preventScroll: true })
    }
    const paint = (n, still = false) => {
      const strips =
        n.strips === undefined
          ? ''
          : '<div class="strips">' +
            Array.from({ length: 6 }, (_, i) =>
              i < n.strips
                ? '<button data-strip aria-label="Zettel abreißen">Studio 12</button>'
                : '<i></i>',
            ).join('') +
            '</div>'
      pane.innerHTML =
        '<article class="note open ' +
        (still ? 'still ' : '') +
        n.color +
        '">' +
        face(n) +
        '<h1>' +
        esc(n.title) +
        '</h1>' +
        n.lines
          .map((l) =>
            Array.isArray(l)
              ? '<p class="scribble">' +
                esc(l[0]) +
                ' <small>' +
                esc(l[1]) +
                '</small></p>'
              : '<p' +
                (l.startsWith('– ') ? ' class="sign"' : '') +
                '>' +
                esc(l) +
                '</p>',
          )
          .join('') +
        strips +
        '<button class="back">Zurück zur Pinnwand</button></article>'
      pane.hidden = false
      pane.querySelector('.back').focus({ preventScroll: true })
    }
    board.onclick = (e) => {
      const strip = e.target.closest('[data-strip]')
      if (strip) {
        w.strips = Math.min(6, (w.strips || 0) + 1)
        save()
        cue('tap')
        return paint(
          cards().find((n) => n.id === from.dataset.note),
          true,
        )
      }
      const note = e.target.closest('[data-note]')
      if (note) {
        from = note
        read()[note.dataset.note] = true
        note.classList.remove('fresh')
        save()
        cue('tap')
        return paint(cards().find((n) => n.id === note.dataset.note))
      }
      // The button or a click beside the open note leads back.
      if (e.target.closest('.back') || e.target === pane) back()
    }
    board.onkeydown = (e) => {
      if (e.key !== 'Escape' || pane.hidden) return
      e.preventDefault()
      e.stopPropagation()
      back()
    }
  }
  return { open }
}
