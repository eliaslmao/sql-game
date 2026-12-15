// Things in Studio 11 that answer when you poke them: the crate of odds and
// ends, the suitcases and parcels in the Fundbüro and the water cooler.
const art = (w, h, body) =>
  '<svg viewBox="0 0 ' +
  w +
  ' ' +
  h +
  '" aria-hidden="true" shape-rendering="crispEdges">' +
  body +
  '</svg>'

// [name, text, picture]
export const finds = [
  [
    'Quietscheente',
    'Eine Quietscheente mit Sonnenbrille. Auf dem Bauch steht „Technik, bitte nicht waschen“.',
    art(
      16,
      14,
      '<path fill="#302745" d="M6 0h7v3h3v4h-3v1h3v5h-2v1H2v-1H1V7h1V6h4z"/><path fill="#ffcb74" d="M7 1h5v6H7zM2 7h2v2h9v3h-1v1H3v-1H2z"/><path fill="#ef8a4c" d="M12 4h3v2h-3z"/><path fill="#302745" d="M7 3h5v2H7z"/><path fill="#ffe7a4" d="M4 9h5v1H4z"/>',
    ),
  ],
  [
    'Teddy',
    'Ein Teddy mit Eintrittskarte um den Hals. Reihe 3, Platz 8. Bezahlt hat er offenbar selbst.',
    art(
      14,
      16,
      '<path fill="#302745" d="M1 0h4v1h4V0h4v4h-1v4h1v7H1V8h1V4H1z"/><path fill="#c98a4b" d="M2 1h2v2H2zm8 0h2v2h-2zM3 2h8v6H3zM2 9h10v5H2z"/><path fill="#f1cf9a" d="M5 5h4v2H5zM5 10h4v3H5z"/><path fill="#302745" d="M4 4h1v1H4zm5 0h1v1H9zM6 5h2v1H6z"/>',
    ),
  ],
  [
    'Filmrolle',
    'Eine leere Filmrolle. Milo würde sagen: Da fehlt die Hauptsache. Trotzdem wirft er sie nie weg.',
    art(
      16,
      16,
      '<path fill="#302745" d="M4 0h8v1h3v3h1v8h-1v3h-3v1H4v-1H1v-3H0V4h1V1h3z"/><path fill="#b7b2c7" d="M4 1h8v1h2v2h1v8h-1v2h-2v1H4v-1H2v-2H1V4h1V2h2z"/><path fill="#302745" d="M6 2h4v4H6zM2 7h4v4H2zm8 0h4v4h-4zM6 11h4v3H6zM7 7h2v2H7z"/>',
    ),
  ],
  [
    'Schneekugel',
    'Eine Schneekugel mit dem Kinoplatz darin. Wenn du sie schüttelst, regnet es. Natürlich.',
    art(
      14,
      16,
      '<path fill="#302745" d="M4 0h6v1h2v2h1v7h-1v2h1v4H1v-4h1v-2H1V3h1V1h2z"/><path fill="#8fd3ef" d="M4 1h6v1h2v7h-1v2H3V9H2V2h2z"/><path fill="#5a527f" d="M4 6h6v5H4zM6 4h2v2H6z"/><path fill="#ffd472" d="M5 8h1v1H5zm3 0h1v1H8z"/><path fill="#fff" d="M3 4h1v1H3zm6-1h1v1H9zm1 4h1v1h-1z"/><path fill="#ca824d" d="M2 13h10v2H2z"/>',
    ),
  ],
  [
    'Einzelner Handschuh',
    'Ein linker Handschuh. Auf dem Zettel daran steht: „Der rechte war schon mal hier.“',
    art(
      14,
      16,
      '<path fill="#302745" d="M3 1h7v5h3v5h-2v5H2V2h1z"/><path fill="#cd6e74" d="M4 2h5v5h3v3h-2v2H3V3h1z"/><path fill="#fffaf0" d="M3 12h7v3H3z"/><path fill="#9c4257" d="M6 2h1v4H6z"/>',
    ),
  ],
  [
    'Papierkrone',
    'Eine Papierkrone aus der letzten Premierennacht. Innen hat jemand „Chef für einen Tag“ hineingeschrieben.',
    art(
      16,
      12,
      '<path fill="#302745" d="M0 1h3v2h2v1h1V2h1V0h2v2h1v2h1V3h2V1h3v11H0z"/><path fill="#ffcb74" d="M1 2h1v2h2v2h3V3h2v3h3V4h2V2h1v9H1z"/><path fill="#ec555f" d="M7 7h2v2H7z"/><path fill="#6fe4d2" d="M3 8h1v1H3zm9 0h1v1h-1z"/>',
    ),
  ],
  [
    'Kassette',
    'Eine Kassette mit der Aufschrift „Regen, Seite B“. Seite A klingt wahrscheinlich genauso.',
    art(
      16,
      12,
      '<path fill="#302745" d="M0 0h16v12H0z"/><path fill="#7b6fa8" d="M1 1h14v10H1z"/><path fill="#fffaf0" d="M2 2h12v3H2z"/><path fill="#302745" d="M3 3h8v1H3zM3 6h10v3H3z"/><path fill="#e8bb7a" d="M4 7h2v1H4zm6 0h2v1h-2z"/>',
    ),
  ],
  [
    'Schlüsselbund',
    'Sieben Schlüssel an einem Ring. Ein Schild sagt: „Passt nirgends, aber man weiß ja nie.“',
    art(
      16,
      16,
      '<path fill="#302745" d="M4 0h6v2h2v6h-2v1h2v7H7V9H6v7H1V8h1V2h2z"/><path fill="#c9c4d6" d="M5 1h4v1H5zM3 3h1v4H3zm7 0h1v4h-1zM5 7h4v1H5z"/><path fill="#ffcb74" d="M2 9h3v2H4v4H3v-4H2z"/><path fill="#8fd3ef" d="M8 10h3v2h-1v3H9v-3H8z"/>',
    ),
  ],
  [
    'Würfel',
    'Ein Würfel, auf dem jede Seite eine Sechs zeigt. Ari sucht ihn vermutlich.',
    art(
      14,
      14,
      '<path fill="#302745" d="M0 0h14v14H0z"/><path fill="#fffaf0" d="M1 1h12v12H1z"/><path fill="#d8cfbf" d="M1 11h12v2H1z"/><path fill="#302745" d="M3 2h2v2H3zm0 4h2v2H3zm0 4h2v2H3zm6-8h2v2H9zm0 4h2v2H9zm0 4h2v2H9z"/>',
    ),
  ],
  [
    'Banane aus Plastik',
    'Eine Plastikbanane. Hanne vom Obststand hat dreimal bestätigt, dass sie nicht von ihr ist.',
    art(
      16,
      14,
      '<path fill="#302745" d="M10 0h4v3h1v5h-1v3h-2v2H9v1H3v-1H1v-4h4V8h3V6h1V3h1z"/><path fill="#ffd472" d="M11 3h2v5h-1v2h-2v2H8v1H4v-1H2v-2h4V9h3V7h1V4h1z"/><path fill="#8a6a3c" d="M11 1h2v1h-2z"/>',
    ),
  ],
  [
    'Regenschirm',
    'Ein Regenschirm mit einem Loch genau in der Mitte. Dafür ist er innen trocken. Fast.',
    art(
      16,
      16,
      '<path fill="#302745" d="M7 0h2v1h3v1h2v2h2v5H9v5H8v2H4v-3h2v1h1V9H0V4h2V2h2V1h3z"/><path fill="#cd6e74" d="M5 2h6v1h2v2h2v3H1V5h2V3h2z"/><path fill="#ff9aa0" d="M5 3h2v5H5z"/><path fill="#302745" d="M9 4h2v2H9z"/>',
    ),
  ],
  [
    'Knopf',
    'Ein einzelner Knopf mit vier Löchern. Laut Zettel gehört er „zu etwas Blauem“.',
    art(
      12,
      12,
      '<path fill="#302745" d="M3 0h6v1h2v2h1v6h-1v2H9v1H3v-1H1V9H0V3h1V1h2z"/><path fill="#6ba2e3" d="M3 1h6v1h1v1h1v6h-1v1H9v1H3v-1H2V9H1V3h1V2h1z"/><path fill="#302745" d="M4 4h1v1H4zm3 0h1v1H7zM4 7h1v1H4zm3 0h1v1H7z"/>',
    ),
  ],
]
export const crate = art(
  18,
  16,
  '<path fill="#302745" d="M4 0h4v3h3V1h4v5h3v10H0V6h4z"/><path fill="#ffcb74" d="M12 2h2v4h-2z"/><path fill="#cd6e74" d="M5 1h2v5H5z"/><path fill="#b98155" d="M1 7h16v8H1z"/><path fill="#daa06f" d="M1 7h16v1H1z"/><path fill="#7d4f3c" d="M1 11h16v1H1z"/><path fill="#96623f" d="M2 8h2v7H2zm12 0h2v7h-2z"/>',
)

