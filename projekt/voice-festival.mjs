// Spoken equivalents only. Keep literals, code and diagrams on screen.
const questions = new Map([
  [
    'Übersetze σ preis > 7 (film) in SQL. Gib alle Spalten aus.',
    'Übersetze die gezeigte Auswahl aus Film in SQL. Gib alle Spalten aus.',
  ],
  [
    'Übersetze π fk_saal (film) in SQL.',
    'Übersetze die gezeigte Projektion aus Film in SQL.',
  ],
  [
    'Übersetze π titel, plaetze (σ plaetze < 100 (film ⋈ fk_saal = name saal)) in SQL.',
    'Übersetze den gezeigten Verbund von Film und Saal mit Auswahl und Projektion in SQL.',
  ],
  [
    'Übersetze π titel (σ preis < 8 (film)) in SQL.',
    'Übersetze die Formel für die Filmtitel in SQL.',
  ],
  [
    'Übersetze π name (σ plaetze > 30 (saal)) in SQL.',
    'Übersetze die Formel für die Saalnamen in SQL.',
  ],
  ['Was fehlt bei <a><b></a>?', 'Was fehlt im gezeigten XML-Ausschnitt?'],
  [
    'Welches Endtag schließt <Film>?',
    'Welches Endtag schließt das gezeigte Film-Element?',
  ],
  [
    'Was ist an {"a": 1,} falsch?',
    'Was ist an dem gezeigten JSON-Objekt falsch?',
  ],
  [
    'Was bedeutet "filme": [] beim Dach?',
    'Was bedeutet der gezeigte Wert für Filme beim Dach?',
  ],
  [
    'Was bedeutet //film am Anfang?',
    'Was bedeutet der gezeigte Pfad zu Film am Anfang?',
  ],
  ['Was wählt @nr?', 'Was wählt der gezeigte XPath-Ausdruck aus?'],
  [
    'Was liefert //department/name?',
    'Was liefert der gezeigte Pfad über Department und Name?',
  ],
  [
    'Was liefert (//employee)[1]?',
    'Was liefert der gezeigte Pfad mit Positionsangabe?',
  ],
  [
    'Welche Werte fließen in sum(//bon/betrag) ein?',
    'Welche Werte fließen in die gezeigte Summe ein?',
  ],
  ['Wann greift where $u > 0?', 'Wann greift die gezeigte Where-Bedingung?'],
  [
    'Was zeigt db.feedback.find({}, {gast: 1, _id: 0})?',
    'Was zeigt die gezeigte Abfrage der Feedbacks?',
  ],
  [
    'Was macht .sort({sterne: -1}).limit(1)?',
    'Was macht die gezeigte Kombination aus Sortierung und Begrenzung?',
  ],
  [
    'Was findet {text: {$exists: false}}?',
    'Was findet der gezeigte Filter für das Textfeld?',
  ],
  [
    'Was ist in temperatur,raum=kuehlraum wert=7.5 der Tag?',
    'Was ist im gezeigten Messpunkt der Tag?',
  ],
  [
    'Wohin schreibt Telegraf mit [[outputs.influxdb]]?',
    'Wohin schreibt Telegraf mit der gezeigten Einstellung?',
  ],
])
const terms = {
  XSD: 'Iks Es De',
  CREATE: 'Create',
  TABLE: 'Table',
  AS: 'As',
  SELECT: 'Select',
  NUMBER: 'Number',
  DATE: 'Date',
  GROUP: 'Group',
  BY: 'By',
  WHERE: 'Where',
  ORDER: 'Order',
  JOIN: 'Join',
  XML: 'Iks Em El',
  DTD: 'De Te De',
  JSON: 'Dscheyson',
  JSONLint: 'Dscheyson Lint',
  XPath: 'Iks Path',
  XQuery: 'Iks Query',
  SQL: 'Es Ku El',
  NoSQL: 'No Es Ku El',
  ERM: 'E Er Em',
  RDM: 'Er De Em',
  DB: 'Datenbank',
  MongoDB: 'Mongo De Be',
  InfluxDB: 'Influx De Be',
  InfluxQL: 'Influx Ku El',
  Neo4j: 'Neo vier Dschey',
  CAP: 'Käpp',
  BASE: 'Beys',
  ACID: 'Ässid',
  TIG: 'Tig',
  FLWOR: 'Flower',
  BCNF: 'Boyce Codd Normalform',
  FD: 'funktionale Abhängigkeit',
  FDs: 'funktionale Abhängigkeiten',
  USB: 'U Es Be',
  CPU: 'Ze Pe U',
  PKW: 'Pe Ka We',
  LKW: 'El Ka We',
  pkw: 'Pe Ka We',
  nr: 'Nummer',
  id: 'I De',
  ID: 'I De',
  ssn: 'Es Es En',
  cm: 'Zeh Em',
  c: 'Zeh',
  m: 'Em',
  plaetze: 'Plätze',
  kuehlraum: 'Kühlraum',
  kuehlung: 'Kühlung',
  saele: 'Säle',
  gespraech: 'Gespräch',
  Raststaette: 'Raststätte',
  1: 'eins',
  2: 'zwei',
  3: 'drei',
  4: 'vier',
  5: 'fünf',
  6: 'sechs',
  7: 'sieben',
  8: 'acht',
  9: 'neun',
  11: 'elf',
  12: 'zwölf',
  20: 'zwanzig',
  30: 'dreißig',
  38: 'achtunddreißig',
  40: 'vierzig',
  41: 'einundvierzig',
  120: 'hundertzwanzig',
  1996: 'neunzehnhundertsechsundneunzig',
  4000: 'viertausend',
}
export function festivalSpeech(line) {
  return (questions.get(line) ?? line)
    .replace(
      'Eröffnung · Akt III abgeschlossen',
      'Die Eröffnung. Akt drei abgeschlossen',
    )
    .replaceAll('\n', '. ')
    .replaceAll('　 ', '. ')
    .replaceAll(' · ', ', ')
    .replace(
      '13.03.2026 um 19:00',
      'dreizehnten März zweitausendsechsundzwanzig um neunzehn Uhr',
    )
    .replace(
      /(?:\(raum kuehlraum\) |für raum kuehlraum )?ab '2026-03-14T00:00:00Z'/,
      'ab dem vierzehnten März zweitausendsechsundzwanzig um Mitternacht, Weltzeit',
    )
    .replace('7,80 Euro', 'sieben Euro achtzig')
    .replace('Error on line 2', 'Fehler in Zeile zwei')
    .replace('karten = -2', 'minus zwei Karten')
    .replaceAll('σ', 'Sigma')
    .replaceAll('π', 'Pi')
    .replace('führt .. vom', 'führt der gezeigte Pfad vom')
    .replace('von $d', 'der Variablen De')
    .replace('bei (titel,jahr)', 'bei der Folge Titel und Jahr')
    .replace(
      'jahr? vorkommen',
      'das Element Jahr mit dem gezeigten Zusatz vorkommen',
    )
    .replace('die FDs', 'die funktionalen Abhängigkeiten')
    .replace('denselben FDs', 'denselben funktionalen Abhängigkeiten')
    .replaceAll('Salz & Meer', 'Salz und Meer')
    .replace('in der 3NF', 'in der dritten Normalform')
    .replace(
      'Schreibe den ersten Messwert im Line Protocol: Measurement temperatur, Tag raum=kuehlraum, Field wert=7.5, Zeitstempel 1773432000000000000.',
      'Schreibe den ersten Messwert im Line Protocol. Die Temperatur im Kühlraum beträgt sieben Komma fünf Grad. Verwende die angegebenen Feldnamen und den Zeitstempel.',
    )
    .replace(
      /jedem Teil des Punkts temperatur,.+? seine Rolle/,
      'jedem Teil des gezeigten Messpunkts seine Rolle',
    )
    .replace(
      /mit dem Tag raum=kuehlraum: wert=7.2 .+$/,
      'für den Kühlraum. Verwende sieben Komma zwei und sieben Komma neun mit den angegebenen Zeitstempeln.',
    )
    .replace('raum=kuehlraum', 'die Angabe zum Kühlraum')
    .replace(
      'Nutze $and und $gt.',
      'Nutze die angegebenen Operatoren für Und und Größer als.',
    )
    .replace(
      '"filme": [] steht und nicht "filme": null',
      'für Filme eine leere Liste steht und nicht null',
    )
    .replaceAll('premiere.xml', 'Premiere Punkt XML')
    .replaceAll('2NF-Zerlegung', 'Zerlegung in die zweite Normalform')
    .replaceAll('3NF-Tabellen', 'Tabellen in der dritten Normalform')
    .replaceAll('2NF', 'zweite Normalform')
    .replaceAll('3NF', 'dritte Normalform')
    .replace(
      /(\w+)\([^)]*\) hat (drei|vier) FDs: [^.]+\./g,
      '$1 hat die $2 gezeigten funktionalen Abhängigkeiten.',
    )
    .replace(
      /Vorstellungsplan\(.+?plaetze\./,
      'Im Vorstellungsplan gelten die gezeigten Abhängigkeiten.',
    )
    .replace(
      'Festival(gast, telefon, film, preis, saal, plaetze, karten)',
      'der Tabelle Festival',
    )
    .replace('die Hülle {film}+', 'die Hülle von Film')
    .replace(/\{(\w+)\}\+/g, 'die Hülle von $1')
    .replace(/[{}]/g, '')
    .replaceAll('gast, film →', 'Gast und Film bestimmen')
    .replaceAll('→', 'bestimmt')
    .replace(/VARCHAR2\((\d+)\)/g, 'Varchar zwei mit Länge $1')
    .replace(/(\w+)\(([^)]+)\)/g, '$1 mit $2')
    .replace('g.name', 'der Spalte Name')
    .replaceAll('_id', 'die Dokumentkennung')
    .replaceAll('fk_', 'Fremdschlüssel ')
    .replaceAll('teil_', 'Teil ')
    .replace('#PCDATA', 'Raute Pe Ze Data')
    .replace('#REQUIRED', 'Raute Required')
    .replaceAll('#', 'die Raute')
    .replace('einzelnes &', 'einzelnes kaufmännisches Und')
    .replace(/[\p{L}\d]+/gu, (word) =>
      Object.hasOwn(terms, word) ? terms[word] : word,
    )
    .replace(/\s+([.,])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}
