// Act III, chapter 15 "Sams App": JSON (TP3-10 to TP3-14). Case first + i
// belongs to TP3-10 + i. Sam, the flatmate at home, builds the festival app and
// needs the festival data as JSON. JSON.parse checks the syntax; json.js then
// compares the structure with the expected document.
import { mission, sql } from './story.js'

// The chapter's first case. It follows chapter 14 "Der Katalog".
export const first = 122

const choice = (prompt, answer, wrong, lesson, example, hint, extra = {}) => ({
  ...sql('', prompt, answer, lesson, example, hint),
  choices: [answer, ...wrong],
  ...extra,
})
// JSON tasks: `text` holds Sam's data, the answer is the expected document.
const json = (text, prompt, answer, lesson, example, hint, extra = {}) => ({
  ...sql('', prompt, answer, lesson, example, hint),
  json: true,
  text,
  ...extra,
})

const films =
  'film\ntitel          dauer   saal\nNachtzug          95   Aula\nMondlicht        110   Aula\nKurzfilmnacht     80   Keller'

mission(
  first,
  'Die App bleibt weiß',
  2,
  'Sam hat mir ein Foto geschickt: Seine Festival-App zeigt nur eine weiße Seite. Sie erwartet die Filme als JSON, und die Datei, die er von mir hat, ist eine Tabelle. Hilfst du ihm, sie umzuschreiben?',
  'Sams Handy zeigt drei Filme mit Saal und Dauer. Er tippt auf Nachtzug und grinst. Dann fragt er, was er bei Filmen eintragen soll, die noch keinen Saal haben.',
  json(
    films,
    'Schreibe den Film Nachtzug als JSON-Objekt mit den Schlüsseln titel, dauer und saal.',
    '{"titel": "Nachtzug", "dauer": 95, "saal": "Aula"}',
    'Ein JSON-Objekt steht in geschweiften Klammern. Darin stehen Paare aus Schlüssel und Wert, getrennt durch Kommas. Schlüssel und Texte stehen in doppelten Anführungszeichen, Zahlen ohne. Aus einer Tabellenzeile wird ein Objekt, aus jeder Spalte ein Schlüssel.',
    '{"name": "Aula", "plaetze": 120}',
    'Welche drei Spalten hat die Zeile? Jede wird ein Paar "schlüssel": wert. Ist dauer ein Text oder eine Zahl?',
  ),
  json(
    films,
    'Sams App braucht alle drei Filme. Schreibe sie als JSON-Liste von Objekten mit titel, dauer und saal.',
    '[{"titel": "Nachtzug", "dauer": 95, "saal": "Aula"}, {"titel": "Mondlicht", "dauer": 110, "saal": "Aula"}, {"titel": "Kurzfilmnacht", "dauer": 80, "saal": "Keller"}]',
    'Eine Liste, in JSON Array genannt, steht in eckigen Klammern. Ihre Einträge trennt ein Komma, nach dem letzten steht keines. Eine ganze Tabelle wird so zu einem Array von Objekten: eine Zeile, ein Objekt.',
    '[{"name": "Aula", "plaetze": 120}, {"name": "Keller", "plaetze": 25}]',
    'Schreibe drei Objekte wie eben und setze eckige Klammern darum. Fehlt zwischen zwei Objekten ein Komma?',
  ),
  choice(
    'Sam fragt, welche Klammer für welche Aufgabe da ist. Was stimmt?',
    'Geschweifte Klammern { } für ein Objekt mit Schlüsseln, eckige [ ] für eine Liste von Werten.',
    [
      'Eckige Klammern für ein Objekt, geschweifte für eine Liste.',
      'Runde Klammern ( ) für Listen, weil SQL sie auch so schreibt.',
      'Egal, JSON erlaubt beide Klammern für alles.',
    ],
    'JSON kennt zwei Bausteine für Struktur: das Objekt in { } mit benannten Werten und das Array in [ ] mit Werten in einer Reihenfolge. Beide lassen sich beliebig ineinander schachteln.',
    '{"saele": ["Aula", "Keller"]} ist ein Objekt mit einem Schlüssel, dessen Wert eine Liste ist.',
    'Was hat Schlüssel, und was ist nur eine Reihe von Einträgen?',
  ),
)

const missing =
  'film\ntitel          dauer   saal     ausverkauft   untertitel\nNachtzug          95   Aula     ja            (keine)\nKurzfilmnacht     80   (offen)  nein          Englisch'

