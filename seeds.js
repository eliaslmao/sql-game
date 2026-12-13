// Dates are stored as UTC days. One hour is 1/24 of a day.
export const day = (s) => Date.parse(s + 'Z') / 86400000
export const today = day('2026-03-06T18:00')
export function setup(v = 0) {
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
