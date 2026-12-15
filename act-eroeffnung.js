// Act III, chapter 19 "Eröffnung": the second dress rehearsal (TP3-65 to
// TP3-67). A cheat sheet from memory, an ER model on paper in 30 minutes and a
// mixed rehearsal without hints. The Toprast model is an own exercise in the
// style of Ü29; the course file was not available.
import { mission, sql } from './story.js'
import { field, formAnswer, CARD } from './erm.js'
import { solution } from './normal.js'

// The chapter's first case. It follows chapter 18 "Messwerte".
export const first = 151

const choice = (prompt, answer, wrong, lesson, example, hint, extra = {}) => ({
  ...sql('', prompt, answer, lesson, example, hint),
  choices: [answer, ...wrong],
  ...extra,
})
const form = (prompt, fields, lesson, example, hint, extra = {}) => ({
  ...sql('', prompt, formAnswer(fields), lesson, example, hint),
  form: fields,
  ...extra,
})
const card = (label, answer, why) => field(label, CARD, answer, why)
const pair = (a, b, side) => a + ' – ' + b + ': neben ' + side
const fd = (kind, attrs, fds, of, prompt, lesson, example, hint, extra) => {
  const task = { kind, attrs: attrs.split(' '), fds, of }
  return {
    ...sql('', prompt, solution(task), lesson, example, hint),
    ...task,
    ...extra,
  }
}
// The rehearsal hides hints and examples until the step is submitted.
const strict = { rehearsal: true }

// What the cheat sheet must mention: one pattern per topic and how many
// different matches it needs.
const sheet = [
  ['Chen-Notation', '\\b(1|c|m|cm)\\b', 3],
  ['DTD', '!element|!attlist|#pcdata|#required', 2],
  ['FLWOR', '\\b(for|let|where|order by|return)\\b', 4],
  ['MongoDB', 'find|insertone|insertmany|updateone|\\$set|\\$gt|\\$in', 2],
  ['InfluxDB', 'measurement|tag|field|line protocol|influxql', 2],
  ['CAP und BASE', 'konsisten|verfügbar|partition|eventual|base', 3],
  ['Oracle-SQL', '\\bminus\\b|\\bdual\\b|to_date|to_char|nvl|add_months', 3],
]

// Tarek's solution for the Toprast model.
const toprast = {
  w: 700,
  h: 330,
  nodes: [
    ['fil', 'E', 'Filiale', 110, 90],
    ['fnr', 'K', 'Nr', 50, 30],
    ['fort', 'A', 'Ort', 120, 25],
    ['fab', 'A', 'Autobahn', 195, 35],
    ['besch', 'R', 'beschäftigt', 110, 190],
    ['ma', 'E', 'Mitarbeiter', 110, 285],
    ['pnr', 'K', 'Personalnr', 35, 230],
    ['mname', 'A', 'Name', 200, 310],
    ['kass', 'R', 'kassiert', 290, 285],
    ['bon', 'E', 'Bon', 450, 285],
    ['bnr', 'K', 'Nr', 410, 225],
    ['bzeit', 'A', 'Zeitpunkt', 500, 225],
    ['enth', 'R', 'enthält', 590, 190],
    ['menge', 'A', 'Menge', 670, 250],
    ['prod', 'E', 'Produkt', 590, 90],
    ['pid', 'K', 'Id', 530, 30],
    ['pname', 'A', 'Name', 610, 25],
    ['preis', 'A', 'Preis', 670, 60],
  ],
  edges: [
    ['fil', 'fnr'],
    ['fil', 'fort'],
    ['fil', 'fab'],
    ['ma', 'pnr'],
    ['ma', 'mname'],
    ['bon', 'bnr'],
    ['bon', 'bzeit'],
    ['enth', 'menge'],
    ['prod', 'pid'],
    ['prod', 'pname'],
    ['prod', 'preis'],
    ['besch', 'fil', '1'],
    ['besch', 'ma', 'm'],
    ['kass', 'ma', '1'],
    ['kass', 'bon', 'cm'],
    ['enth', 'bon', 'cm'],
    ['enth', 'prod', 'm'],
  ],
}

