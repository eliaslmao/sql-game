// Dates are stored as UTC days. One hour is 1/24 of a day.
export const day = (s) => Date.parse(s + 'Z') / 86400000
export const today = day('2026-03-06T18:00')
export function setup(v = 0, task) {
  const alt = !!v
  return {
    buchung: [
      'nr INTEGER PRIMARY KEY, gast TEXT, termin INTEGER, raum TEXT, beginn DATE, storno TEXT, platz INTEGER',
      [
        [
          417,
          alt ? 'Lale Kern' : 'Mira Maier',
          11,
          'Aula',
          day('2026-03-06T19:00'),
          null,
          8,
        ],
        [418, 'Ben Mayer', 11, 'Aula', day('2026-03-06T19:00'), 'J', null],
        [
          419,
          'Sami Kurz',
          12,
          'Deck',
          day('2026-03-06T20:00'),
          null,
          alt ? 9 : 7,
        ],
        [420, 'Ada Mailer', 12, 'Deck', day('2026-03-06T20:00'), null, null],
        [421, 'Ben Mayer', 12, 'Deck', day('2026-03-06T20:00'), null, 10],
        [422, 'Mira Maier', 13, 'Studio', day('2026-03-07T21:15'), null, 2],
        ...(alt
          ? [[423, 'Ida Maier', 11, 'Archiv', day('2026-03-06T18:00'), null, 5]]
          : []),
      ],
    ],
    team: [
      'id INTEGER PRIMARY KEY, vorname TEXT, nachname TEXT, gehalt INTEGER, gebdat DATE, fk_chef INTEGER, abt INTEGER',
      [
        [1, 'Ada', 'Winter', 4200, day('1985-03-01T00:00'), null, 1],
        [2, 'Milo', 'Maier', alt ? 3500 : 3200, day('1996-02-29T00:00'), 1, 1],
        [3, 'Nika', 'Grün', 3200, day('1999-03-07T00:00'), 1, 2],
        [4, 'Juna', 'Kurz', 2800, day('2000-03-06T00:00'), 2, 1],
        [5, 'Ari', 'Kurz', alt ? 3600 : 2900, day('1993-10-10T00:00'), 3, 2],
        [6, 'Ida', 'Wolff', 2700, day('1998-02-27T00:00'), null, null],
        ...(alt
          ? [[7, 'Ina', 'Grün', 4200, day('1984-03-02T00:00'), 1, 2]]
          : []),
      ],
    ],
    bereich: [
      'abt INTEGER PRIMARY KEY, titel TEXT',
      [
        [1, 'Einlass'],
        [2, 'Bühne'],
        [3, 'Licht'],
      ],
    ],
    flug: [
      'id INTEGER PRIMARY KEY, start TEXT, ziel TEXT, abflug DATE, ankunft DATE, pilot INTEGER, copilot INTEGER',
      [
        [
          31,
          'VIE',
          'AMS',
          day('2026-03-06T07:00'),
          day('2026-03-06T09:00'),
          1,
          2,
        ],
        [
          32,
          'AMS',
          'VIE',
          day('2026-03-06T10:00'),
          day('2026-03-06T12:00'),
          2,
          1,
        ],
        [
          33,
          'AMS',
          'VIE',
          day('2026-03-06T09:30'),
          day('2026-03-06T11:30'),
          3,
          4,
        ],
        [
          34,
          'LHR',
          'AMS',
          day('2026-03-06T08:00'),
          day('2026-03-06T09:30'),
          5,
          6,
        ],
        [
          35,
          'AMS',
          'VIE',
          day('2026-03-06T21:00'),
          day('2026-03-06T23:00'),
          1,
          3,
        ],
        ...(alt
          ? [
              [
                36,
                'AMS',
                'VIE',
                day('2026-03-06T15:00'),
                day('2026-03-06T17:00'),
                1,
                2,
              ],
            ]
          : []),
      ],
    ],
    reservierung: [
      'nr INTEGER PRIMARY KEY, fk_flug INTEGER REFERENCES flug(id)',
      [
        [7, 32],
        [8, 32],
        [9, alt ? 35 : 33],
      ],
    ],
    koffer: [
      'nr INTEGER PRIMARY KEY, fk_flug INTEGER, kg INTEGER',
      [
        [1, 32, 12],
        [2, 32, alt ? 35 : 20],
        [3, 33, 12],
        [4, 35, 7],
        [5, 35, 8],
        [6, null, 15],
      ],
    ],
    kunde: [
      'id INTEGER PRIMARY KEY, name TEXT',
      [
        [1, 'Studio 11'],
        [2, 'Deck'],
        [3, 'Transit'],
      ],
    ],
    rechnung: [
      'nr INTEGER PRIMARY KEY, fk_kunde INTEGER REFERENCES kunde(id) ON DELETE SET NULL',
      [
        [10, 1],
        [11, 1],
        [12, alt ? 3 : 2],
        [13, null],
      ],
    ],
    produkt: [
      'id INTEGER PRIMARY KEY, name TEXT, preis INTEGER, mwst INTEGER',
      [
        [1, 'Kaffee', 3, 20],
        [2, 'Brot', 4, 10],
        [3, 'Suppe', alt ? 10 : 7, 10],
        [4, 'Saft', 5, 20],
      ],
    ],
    posten: [
      'fk_rechnung INTEGER, fk_produkt INTEGER, menge INTEGER',
      [
        [10, 1, 6],
        [10, 2, 2],
        [11, 3, alt ? 6 : 3],
        [12, 2, 3],
        [12, 1, 1],
        [13, 1, 1],
      ],
    ],
    konto: [
      'id INTEGER PRIMARY KEY, saldo INTEGER',
      [
        [1, alt ? 120 : 100],
        [2, 30],
      ],
    ],
    // Act III: Ari's festival list keeps everything in one table.
    // Variant 0: Nachtzug has two prices, Ada is listed twice, Mira and Ida share a phone.
    // Variant 1: Nachtzug and Regenkino have two prices, Sami is listed twice.
    festival: [
      'gast TEXT, telefon TEXT, film TEXT, preis INTEGER, saal TEXT, plaetze INTEGER, karten INTEGER',
      alt
        ? [
            ['Lale Kern', '0664 555', 'Nachtzug', 9, 'Aula', 120, 2],
            ['Lale Kern', '0664 555', 'Sternfahrt', 5, 'Dach', 60, 1],
            ['Ben Mayer', '0650 222', 'Nachtzug', 8, 'Aula', 120, 1],
            ['Ben Mayer', '0650 222', 'Kurzfilmnacht', 6, 'Keller', 25, 2],
            ['Sami Kurz', '0699 333', 'Nachtzug', 9, 'Aula', 120, 3],
            ['Sami Kurz', '0699 333', 'Nachtzug', 9, 'Aula', 120, 3],
            ['Sami Kurz', '0699 333', 'Regenkino', 7, 'Deck', 40, 2],
            ['Ada Mailer', '0699 333', 'Regenkino', 6, 'Deck', 40, 1],
            ['Mira Maier', '0664 111', 'Mondlicht', 8, 'Deck', 40, 2],
          ]
        : [
            ['Mira Maier', '0664 111', 'Nachtzug', 9, 'Aula', 120, 2],
            ['Mira Maier', '0664 111', 'Regenkino', 7, 'Deck', 40, 1],
            ['Ben Mayer', '0650 222', 'Nachtzug', 9, 'Aula', 120, 1],
            ['Ben Mayer', '0650 222', 'Kurzfilmnacht', 6, 'Keller', 25, 2],
            ['Sami Kurz', '0699 333', 'Nachtzug', 8, 'Aula', 120, 3],
            ['Sami Kurz', '0699 333', 'Mondlicht', 8, 'Aula', 120, 2],
            ['Ada Mailer', '0676 444', 'Regenkino', 7, 'Deck', 40, 1],
            ['Ada Mailer', '0676 444', 'Regenkino', 7, 'Deck', 40, 1],
            ['Ida Maier', '0664 111', 'Nachtzug', 9, 'Aula', 120, 1],
          ],
    ],
    // The cleaned tables after the decomposition.
    film: [
      'titel TEXT PRIMARY KEY, preis INTEGER, fk_saal TEXT REFERENCES saal(name)',
      alt
        ? [
            ['Nachtzug', 9, 'Aula'],
            ['Sternfahrt', 5, 'Dach'],
            ['Kurzfilmnacht', 6, 'Keller'],
            ['Regenkino', 7, 'Deck'],
            ['Mondlicht', 8, 'Deck'],
          ]
        : [
            ['Nachtzug', 9, 'Aula'],
            ['Regenkino', 7, 'Deck'],
            ['Kurzfilmnacht', 6, 'Keller'],
            ['Mondlicht', 8, 'Aula'],
          ],
    ],
    saal: [
      'name TEXT PRIMARY KEY, plaetze INTEGER',
      [
        ['Aula', 120],
        ['Deck', 40],
        ['Keller', 25],
        ...(alt ? [['Dach', 60]] : []),
        ...(task?.rehearsal ? [['Studio 12', 80]] : []),
      ],
    ],
    // Hanne's deliveries: produkt → sorte is broken once per variant.
    lieferung: [
      'datum DATE, lieferant TEXT, telefon TEXT, produkt TEXT, sorte TEXT, menge INTEGER',
      alt
        ? [
            [
              day('2026-03-05T00:00'),
              'Hof Lindner',
              '0660 10',
              'Äpfel',
              'Obst',
              40,
            ],
            [
              day('2026-03-05T00:00'),
              'Mosterei Bach',
              '0660 30',
              'Saft',
              'Getränk',
              24,
            ],
            [
              day('2026-03-06T00:00'),
              'Mosterei Bach',
              '0660 30',
              'Saft',
              'Obst',
              12,
            ],
            [
              day('2026-03-06T00:00'),
              'Hof Lindner',
              '0660 10',
              'Kürbis',
              'Gemüse',
              10,
            ],
            [
              day('2026-03-06T00:00'),
              'Bäckerei Ost',
              '0660 20',
              'Brezel',
              'Gebäck',
              50,
            ],
            [
              day('2026-03-07T00:00'),
              'Hof Lindner',
              '0660 10',
              'Kürbis',
              'Obst',
              8,
            ],
          ]
        : [
            [
              day('2026-03-05T00:00'),
              'Hof Lindner',
              '0660 10',
              'Äpfel',
              'Obst',
              40,
            ],
            [
              day('2026-03-05T00:00'),
              'Hof Lindner',
              '0660 10',
              'Kürbis',
              'Gemüse',
              12,
            ],
            [
              day('2026-03-05T00:00'),
              'Bäckerei Ost',
              '0660 20',
              'Brezel',
              'Gebäck',
              60,
            ],
            [
              day('2026-03-06T00:00'),
              'Hof Lindner',
              '0660 10',
              'Äpfel',
              'Gemüse',
              30,
            ],
            [
              day('2026-03-06T00:00'),
              'Bäckerei Ost',
              '0660 20',
              'Brezel',
              'Gebäck',
              50,
            ],
            [
              day('2026-03-06T00:00'),
              'Mosterei Bach',
              '0660 30',
              'Saft',
              'Getränk',
              24,
            ],
          ],
    ],
    // Festival helpers: schicht → station → leitung.
    dienst: [
      'helfer INTEGER, name TEXT, schicht TEXT, station TEXT, leitung TEXT',
      alt
        ? [
            [1, 'Ada', 'Früh', 'Kasse', 'Ari'],
            [2, 'Milo', 'Früh', 'Kasse', 'Ari'],
            [2, 'Milo', 'Spät', 'Einlass', 'Juna'],
            [3, 'Nika', 'Nacht', 'Technik', 'Nika'],
            [5, 'Sam', 'Spät', 'Einlass', 'Juna'],
          ]
        : [
            [1, 'Ada', 'Früh', 'Einlass', 'Juna'],
            [1, 'Ada', 'Spät', 'Bar', 'Ari'],
            [2, 'Milo', 'Früh', 'Einlass', 'Juna'],
            [2, 'Milo', 'Nacht', 'Technik', 'Nika'],
            [4, 'Ida', 'Spät', 'Bar', 'Ari'],
          ],
    ],
    // Lost property at the counter in Studio 11. abgeholt names who took it.
    fundsache: [
      'nr INTEGER PRIMARY KEY, ding TEXT, fach INTEGER, abgeholt TEXT',
      alt
        ? [
            [1, 'Marker blau', 2, null],
            [2, 'Handschuh', 1, null],
            [3, 'Marker schwarz', 2, null],
            [4, 'Textmarker grün', 3, null],
            [5, 'Marker rot', 5, 'Ari'],
            [6, 'Brille', 5, null],
          ]
        : [
            [1, 'Regenschirm', 1, null],
            [2, 'Marker schwarz', 4, null],
            [3, 'Marker grün', 4, null],
            [4, 'Marker rot', 2, 'Nika'],
            [5, 'Schal', 3, null],
            [6, 'Textmarker gelb', 4, null],
            [7, 'Kopfhörer', 2, 'Milo'],
          ],
    ],
    // Chapter 13: Tarek's booking system as tables. Two guests share a name.
    gast: [
      'id INTEGER PRIMARY KEY, name TEXT',
      [
        [1, 'Mira Maier'],
        [2, 'Ben Mayer'],
        [3, 'Sami Kurz'],
        [4, 'Ada Mailer'],
        alt ? [5, 'Sami Kurz'] : [5, 'Ben Mayer'],
        [6, 'Lale Kern'],
        alt ? [7, 'Tom Rauch'] : [7, 'Ida Maier'],
      ],
    ],
    vorstellung: [
      'nr INTEGER PRIMARY KEY, fk_film TEXT, beginn DATE',
      [
        [1, 'Nachtzug', day('2026-03-13T19:00')],
        [2, 'Regenkino', day(alt ? '2026-03-13T20:30' : '2026-03-13T21:00')],
        [3, alt ? 'Sternfahrt' : 'Mondlicht', day('2026-03-14T19:00')],
        [4, 'Kurzfilmnacht', day('2026-03-14T22:00')],
        [5, 'Nachtzug', day(alt ? '2026-03-15T18:30' : '2026-03-15T20:00')],
      ],
    ],
    // preis is the price paid at booking time.
    ticket: [
      'fk_gast INTEGER, fk_vorstellung INTEGER, preis INTEGER',
      alt
        ? [
            [1, 2, 7],
            ...(task?.rehearsal ? [[null, 2, 7]] : []),
            [1, 3, 5],
            [1, 5, 9],
            [2, 4, 6],
            [3, 1, 9],
            [3, 5, 9],
            [4, 1, 8],
            [5, 2, 7],
            [7, 3, 5],
            [7, 4, 6],
          ]
        : [
            [1, 1, 8],
            [1, 3, 8],
            [1, 4, 6],
            [2, 1, 9],
            [2, 2, 7],
            [3, 5, 9],
            [4, 2, 7],
            [5, 4, 6],
            [7, 1, 9],
          ],
    ],
    saalwart: [
      'id INTEGER PRIMARY KEY, name TEXT, fk_saal TEXT REFERENCES saal(name)',
      [
        [1, 'Kim Roth', 'Aula'],
        [2, 'Lu Brandt', alt ? 'Keller' : 'Deck'],
      ],
    ],
    presse: [
      'fk_gast INTEGER PRIMARY KEY, ausweis TEXT',
      alt
        ? [
            [2, 'P-208'],
            [4, 'P-219'],
            [7, 'P-231'],
          ]
        : [
            [3, 'P-104'],
            [6, 'P-117'],
          ],
    ],
    // Chapter 17: sales from both studios after the network split.
    verkauf: [
      'nr INTEGER PRIMARY KEY, platz TEXT, studio INTEGER, zeit TEXT',
      alt
        ? [
            [1, 'A-07', 11, '19:02'],
            [2, 'A-08', 12, '19:03'],
            [3, 'B-02', 11, '19:03'],
            [4, 'A-07', 12, '19:04'],
            [5, 'C-11', 12, '19:05'],
            [6, 'B-02', 12, '19:05'],
            [7, 'B-02', 11, '19:06'],
            [8, 'C-12', 11, '19:07'],
          ]
        : [
            [1, 'A-03', 11, '19:01'],
            [2, 'A-04', 12, '19:01'],
            [3, 'B-09', 11, '19:02'],
            [4, 'A-03', 12, '19:03'],
            [5, 'C-01', 11, '19:04'],
            [6, 'C-01', 12, '19:04'],
            [7, 'B-10', 12, '19:06'],
          ],
    ],
    // One row per word on a guest's feedback card (MapReduce in SQL).
    feedback: [
      'karte INTEGER, wort TEXT',
      alt
        ? [
            [1, 'laut'],
            [1, 'super'],
            [2, 'kino'],
            [2, 'laut'],
            [3, 'laut'],
            [3, 'super'],
            [3, 'laut'],
            [4, 'kalt'],
          ]
        : [
            [1, 'kino'],
            [1, 'super'],
            [1, 'kino'],
            [2, 'super'],
            [2, 'laut'],
            [3, 'kino'],
            [3, 'laut'],
            [3, 'kino'],
            [4, 'kalt'],
          ],
    ],
    // The second server cabinet: what Nika ordered and what came off the van.
    bestellt: [
      'teil TEXT, menge INTEGER',
      [
        ['Schrank', 1],
        ['Server', 2],
        ['Switch', 1],
        ['Kabelsatz', 4],
        ...(alt ? [['Lüfter', 2]] : [['Netzteil', 2]]),
      ],
    ],
    geliefert: [
      'teil TEXT, menge INTEGER',
      alt
        ? [
            ['Schrank', 1],
            ['Server', 2],
            ['Kabelsatz', 4],
          ]
        : [
            ['Schrank', 1],
            ['Server', 1],
            ['Switch', 1],
            ['Kabelsatz', 4],
          ],
    ],
    dual: ['dummy TEXT', [['X']]],
  }
}
export function display(v) {
  if (typeof v === 'number' && v > 15000 && v < 25000 && v % 1 !== 0)
    return new Date(Math.round(v * 86400000))
      .toISOString()
      .slice(0, 16)
      .replace('T', ' ')
  return v === null ? 'NULL' : String(v)
}

