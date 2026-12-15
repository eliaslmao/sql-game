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
  'Die doppelte Kasse',
  'Das Whiteboard',
  'Vom Bild zur Tabelle',
  'Der Katalog',
  'Sams App',
  'Pfade durch den Katalog',
  'Wenn das Netz reißt',
  'Messwerte',
  'Eröffnung',
]
// Last case of each chapter. Act III (TP3) starts after the premiere.
export const bounds = [
  12, 20, 32, 43, 52, 62, 69, 75, 83, 86, 95, 105, 112, 121, 126, 135, 142, 150,
  153,
]
export const PREMIERE = 86
export const LAST = bounds.at(-1)
// The story ends with chapter 19. Until then the last chapter says "to be continued".
export const FINAL_CHAPTER = 19
// The last chapter's name. Finishing it shows the closing credits of Act III.
export const ENDING = 'Eröffnung'
// Case PREMIERE + 1 + i practises TP3-tp3Goals[i] from LERNPLAN-TP3.md.
export const tp3Goals = [
  56, 57, 58, 59, 60, 61, 62, 63, 64, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48,
  49, 50, 51, 52, 53, 54, 55, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
  16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34,
  35, 36, 37, 38, 65, 66, 67,
]
export const chapterOf = (id) => 1 + bounds.filter((n) => id > n).length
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
    chapter: chapterOf(id),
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
    'SELECT gast, platz FROM buchung WHERE termin = 13',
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