mission(
  first,
  'Der zweite Merkzettel',
  2,
  'Morgen eröffnet das Festival, und übermorgen schreibst du die Prüfung. Ich räume deinen Schreibtisch leer. Schreib mir aus dem Kopf einen Merkzettel für alles, was seit der Premiere dazugekommen ist.',
  'Der Merkzettel liegt neben dem ersten, aus der Nacht vor der Premiere. Er ist doppelt so lang. Nika liest ihn und hakt jede Zeile ab, bis auf eine. Die erklärt sie dir morgen beim Aufbau.',
  {
    ...sql(
      '',
      'Schreibe deinen Merkzettel aus dem Kopf. Nenne zu jedem Thema die wichtigsten Begriffe oder Befehle und erkläre sie kurz in eigenen Worten: Chen-Notation mit 1, c, m und cm, DTD, FLWOR, MongoDB, InfluxDB, CAP und BASE und Oracle-SQL.',
      'Chen: 1 genau eins, c keins oder eins, m eins oder mehrere, cm beliebig viele. DTD: <!ELEMENT film (titel, dauer)> und <!ATTLIST film nr CDATA #REQUIRED>, Text ist #PCDATA. FLWOR: for, let, where, order by, return. MongoDB: db.feedback.find({note: {$gt: 3}}), insertOne, updateOne mit $set. InfluxDB: measurement, tag, field, timestamp, line protocol. CAP: bei einer Partition Konsistenz oder Verfügbarkeit, BASE steht für Basically Available, Soft State, Eventual Consistency. Oracle: MINUS, SELECT ... FROM dual, TO_DATE, TO_CHAR, NVL.',
      'Abrufen festigt mehr als Nachlesen. Schreibe zuerst alles, was dir einfällt, ohne nachzuschauen. Danach vergleichst du mit dem Lösungsvorschlag und der Lernübersicht und schreibst die Lücken mit einer anderen Farbe dazu.',
      'MINUS: Zeilen der ersten Abfrage, die in der zweiten fehlen.',
      'Gehe die Kapitel seit der Premiere der Reihe nach durch: Normalformen, ERM, Tabellen, XML, JSON, XPath, NoSQL, Messwerte. Was hast du dort jeweils geschrieben?',
    ),
    recall: true,
    words: sheet,
  },
)