mission(
  first + 1,
  'Kein Wert ist auch ein Wert',
  0,
  'Die Kurzfilmnacht hat noch keinen Saal, und der Nachtzug läuft ohne Untertitel. Sam will außerdem anzeigen, was ausverkauft ist. Was schreibt man in JSON, wenn ein Wert fehlt?',
  'In Sams App steht bei der Kurzfilmnacht „Saal folgt“, und der Nachtzug trägt ein rotes Schild „ausverkauft“. Juna will wissen, ob man die Vorstellungen gleich mit in die Filme packen kann.',
  choice(
    'Sams App soll ausverkaufte Filme markieren. Welcher JSON-Wert passt zu „ja“ in der Spalte ausverkauft?',
    'true, ohne Anführungszeichen. Es ist ein Wahrheitswert.',
    [
      '"ja" als Text.',
      '1 als Zahl, weil Oracle so zählt.',
      'yes, ohne Anführungszeichen.',
    ],
    'JSON kennt sechs Datentypen: string (Text in doppelten Anführungszeichen), number (Zahl ohne Anführungszeichen), boolean (true oder false), null (kein Wert), object und array. true und false werden klein und ohne Anführungszeichen geschrieben.',
    '{"barrierefrei": true, "ausverkauft": false}',
    'Hat die Spalte nur zwei mögliche Werte? Welcher JSON-Typ kann genau das?',
  ),
  json(
    missing,
    'Schreibe beide Filme als JSON-Liste mit titel, dauer, saal, ausverkauft und untertitel. Fehlende Werte werden null.',
    '[{"titel": "Nachtzug", "dauer": 95, "saal": "Aula", "ausverkauft": true, "untertitel": null}, {"titel": "Kurzfilmnacht", "dauer": 80, "saal": null, "ausverkauft": false, "untertitel": "Englisch"}]',
    'Fehlt ein Wert, schreibst du null, klein und ohne Anführungszeichen. Ein leerer Text "" bedeutet dagegen: Es gibt einen Text, und er ist leer. "null" in Anführungszeichen ist das Wort null, kein fehlender Wert. Die App kann so zwischen „kein Saal“ und „Saal mit leerem Namen“ unterscheiden.',
    '{"name": "Dach", "plaetze": 60, "notiz": null}',
    'Welche Felder sind leer oder offen? Dort steht null. Wo steht ja oder nein? Dort steht true oder false.',
  ),
  choice(
    'Die Vorstellung beginnt am 13.03.2026 um 19:00. Wie schreibst du den Beginn in JSON?',
    'Als Text, z. B. "2026-03-13T19:00". JSON hat keinen eigenen Datumstyp.',
    [
      'Als Datum ohne Anführungszeichen: 2026-03-13 19:00.',
      'Mit TO_DATE wie in Oracle.',
      'Als Zahl 20260313, weil Daten Zahlen sind.',
    ],
    'Ein Datum ist in JSON kein eigener Typ. Üblich ist ein Text im ISO-Format "JJJJ-MM-TTTHH:MM". So lässt er sich sortieren und von fast jeder Programmiersprache lesen.',
    '{"geburtstag": "2001-05-17"}',
    'Gehe die sechs JSON-Typen durch. Welcher davon kann ein Datum aufnehmen?',
  ),
)

const shows =
  'film\ntitel        dauer\nNachtzug        95\nMondlicht      110\n\nvorstellung\nnr   film        beginn\n1    Nachtzug    2026-03-13T19:00\n2    Mondlicht   2026-03-14T19:00\n3    Nachtzug    2026-03-14T22:00'