// Chapter XVIII "Messwerte": guest feedback as documents for the simulated
// MongoDB shell. Fields vary from document to document, as in a document
// store. Variant 1 changes stars and films, so fixed answers stand out.
export function documents(v = 0) {
  const alt = !!v
  const feedback = [
    {
      _id: 1,
      gast: 'Mira Maier',
      film: 'Nachtzug',
      sterne: alt ? 4 : 5,
      text: 'Bester Abend seit Jahren',
      kanal: 'App',
    },
    {
      _id: 2,
      gast: 'Ben Mayer',
      film: 'Mondlicht',
      sterne: alt ? 1 : 2,
      text: 'Im Saal war es zu kalt',
      kanal: 'Karte',
    },
    {
      _id: 3,
      gast: 'Lale Kern',
      film: alt ? 'Mondlicht' : 'Nachtzug',
      sterne: alt ? 5 : 4,
      kanal: 'App',
    },
    {
      _id: 4,
      gast: 'Sami Kurz',
      film: 'Kurzfilmnacht',
      sterne: alt ? 2 : 3,
      text: 'Der Ton war zu leise',
      kanal: 'App',
      antwort: 'Wir drehen lauter',
    },
    {
      _id: 5,
      gast: 'Ida Maier',
      film: 'Mondlicht',
      sterne: alt ? 3 : 1,
      text: 'Mein Ticket war doppelt gebucht',
      kanal: 'Karte',
    },
    {
      _id: 6,
      gast: 'Tom Rauch',
      film: alt ? 'Nachtzug' : 'Kurzfilmnacht',
      sterne: alt ? 4 : 5,
      kanal: 'Karte',
    },
    {
      _id: 7,
      gast: 'Ole Brandt',
      film: 'Nachtzug',
      sterne: 2,
      text: 'Zu lange Schlange am Einlass',
      kanal: 'App',
    },
  ]
  // The same feedback embedded in one document per film.
  const halls = { Nachtzug: 'Aula', Mondlicht: 'Aula', Kurzfilmnacht: 'Keller' }
  const filme = Object.entries(halls).map(([titel, saal], i) => ({
    _id: i + 1,
    titel,
    saal,
    feedback: feedback
      .filter((d) => d.film === titel)
      .map((d) => ({ gast: d.gast, sterne: d.sterne })),
  }))
  return { feedback, filme }
}