mission(
  first + 1,
  'Dreißig Minuten',
  3,
  'Die Raststätte Toprast will ihre Kassen umstellen und hat mir ihre Beschreibung geschickt. Herr Kern sagt, so eine Aufgabe kommt in der Prüfung: dreißig Minuten, Papier, Foto. Zeichnest du das Modell, während ich die Uhr stelle?',
  'Ari fotografiert dein Blatt im Licht der Kasse, groß und scharf. Tareks Lösung liegt daneben. Bis auf eine Linie stimmt alles überein, und die besprecht ihr, bevor die Gäste kommen.',
  form(
    'Zeichne das Modell auf Papier. Trage danach die Buchstaben an den Linien und die Art der Elemente aus deiner Zeichnung ein.',
    [
      card(
        pair('Filiale', 'Mitarbeiter', 'Filiale'),
        '1',
        'Jeder Mitarbeiter arbeitet in genau einer Filiale.',
      ),
      card(
        pair('Filiale', 'Mitarbeiter', 'Mitarbeiter'),
        'm',
        'Jede Filiale hat mindestens einen Mitarbeiter.',
      ),
      card(
        pair('Mitarbeiter', 'Bon', 'Mitarbeiter'),
        '1',
        'Jeder Bon wird von genau einem Mitarbeiter kassiert.',
      ),
      card(
        pair('Mitarbeiter', 'Bon', 'Bon'),
        'cm',
        'Neue Mitarbeiter haben noch keinen Bon kassiert, andere viele.',
      ),
      card(
        pair('Bon', 'Produkt', 'Produkt'),
        'm',
        'Jeder Bon enthält mindestens ein Produkt.',
      ),
      card(
        pair('Bon', 'Produkt', 'Bon'),
        'cm',
        'Manche Produkte wurden noch nie verkauft.',
      ),
      field(
        'Menge steht bei',
        ['Bon', 'Produkt', 'Beziehung Bon–Produkt'],
        'Beziehung Bon–Produkt',
        'Die Menge gehört zu einem Produkt auf einem bestimmten Bon.',
      ),
    ],
    'Unter Zeitdruck hilft dieselbe Reihenfolge wie beim Pizzaservice: erst die Kästen, dann die Rauten, dann die Buchstaben an jeder Linie, zuletzt die Attribute mit unterstrichenen Schlüsseln. Fotografiere das Blatt groß und kontrastreich, damit jede Linie lesbar bleibt.',
    'Bibliothek: Leser (1) — leiht — (cm) Ausleihe … erst Kästen, dann Rauten, dann Buchstaben.',
    'Welche Sätze enthalten genau, mindestens, manche oder noch nie? Daraus werden die Buchstaben.',
    {
      paper: 30,
      text: 'Die Raststättenkette Toprast speichert ihre Filialen mit Nummer, Ort und Autobahn. Jede Filiale beschäftigt mindestens einen Mitarbeiter, und jeder Mitarbeiter arbeitet in genau einer Filiale. Mitarbeiter haben eine Personalnummer und einen Namen. An der Kasse entsteht für jeden Einkauf ein Bon mit Nummer und Zeitpunkt. Jeder Bon wird von genau einem Mitarbeiter kassiert; neue Mitarbeiter haben noch keinen Bon kassiert. Ein Bon enthält ein oder mehrere Produkte, jeweils in einer bestimmten Menge. Produkte haben eine Id, einen Namen und einen Preis. Manche Produkte wurden noch nie verkauft.',
      after: toprast,
    },
  ),
  choice(
    'Du übersetzt dein Modell in Tabellen. Was wird aus der Beziehung zwischen Bon und Produkt?',
    'Eine eigene Tabelle Posten mit fk_bon, fk_produkt und menge.',
    [
      'Eine Spalte fk_produkt in der Tabelle Bon.',
      'Eine Spalte fk_bon in der Tabelle Produkt.',
      'Gar nichts, die Menge steht beim Produkt.',
    ],
    'Zwischen Bon und Produkt stehen cm und m, also eine komplex-komplexe Beziehung. Sie wird eine eigene Tabelle mit beiden Fremdschlüsseln (Regel 3). Das Attribut der Beziehung, die Menge, kommt mit in diese Tabelle.',
    'Gast (cm) — bucht — (cm) Vorstellung wird die Tabelle Ticket mit fk_gast und fk_vorstellung.',
    'Welche Buchstaben stehen an der Linie zwischen Bon und Produkt? Welche Regel gilt dann?',
  ),
)