// [name, role, lines, picture]
export const things = {
  koffer: [
    'Zwei Koffer',
    'Fundbüro',
    [
      'Der türkise Koffer rasselt leise. Auf dem Anhänger steht nur „Vorsicht, Puzzle“.',
      'Der rote Koffer hat ein Zahlenschloss. Viermal die Null geht nicht. Eins, zwei, drei, vier auch nicht. Schade.',
      'An beiden Griffen hängt derselbe Fluganhänger. Zwei Koffer, eine Reise, niemand hat nachgefragt.',
    ],
    art(
      16,
      16,
      '<path fill="#302745" d="M5 0h6v4h4v11h-1v1h-2v-1H4v1H2v-1H1V4h4z"/><path fill="#765953" d="M6 1h4v3H6z"/><path fill="#77c3b4" d="M2 5h12v9H2z"/><path fill="#302745" d="M4 5h1v9H4zm7 0h1v9h-1z"/><path fill="#ffe8bc" d="M6 8h4v3H6z"/>',
    ),
  ],
  regal1: [
    'Paketregal A bis M',
    'Fundbüro',
    [
      'Die Pakete sind nach Datum sortiert. Das älteste trägt einen Stempel von vor sechs Jahren.',
      'Auf einem Karton steht „Nicht stapeln“. Er liegt ganz unten.',
      'Ein Paket ist an „Den netten Menschen vom Einlass“ adressiert. Das könnte jeder sein.',
    ],
  ],
  regal2: [
    'Paketregal N bis Z',
    'Fundbüro',
    [
      'Hier liegen die Fundstücke ohne Namen. Also fast alles.',
      'Ein Karton ist leer. Auf dem Zettel steht: „Inhalt wurde abgeholt, Karton nicht.“',
      'Zwischen zwei Paketen klemmt eine Postkarte vom Meer. Darauf scheint die Sonne.',
    ],
  ],
  wasser: [
    'Wasserspender',
    'Studio 11',
    [
      'Blubb. Du trinkst einen Becher kaltes Wasser.',
      'Der Spender gluckert zufrieden. Er hat heute mehr geredet als Ari.',
      'Du füllst den Becher randvoll. Am Pappbecher steht mit Filzstift „Milo, bitte mitnehmen“.',
      'Das Wasser ist eiskalt. Kurz bist du hellwach. Für echte Energie brauchst du trotzdem Kaffee oder dein Bett.',
    ],
    art(
      12,
      18,
      '<path fill="#302745" d="M2 0h8v7h2v11H0V7h2z"/><path fill="#8fd3ef" d="M3 1h6v6H3z"/><path fill="#c9f0ff" d="M4 2h1v4H4z"/><path fill="#d9dbe8" d="M1 8h10v9H1z"/><path fill="#5aa6cb" d="M3 10h2v2H3z"/><path fill="#ec555f" d="M7 10h2v2H7z"/><path fill="#9a9cb5" d="M1 15h10v2H1z"/>',
    ),
  ],
}
const parcel = art(
  16,
  14,
  '<path fill="#302745" d="M0 0h16v14H0z"/><path fill="#d39265" d="M1 1h14v12H1z"/><path fill="#e8bb7a" d="M1 1h14v3H1z"/><path fill="#875751" d="M7 1h2v7H7z"/><path fill="#ffe8bc" d="M9 8h5v4H9z"/><path fill="#875751" d="M10 9h3v1h-3z"/>',
)
things.regal1.push(parcel)
things.regal2.push(parcel)

// The crate first shows everything once, then repeats in the same order.
export function rummage(w) {
  const seen = (w.finds ??= [])
  const open = finds.map((_, i) => i).filter((i) => !seen.includes(i))
  const n = (w.dug = (w.dug || 0) + 1)
  // A fixed stride mixes the order without a random generator.
  const i = open.length ? open[(n * 5) % open.length] : (n * 5) % finds.length
  const isNew = open.length > 0
  if (isNew) seen.push(i)
  return { find: finds[i], isNew, count: seen.length, total: finds.length }
}