mission(
  first + 2,
  'Drinnen oder daneben',
  1,
  'Sam will in seiner App unter jedem Film die Vorstellungen zeigen. Ich frage mich: Stecken die Vorstellungen im Film, oder stehen sie daneben und verweisen auf ihn? In Oracle hätten wir einen Fremdschlüssel. Probieren wir beides.',
  'Beide Fassungen laufen in Sams App. Die verschachtelte lädt schneller, die mit Verweisen bleibt richtig, wenn sich ein Film ändert. Ari hat inzwischen eine kaputte Datei von Sam bekommen.',
  json(
    shows,
    'Verschachtelt: Schreibe den Film Nachtzug als Objekt mit titel, dauer und einer Liste vorstellungen. Jede Vorstellung hat nr und beginn.',
    '{"titel": "Nachtzug", "dauer": 95, "vorstellungen": [{"nr": 1, "beginn": "2026-03-13T19:00"}, {"nr": 3, "beginn": "2026-03-14T22:00"}]}',
    'Verschachtelt heißt: Was zu einem Objekt gehört, steht in ihm drin, hier die Vorstellungen als Array im Film. Ein einziger Zugriff liefert alles für eine Seite der App. Die Spalte film brauchst du in den Vorstellungen nicht mehr, denn sie stehen ja schon im Film.',
    '{"name": "Technik", "mitarbeiter": [{"id": 7, "name": "Nika"}, {"id": 9, "name": "Ole"}]}',
    'Welche Vorstellungen gehören zum Nachtzug? Schreibe sie als Liste unter den Schlüssel vorstellungen.',
  ),
  json(
    shows,
    'Referenzierend: Schreibe ein Objekt mit dem Schlüssel vorstellungen. Darin stehen alle drei Vorstellungen mit nr, film und beginn. film verweist auf den Titel.',
    '{"vorstellungen": [{"nr": 1, "film": "Nachtzug", "beginn": "2026-03-13T19:00"}, {"nr": 2, "film": "Mondlicht", "beginn": "2026-03-14T19:00"}, {"nr": 3, "film": "Nachtzug", "beginn": "2026-03-14T22:00"}]}',
    'Referenzierend heißt: Die Vorstellung nennt nur den Schlüssel des Films, wie ein Fremdschlüssel in einer Tabelle (im Kurs etwa dep_id beim Mitarbeiter). Ändert sich etwas am Film, ändert es sich an einer einzigen Stelle.',
    '{"mitarbeiter": [{"id": 7, "name": "Nika", "dep_id": 2}]}',
    'Schreibe jede Zeile der Tabelle vorstellung als Objekt mit drei Schlüsseln und setze die Liste unter "vorstellungen".',
  ),
  choice(
    'Für die Tickets will Sam dieselbe Vorstellung auf hunderten Tickets anzeigen. Welche Darstellung passt für die Tickets?',
    'Referenzierend: Jedes Ticket nennt nur die nr der Vorstellung. Sonst stünde jede Vorstellung hundertfach kopiert in der Datei.',
    [
      'Verschachtelt: Jedes Ticket enthält die ganze Vorstellung samt Film, das ist immer schneller.',
      'Verschachtelt, weil JSON keine Verweise kennt.',
      'Egal, beide Darstellungen speichern gleich viel.',
    ],
    'Verschachteln lohnt sich, wenn die Teile nur zu einem Objekt gehören und meist zusammen gelesen werden. Verweisen lohnt sich, wenn dieselben Daten an vielen Stellen vorkommen oder sich oft ändern. Sonst entstehen Kopien und dieselben Anomalien wie in einer nicht normalisierten Tabelle.',
    'Eine Bestellung enthält ihre Positionen verschachtelt, verweist aber auf den Kunden mit kunde_id.',
    'Was passiert mit hundert Kopien, wenn sich der Beginn einer Vorstellung ändert?',
  ),
)

mission(
  first + 3,
  'Ein Komma zu viel',
  3,
  'Sam hat die Datei für die Kasse von Hand geändert, jetzt stürzt die App wieder ab. Ich habe die Datei hier am Markt auf dem Laptop. Findest du, was nicht stimmt? JSONLint sagt nur „Error on line 2“.',
  'Die Kasse liest die Filme wieder. Ari klebt einen Zettel an den Laptop: doppelte Anführungszeichen, kein Komma am Ende, true klein. Sam fragt, warum er nicht gleich XML nimmt.',
  json(
    '{\n  \'titel\': "Nachtzug",\n  dauer: 95,\n  "saal": "Aula",\n}',
    'Repariere Sams Datei im Editor, sodass sie gültiges JSON mit titel, dauer und saal ist.',
    '{"titel": "Nachtzug", "dauer": 95, "saal": "Aula"}',
    'Drei typische Fehler: Schlüssel und Texte in einfachen Anführungszeichen, Schlüssel ganz ohne Anführungszeichen und ein Komma nach dem letzten Eintrag. JavaScript verzeiht manches davon, JSON nicht. Ein Prüfprogramm wie JSONLint meldet die erste Stelle, an der es nicht weiterkommt.',
    'Falsch: {name: \'Aula\',}  Richtig: {"name": "Aula"}',
    'Gehe Zeile für Zeile durch: Stehen alle Schlüssel in doppelten Anführungszeichen? Steht hinter dem letzten Eintrag noch etwas?',
    {
      start: '{\n  \'titel\': "Nachtzug",\n  dauer: 95,\n  "saal": "Aula",\n}',
    },
  ),
  json(
    '[\n  {"titel": "Mondlicht", "ausverkauft": True}\n  {"titel": "Kurzfilmnacht", "ausverkauft": false}\n]',
    'Auch die Liste für die Kasse ist kaputt. Repariere sie im Editor.',
    '[{"titel": "Mondlicht", "ausverkauft": true}, {"titel": "Kurzfilmnacht", "ausverkauft": false}]',
    'Zwischen zwei Einträgen einer Liste steht ein Komma. Wahrheitswerte heißen true und false, klein geschrieben. True mit großem T kommt aus Python und ist in JSON ein Fehler.',
    '[{"name": "Aula"}, {"name": "Keller"}]',
    'Was trennt zwei Objekte in einer Liste? Und wie schreibt JSON Wahrheitswerte?',
    {
      start:
        '[\n  {"titel": "Mondlicht", "ausverkauft": True}\n  {"titel": "Kurzfilmnacht", "ausverkauft": false}\n]',
    },
  ),
  choice(
    'Sam fragt, warum seine App JSON nimmt und nicht XML wie Idas Katalog. Was spricht für JSON?',
    'JSON ist kürzer, kennt Zahlen, Wahrheitswerte und Listen und lässt sich in JavaScript direkt lesen. XML lässt sich dafür mit einer DTD oder XSD streng prüfen und kann Attribute und Kommentare.',
    [
      'JSON erlaubt Kommentare, XML nicht.',
      'JSON braucht zu jedem Wert ein schließendes Tag und ist dadurch sicherer.',
      'XML kennt Zahlen und Wahrheitswerte als eigene Typen, JSON nur Text.',
    ],
    'JSON ist knapp und passt direkt zu den Datenstrukturen vieler Programmiersprachen. Darum nutzen es Web-Apps und Schnittstellen gern. XML ist ausführlicher, kann aber mit DTD oder XSD gegen ein Schema geprüft werden, kennt Attribute, Namensräume und Kommentare und eignet sich für Dokumente mit Text.',
    'Ein Wetterdienst liefert {"temp": 21.5, "regen": false}. Ein Vertrag mit Absätzen und Anmerkungen ist eher XML.',
    'Denke an Idas Katalog mit DTD und an Sams App im Browser. Was kann jedes Format besonders gut?',
  ),
)