mission(
  first + 2,
  'Die Generalprobe',
  0,
  'Die Türen öffnen in einer Stunde. Vorher machen wir, was wir vor der Premiere gemacht haben: eine Generalprobe. Vier Aufgaben, je eine aus SQL, ERM, Normalformen und XML. Keine Hinweise, keine Beispiele, und die Uhr läuft.',
  'Die letzte Abgabe ist durch. Juna dreht das Schild an der Tür um. Draußen stehen Sam mit Thermoskanne, Mira mit ihrem Pass, Hanne mit einer Kiste Äpfel und Tarek, der schon wieder auf sein Handy schaut. Ida fährt im Saal das Licht herunter.',
  sql(
    'saal film vorstellung ticket',
    'Kassensturz vor der Eröffnung. Zeige für jeden Saal den Namen und die Zahl der verkauften Tickets, auch für Säle ohne Ticket. Zähle auch Tickets ohne eingetragenen Gast. Sortiere absteigend nach der Zahl, bei Gleichstand nach Name.',
    'SELECT s.name, COUNT(t.fk_vorstellung) FROM saal s LEFT JOIN film f ON f.fk_saal = s.name LEFT JOIN vorstellung v ON v.fk_film = f.titel LEFT JOIN ticket t ON t.fk_vorstellung = v.nr GROUP BY s.name ORDER BY COUNT(t.fk_vorstellung) DESC, s.name',
    'Wer alle Säle sehen will, braucht von saal aus LEFT JOINs bis zu den Tickets. COUNT(t.fk_vorstellung) zählt jedes zugeordnete Ticket, auch bei fehlendem Gast. Für leere Säle ergibt das 0. Sortiert wird nach dem Aggregat und danach nach dem Namen.',
    'SELECT b.titel, COUNT(t.id) FROM bereich b LEFT JOIN team t ON t.abt = b.abt GROUP BY b.titel',
    'Von welcher Tabelle musst du ausgehen, damit kein Saal fehlt? Welche Spalte zählst du, damit leere Säle 0 bekommen?',
    { order: true, ...strict },
  ),
  form(
    'ERM: Ein Saal hat höchstens einen Saalwart. Manche Säle haben noch keinen. Jeder Saalwart betreut genau einen Saal. Welche Buchstaben gehören an die Linien?',
    [
      card(
        pair('Saal', 'Saalwart', 'Saal'),
        '1',
        'Jeder Saalwart betreut genau einen Saal.',
      ),
      card(
        pair('Saal', 'Saalwart', 'Saalwart'),
        'c',
        'Ein Saal hat keinen oder einen Saalwart.',
      ),
    ],
    'Der Buchstabe neben einer Entitätsmenge zählt ihre Elemente pro Element der anderen Seite. „Höchstens einer, vielleicht keiner“ ist c.',
    'Land (1) — hat — (c) Hauptstadt im Exil … keine oder eine pro Land.',
    'Wie viele Saalwarte hat ein Saal höchstens, und kann es auch keiner sein?',
    strict,
  ),
  fd(
    'keys',
    'vorstellung film beginn saal plaetze',
    [
      ['vorstellung', 'film, beginn'],
      ['film', 'saal'],
      ['saal', 'plaetze'],
    ],
    '',
    'Normalformen: Vorstellungsplan(vorstellung, film, beginn, saal, plaetze) mit vorstellung → film, beginn; film → saal; saal → plaetze. Bestimme alle Schlüsselkandidaten.',
    'Ein Schlüsselkandidat bestimmt alle Attribute und ist minimal. Attribute, die auf keiner rechten Seite stehen, gehören in jeden Schlüssel.',
    '{gast}+ = {gast, telefon}',
    'Welches Attribut steht auf keiner rechten Seite? Berechne seine Hülle.',
    strict,
  ),
  sql(
    '',
    'XML: Idas Programmzettel für die Eröffnung ist kaputt. Repariere ihn, bis er wohlgeformt und laut DTD gültig ist. Die Daten stehen in der Notiz.',
    '<vorstellung saal="Aula">\n  <film>Licht &amp; Schatten</film>\n  <beginn>19:30</beginn>\n</vorstellung>',
    'Erst muss die Datei wohlgeformt sein: jedes Starttag hat ein Endtag in gleicher Schreibweise, und ein & im Text wird zu &amp;. Dann prüft die DTD Reihenfolge, Pflichtattribute und Wertlisten.',
    '<film nr="7"><titel>Mondlicht</titel></film>',
    'Was meldet der Prüfer zuerst? Behebe einen Fehler nach dem anderen und führe nach jeder Korrektur aus.',
    {
      xml: 'XML',
      text: 'Licht & Schatten läuft zur Eröffnung um 19:30 in der Aula.',
      start:
        '<vorstellung saal="Bühne">\n  <beginn>19:30</beginn>\n  <film>Licht & Schatten</Film>\n</vorstellung>',
      dtd: '<!ELEMENT vorstellung (film,beginn)>\n<!ELEMENT film (#PCDATA)>\n<!ELEMENT beginn (#PCDATA)>\n<!ATTLIST vorstellung saal (Aula|Keller|Dach) #REQUIRED>',
      ...strict,
    },
  ),
)