// Chapter XVIII: temperatures from Hanne's cold room for the simulated
// InfluxDB. One point per hour from 20:00 to 02:00 UTC in the night of the
// 13th to the 14th of March 2026. Times are milliseconds since 1970.
export const influxNow = Date.parse('2026-03-14T03:00:00Z')
export function measurements(v = 0) {
  const alt = !!v
  const hour = (i) => Date.parse('2026-03-13T20:00:00Z') + i * 3600000
  const series = (name, tags, values, every = 1) =>
    values.map((wert, i) => ({
      measurement: name,
      time: hour(i * every),
      tags: { ...tags },
      fields: { wert },
    }))
  return [
    ...series(
      'temperatur',
      { raum: 'kuehlraum' },
      alt
        ? [7.1, 7.4, 8.0, 8.3, 8.9, 8.2, 7.7]
        : [6.8, 7.2, 7.6, 8.0, 8.6, 9.1, 8.4],
    ),
    ...series(
      'temperatur',
      { raum: 'lager' },
      alt
        ? [13.0, 12.6, 12.2, 11.9, 11.6, 11.2, 11.0]
        : [12.4, 12.1, 11.8, 11.5, 11.1, 10.8, 10.5],
    ),
    ...series(
      'luftfeuchte',
      { raum: 'kuehlraum' },
      alt ? [86, 88, 90] : [88, 90, 92],
      3,
    ),
  ]
}