mission(
  first + 4,
  'Übung: Sams Spielplan',
  2,
  'Sam will in der App einen Spielplan pro Saal zeigen. Für dich ist das eine Übung ohne Lösung: Saal und Film als ein einziges JSON-Dokument. Prüfen kannst du mit Ausführen, so wie mit JSONLint.',
  'Sams Spielplan zeigt drei Säle, das Dach noch ohne Film. Er schickt dir einen Screenshot mit einem Daumen nach oben. Kurz darauf ruft er an: Er hätte so gern ein Ticket für die Eröffnung.',
  json(
    'saal\nname     plaetze\nAula     120\nKeller    25\nDach      60\n\nfilm\ntitel           saal\nNachtzug        Aula\nMondlicht       Aula\nKurzfilmnacht   Keller',
    'Schreibe ein Objekt mit dem Schlüssel saele: eine Liste aller drei Säle mit name, plaetze und filme. filme ist eine Liste der Filmtitel, die in diesem Saal laufen.',
    '{"saele": [{"name": "Aula", "plaetze": 120, "filme": ["Nachtzug", "Mondlicht"]}, {"name": "Keller", "plaetze": 25, "filme": ["Kurzfilmnacht"]}, {"name": "Dach", "plaetze": 60, "filme": []}]}',
    'Hier kommen zwei Tabellen in ein Dokument: Die Säle bilden die äußere Liste, die Filme stecken verschachtelt darin. Ein Saal ohne Film bekommt eine leere Liste []. Das heißt: Es gibt den Saal, nur läuft dort nichts. null hieße dagegen: Wir wissen es nicht.',
    '{"abteilungen": [{"name": "Technik", "leute": ["Nika", "Ole"]}, {"name": "Kasse", "leute": []}]}',
    'Beginne mit {"saele": [ ]}. Schreibe darin pro Saal ein Objekt. Welche Filme laufen in welchem Saal, und was bekommt das Dach?',
  ),
  choice(
    'Sam fragt, warum beim Dach "filme": [] steht und nicht "filme": null. Was antwortest du?',
    '[] heißt: Wir wissen, dass dort kein Film läuft. null hieße: Wir wissen es nicht.',
    [
      'Beides bedeutet dasselbe, [] ist nur kürzer.',
      'null ist in Listen verboten.',
      '[] ist ein Fehler, JSON erlaubt keine leeren Listen.',
    ],
    'Eine leere Liste ist ein bekannter Wert: null Einträge. null steht für einen unbekannten oder fehlenden Wert. Die App zeigt deshalb beim Dach „noch kein Film“ statt „Angabe fehlt“.',
    '{"kinder": []} für jemanden ohne Kinder, {"kinder": null}, wenn niemand gefragt hat.',
    'Was weiß das Festival über das Dach: nichts, oder dass dort nichts läuft?',
  ),
)
