export const chapters = [
  'Der leere Saal',
  'Überbelegt',
  'Fehlende Verbindungen',
  'Die zweite Liste',
  'Bauplan',
  'Der Umzug',
  'Hinter Glas',
  'Der Engpass',
  'Ein letzter Platz',
  'Premiere',
]
export const cast = ['Juna', 'Milo', 'Nika', 'Ari']
export const missions = []
export function mission(id, title, actor, line, aftermath, ...steps) {
  if (missions[id - 1]) throw Error('Doppelte Mission ' + id)
  missions[id - 1] = {
    id,
    title,
    actor,
    line,
    aftermath,
    steps,
    chapter:
      1 + [12, 20, 32, 43, 52, 62, 69, 75, 83].filter((n) => id > n).length,
  }
}
export function sql(
  tables,
  prompt,
  answer,
  lesson,
  example,
  hint,
  options = {},
) {
  return {
    tables: tables.split(' ').filter(Boolean),
    prompt,
    answer,
    lesson,
    example,
    hint,
    ...options,
  }
}
mission(
  1,
  'Ein Ticket im Regen',
  0,
  'Die Türen öffnen in zehn Minuten. Mein Scanner zeigt null Gäste an! Draußen steht jemand mit Bestätigung 417. Schau bitte nach, wo wir sie hinbringen sollen.',
  'Mira steht wirklich auf der Liste. Ich lasse sie rein! Aber ihre Karte sagt Aula, unser Schild sagt Deck. Hinter ihr warten zwei Leute mit fast demselben Namen.',
  sql(
    'buchung',
    'Finde die Buchung mit der Nummer 417. Gib in dieser Reihenfolge gast, termin und raum aus.',
    'SELECT gast, termin, raum FROM buchung WHERE nr = 417',
    'Eine Tabelle enthält Zeilen (Buchungen) und Spalten (Eigenschaften). SELECT wählt die Spalten, FROM die Tabelle, WHERE die passenden Zeilen. Zahlen stehen ohne Anführungszeichen. Text wie ein Raumname steht in einfachen Hochkommas.',
    "SELECT gast, platz FROM buchung WHERE termin = 13",
    'Welche Spalte enthält die Nummer auf dem Ticket? Vergleiche nr in buchung mit einer Zahl.',
  ),
  sql(
    'buchung',
    'Prüfe beide Räume. Liste nr und gast für aktive Buchungen (storno ist leer) in Aula oder Deck mit Nummern von 417 bis einschließlich 421.',
    "SELECT nr, gast FROM buchung WHERE storno IS NULL AND raum IN ('Aula','Deck') AND nr BETWEEN 417 AND 421",
    'AND verlangt beide Bedingungen, OR mindestens eine. Klammern halten Alternativen zusammen. NOT kehrt eine Bedingung um. IN prüft eine Liste, BETWEEN enthält beide Grenzen. NULL bedeutet unbekannt und wird mit IS NULL geprüft.',
    'SELECT nr FROM buchung WHERE termin IN (12,13) AND platz BETWEEN 1 AND 9 AND storno IS NULL',
    'Welche Karten sind noch gültig? Verbinde die drei Bedingungen für storno, raum und nr mit AND.',
  ),
)
mission(
  2,
  'Ein Buchstabe',
  0,
  'Maier oder Mayer? Auf der Liste steht auch Mailer. Ich möchte niemanden mit der falschen Karte reinlassen.',
  'Ben hat zwei Bestätigungen, eine davon ist storniert. Mira erkennt auf der Rückseite beider Karten das alte Logo der Aula.',
  sql(
    'buchung',
    'Zeige nr und gast für alle Buchungen mit Nachnamen Maier oder Mayer, auch stornierte. Nutze ein Muster ohne OR. Die Spalte gast enthält den vollständigen Namen.',
    "SELECT nr,gast FROM buchung WHERE gast LIKE '% Ma_er'",
    'LIKE vergleicht Text mit einem Muster. % ersetzt beliebig viele Zeichen, _ genau eines. Ein Leerzeichen im Muster steht für ein echtes Leerzeichen.',
    "SELECT gast FROM buchung WHERE gast LIKE '% K_rz'",
    'Wie viele Buchstaben unterscheiden sich? Ersetze den dritten Buchstaben des Nachnamens durch einen Platzhalter.',
    {
      require: '\\blike\\b',
      requireHint: 'Übe hier den Mustervergleich mit LIKE.',
    },
  ),
)
mission(
  3,
  'Zwei Bühnen',
  1,
  'Ich habe beim Umzug die Saalschilder getauscht. Welche Räume sind für Termin 11 und 12 tatsächlich hinterlegt?',
  '11 ist der alte Termin. 12 ist die Verlegung aufs Deck. Ich hänge einen Wegweiser auf. Finde bitte heraus, wie viel Personal wir für beide Eingänge haben.',
  sql(
    'buchung',
    'Liste für die Termine 11 und 12 jedes Paar aus termin und raum genau einmal. Nenne die Spalten event und ziel. Vergib einen kurzen Tabellennamen.',
    'SELECT DISTINCT b.termin AS event, b.raum AS ziel FROM buchung b WHERE b.termin IN (11,12)',
    'DISTINCT entfernt doppelte Ergebniszeilen. AS gibt einer Ausgabespalte einen Namen. Der Tabellenalias steht bei Oracle direkt nach dem Tabellennamen und macht klar, wo eine Spalte herkommt.',
    'SELECT DISTINCT b.gast AS name FROM buchung b',
    'Was wiederholt sich bei mehreren Buchungen? Nutze DISTINCT für das ganze Paar und filtere über den Termin.',
    { headers: true },
  ),
)
