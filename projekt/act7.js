// Act III, chapter 11 "Die doppelte Kasse": anomalies, FDs and normal forms
// (TP3-56 to TP3-64). Case 87 + i belongs to TP3-56 + i.
import { mission, sql } from './story.js'
import { solution } from './normal.js'

const choice = (prompt, answer, wrong, lesson, example, hint) => ({
  ...sql('', prompt, answer, lesson, example, hint),
  choices: [answer, ...wrong],
})
const fd = (kind, attrs, fds, of, prompt, lesson, example, hint) => {
  const task = { kind, attrs: attrs.split(' '), fds, of }
  return {
    ...sql('', prompt, solution(task), lesson, example, hint),
    ...task,
  }
}
const festival = 'gast telefon film preis saal plaetze karten'
const festivalFDs = [
  ['gast', 'telefon'],
  ['film', 'preis, saal'],
  ['saal', 'plaetze'],
  ['gast, film', 'karten'],
]
// Every film keeps its highest listed price, so the cleaned tables have one row per film.
const cleanPrices =
  'UPDATE festival SET preis = (SELECT MAX(f.preis) FROM festival f WHERE f.film = festival.film)'
const tablesOnly =
  "SELECT name FROM sqlite_master WHERE type='table' AND name <> 'dual' ORDER BY name"
const roomsAndFilms =
  'CREATE TABLE saal (name VARCHAR2(20) PRIMARY KEY, plaetze NUMBER); CREATE TABLE film (titel VARCHAR2(40) PRIMARY KEY, preis NUMBER, fk_saal VARCHAR2(20) REFERENCES saal(name)); INSERT INTO saal SELECT DISTINCT saal, plaetze FROM festival; INSERT INTO film SELECT DISTINCT film, preis, saal FROM festival'

mission(
  87,
  'Zwei Preise',
  3,
  'Seit der Premiere will die halbe Stadt Karten für Junas Festivalwoche. Ich habe alles in eine einzige Liste geschrieben. Jetzt steht der Nachtzug auf Hannes Tafel mit zwei Preisen. Welcher stimmt?',
  'Neun Euro gelten. Aber die Kurzfilmnacht ist mit Bens Storno von der Liste verschwunden, und einen neuen Film kann ich ohne Gast gar nicht eintragen. Irgendetwas stimmt mit meiner Tabelle nicht.',
  sql(
    'festival',
    'Zeige jeden Film, der in der Festivalliste mit mehr als einem Preis steht, und die Zahl seiner verschiedenen Preise.',
    'SELECT film, COUNT(DISTINCT preis) FROM festival GROUP BY film HAVING COUNT(DISTINCT preis) > 1',
    'Steht dieselbe Angabe in vielen Zeilen, muss jede Änderung alle diese Zeilen treffen. Wird eine vergessen, widersprechen sich die Zeilen. Das heißt Änderungsanomalie. COUNT(DISTINCT spalte) zählt die verschiedenen Werte einer Gruppe.',
    'SELECT saal, COUNT(DISTINCT plaetze) FROM festival GROUP BY saal',
    'Was müsste bei einem einheitlichen Preis herauskommen? Gruppiere nach film und vergleiche COUNT(DISTINCT preis) in HAVING.',
  ),
  {
    ...sql(
      'festival',
      'Ari bestätigt: Der Nachtzug kostet 9 Euro. Setze den Preis in allen Zeilen dieses Films auf 9.',
      "UPDATE festival SET preis = 9 WHERE film = 'Nachtzug'",
      'Bei mehrfach gespeicherten Angaben reicht es nicht, eine Zeile zu korrigieren. Ein UPDATE mit einer Bedingung auf den Film trifft alle betroffenen Zeilen. In einer zerlegten Tabelle stünde der Preis nur ein einziges Mal.',
      "UPDATE festival SET plaetze = 130 WHERE saal = 'Aula'",
      'Woran erkennst du alle Zeilen des Films? Filtere in WHERE nach film, nicht nach dem Gast.',
    ),
    check: 'SELECT * FROM festival',
    audit: ['festival'],
  },
  {
    ...sql(
      'festival',
      'Ben Mayer storniert seine Karte für die Kurzfilmnacht. Lösche genau diese Buchung.',
      "DELETE FROM festival WHERE gast = 'Ben Mayer' AND film = 'Kurzfilmnacht'",
      'War es die letzte Buchung eines Films, verschwinden mit ihr auch Preis und Saal des Films. Das ist eine Löschanomalie: Mit einer Tatsache geht eine zweite verloren.',
      "DELETE FROM festival WHERE gast = 'Ada Mailer' AND film = 'Regenkino'",
      'Welche zwei Angaben bestimmen genau diese Buchung? Verbinde gast und film mit AND.',
    ),
    check: 'SELECT * FROM festival',
    audit: ['festival'],
  },
  choice(
    'Hanne möchte den neuen Film Lichtspiel für 6 Euro ins Programm nehmen. Noch hat niemand gebucht. Warum geht das mit der Festivalliste nicht?',
    'Jede Zeile braucht einen Gast. Ohne Buchung lässt sich der Film nicht eintragen. Das ist eine Einfügeanomalie.',
    [
      'Der Preis ist zu niedrig für die Tabelle. Das ist eine Änderungsanomalie.',
      'Der neue Film würde andere Zeilen löschen. Das ist eine Löschanomalie.',
      'Der Saal ist voll. Das ist eine Frage der Platzzahl, keine Anomalie.',
    ],
    'Eine Einfügeanomalie entsteht, wenn sich eine Tatsache nur zusammen mit einer anderen speichern lässt. In der Festivalliste hängt jeder Film an einer Buchung.',
    'Ein neues Produkt kommt nicht auf die Bonliste, solange es niemand gekauft hat.',
    'Was fehlt dem neuen Film, um eine Zeile zu füllen? Denk an den Gast in jeder Zeile.',
  ),
)

mission(
  88,
  'Vier Wächter',
  0,
  'Bevor wir die Liste umbauen, will ich wissen, welche Fehler eine richtige Datenbank von selbst verhindert hätte. Ada steht zum Beispiel zweimal drin, mit derselben Karte.',
  'Vier Arten von Integrität, vier Wächter. Ich schreibe sie auf die Rückseite des Programmhefts. Milo fragt schon, welche Angaben eigentlich voneinander abhängen.',
  sql(
    'festival',
    'Finde doppelte Buchungen. Zeige gast, film und die Anzahl für jedes Paar aus gast und film, das mehr als einmal vorkommt.',
    'SELECT gast, film, COUNT(*) FROM festival GROUP BY gast, film HAVING COUNT(*) > 1',
    'Entity-Integrität verlangt, dass jede Zeile über ihren Primärschlüssel eindeutig ist und der Schlüssel nie leer bleibt. Die Festivalliste hat keinen Schlüssel. Deshalb kann dieselbe Buchung doppelt stehen.',
    'SELECT nr, COUNT(*) FROM buchung GROUP BY nr HAVING COUNT(*) > 1',
    'Welche zwei Spalten sollen zusammen eindeutig sein? Gruppiere nach beiden und behalte Gruppen mit mehr als einer Zeile.',
  ),
  choice(
    'Auf einem Ticket steht der Film Lichtspiel. Im Programm gibt es ihn nicht. Welche Integrität ist verletzt?',
    'Referentielle Integrität: Ein Fremdschlüssel verweist auf einen Film, den es nicht gibt.',
    [
      'Entity-Integrität: Der Primärschlüssel des Tickets ist doppelt.',
      'Semantische Integrität: Der Filmtitel ist zu lang.',
      'Ablaufintegrität: Zwei Kassen schreiben gleichzeitig.',
    ],
    'Referentielle Integrität: Jeder Wert eines Fremdschlüssels muss in der referenzierten Tabelle vorkommen oder leer sein. In Oracle sichert das ein FOREIGN KEY.',
    'CREATE TABLE ticket (fk_film VARCHAR2(40) REFERENCES film(titel))',
    'Worauf zeigt der Filmtitel auf dem Ticket? Denk an Verweise zwischen Tabellen.',
  ),
  choice(
    'In der Kasse steht eine Buchung mit karten = -2. Welche Integrität fehlt hier?',
    'Semantische Integrität: Der Wert ergibt fachlich keinen Sinn. Eine CHECK-Regel verhindert ihn.',
    [
      'Referentielle Integrität: Die Karte verweist ins Leere.',
      'Entity-Integrität: Die Karte hat keinen Schlüssel.',
      'Ablaufintegrität: Die Karte wurde zu spät gebucht.',
    ],
    'Semantische Integrität prüft, ob ein Wert zu seiner Bedeutung passt, etwa eine positive Kartenzahl oder ein gültiger Preis. In SQL setzt du dafür CHECK ein.',
    'ALTER TABLE ticket ADD CONSTRAINT ck_karten CHECK (karten > 0)',
    'Kann man -2 Karten kaufen? Denk an Regeln mit CHECK.',
  ),
  choice(
    'Zwei Kassen verkaufen in derselben Sekunde den letzten Platz im Keller. Welche Integrität schützt davor?',
    'Ablaufintegrität: Gleichzeitige Transaktionen dürfen sich nicht gegenseitig stören.',
    [
      'Semantische Integrität: Der Keller hat zu wenige Plätze.',
      'Referentielle Integrität: Der Saal fehlt in der Saaltabelle.',
      'Entity-Integrität: Der Platz hat keinen Primärschlüssel.',
    ],
    'Ablaufintegrität betrifft den Mehrbenutzerbetrieb. Transaktionen und Sperren sorgen dafür, dass gleichzeitige Änderungen ein korrektes Ergebnis liefern. Das kennst du aus Kapitel 9.',
    "UPDATE saal SET plaetze = plaetze - 1 WHERE name = 'Keller'; COMMIT",
    'Was passiert hier gleichzeitig? Denk an Transaktionen aus Kapitel 9.',
  ),
)

mission(
  89,
  'Wer hängt woran?',
  1,
  'Tarek will das neue Buchungssystem planen. Dafür müssen wir wissen, welche Angabe welche bestimmt. Hängt die Platzzahl wirklich nur am Saal?',
  'Der Saal bestimmt die Plätze. Die Telefonnummer bestimmt den Gast aber nicht, Mira und Ida teilen sich eine. Tarek will jetzt wissen, was eine Buchung eindeutig macht.',
  sql(
    'festival',
    'Prüfe saal → plaetze. Zeige jeden Saal mit der Zahl seiner verschiedenen Platzzahlen.',
    'SELECT saal, COUNT(DISTINCT plaetze) FROM festival GROUP BY saal',
    'Eine funktionale Abhängigkeit X → Y bedeutet: Gleiche Werte bei X haben immer gleiche Werte bei Y. In den Daten prüfst du das, indem du nach X gruppierst und die verschiedenen Y zählst. Steht überall 1, widersprechen die Daten der FD nicht.',
    'SELECT film, COUNT(DISTINCT saal) FROM festival GROUP BY film',
    'Wie viele Platzzahlen darf ein Saal höchstens haben? Gruppiere nach saal und zähle DISTINCT plaetze.',
  ),
  sql(
    'festival',
    'Widerlege telefon → gast. Zeige jede Telefonnummer, unter der mehr als ein Gast gebucht hat, und die Zahl dieser Gäste.',
    'SELECT telefon, COUNT(DISTINCT gast) FROM festival GROUP BY telefon HAVING COUNT(DISTINCT gast) > 1',
    'Ein einziges Gegenbeispiel widerlegt eine FD: zwei Zeilen mit gleichem X und verschiedenem Y. HAVING behält nur die Gruppen, in denen das vorkommt.',
    'SELECT gast, COUNT(DISTINCT telefon) FROM festival GROUP BY gast HAVING COUNT(DISTINCT telefon) > 1',
    'Wie sieht ein Gegenbeispiel aus? Gruppiere nach telefon und behalte Gruppen mit mehr als einem Gast.',
  ),
  choice(
    'In allen Zeilen gehört zu jedem Film genau ein Saal. Was folgt daraus für film → saal?',
    'Die Daten widerlegen die FD nicht. Ob sie immer gilt, entscheidet die Bedeutung der Daten.',
    [
      'Die FD ist damit für alle Zeiten bewiesen.',
      'film ist dadurch ein Schlüsselkandidat der Festivalliste.',
      'saal → film gilt damit automatisch auch.',
    ],
    'Beispieldaten können eine FD nur widerlegen, nie beweisen. Eine FD ist eine Regel für alle erlaubten Zustände. Ob ein Film immer im selben Saal läuft, legt das Festival fest, nicht die Liste von heute.',
    'Heute hat jeder Gast eine eigene Nummer. Morgen kann sich eine Familie ein Telefon teilen.',
    'Kann eine Liste von heute eine Regel für morgen beweisen? Unterscheide widerlegen und beweisen.',
  ),
)

mission(
  90,
  'Der Schlüsselbund',
  2,
  'Tarek hat die Abhängigkeiten an sein Whiteboard geschrieben. Bevor wir Tabellen bauen, brauchen wir die Schlüssel. Ich rechne mit, du schreibst.',
  'Gast und Film zusammen sind der Schlüssel der Festivalliste. Bei den Vorstellungen gibt es sogar zwei. Ari wartet schon mit der Schere für die Zerlegung.',
  fd(
    'closure',
    festival,
    festivalFDs,
    'film',
    'Festival(gast, telefon, film, preis, saal, plaetze, karten) hat vier FDs: gast → telefon; film → preis, saal; saal → plaetze; gast, film → karten. Berechne die Hülle {film}+.',
    'Die Hülle X+ enthält alle Attribute, die X bestimmt. Starte mit X selbst. Nimm die rechte Seite jeder FD dazu, deren linke Seite schon ganz enthalten ist. Wiederhole das, bis nichts Neues dazukommt.',
    '{gast}+ = {gast, telefon}',
    'Welche FD beginnt mit film, und was folgt aus ihrem Ergebnis? Wende danach saal → plaetze an.',
  ),
  fd(
    'keys',
    festival,
    festivalFDs,
    '',
    'Bestimme alle Schlüsselkandidaten von Festival mit denselben FDs. Schreibe jeden Schlüssel in geschweifte Klammern.',
    'Ein Schlüsselkandidat bestimmt alle Attribute und ist minimal: Kein Attribut lässt sich weglassen. Attribute, die auf keiner rechten Seite stehen, gehören in jeden Schlüssel.',
    '{gast, film, telefon} bestimmt alles, enthält aber telefon unnötig.',
    'Welche Attribute stehen nie rechts? Berechne die Hülle genau dieser Menge.',
  ),
  fd(
    'keys',
    'film saal beginn regie',
    [
      ['film', 'regie'],
      ['saal, beginn', 'film'],
      ['film, beginn', 'saal'],
    ],
    '',
    'Vorstellung(film, saal, beginn, regie) hat drei FDs: film → regie; saal, beginn → film; film, beginn → saal. Bestimme alle Schlüsselkandidaten.',
    'Eine Relation kann mehrere Schlüsselkandidaten haben. Prüfe nach dem Pflichtteil auch Kombinationen mit verschiedenen weiteren Attributen.',
    '{beginn}+ = {beginn}',
    'Welches Attribut steht nie rechts? Kombiniere beginn mit je einem weiteren Attribut und berechne die Hülle.',
  ),
)

mission(
  91,
  'Die Zerlegung',
  3,
  'Ich teile die Liste jetzt in richtige Tabellen. Erst will ich verstehen, welche Normalform wo verletzt ist. Dann baust du mit mir die neuen Tabellen.',
  'Saal, Film, Gast und Ticket stehen jetzt einzeln. Jeder Preis steht nur noch einmal. Hanne will sofort eine neue Liste für ihre Tafel.',
  choice(
    'Hanne führt Vorbestellungen so: In der Spalte snacks steht bei Mira „Äpfel, Saft, Brezel“. Welche Normalform verletzt das zuerst?',
    'Die 1NF, weil ein Feld mehrere Werte enthält.',
    [
      'Die 2NF, weil snacks nur vom Gast abhängt.',
      'Die 3NF, weil snacks transitiv vom Gast abhängt.',
      'Keine, solange jeder Gast nur eine Zeile hat.',
    ],
    'Die 1NF verlangt atomare Werte: In jedem Feld steht genau ein Wert, keine Liste und keine Wiederholungsgruppe. Aus einer Liste werden mehrere Zeilen.',
    'gast | snack\nMira | Äpfel\nMira | Saft',
    'Wie viele Werte stehen in einem Feld? Prüfe die erste Normalform.',
  ),
  choice(
    'Der Schlüssel von Festival ist {gast, film}. Welche Abhängigkeit verletzt die 2NF?',
    'film → preis, saal: Diese Attribute hängen nur von einem Teil des Schlüssels ab.',
    [
      'gast, film → karten: karten hängt vom ganzen Schlüssel ab.',
      'saal → plaetze: plaetze hängt von einem Nichtschlüsselattribut ab.',
      'Keine, die Festivalliste ist schon in der 2NF.',
    ],
    'Die 2NF verlangt die 1NF und dass jedes Nichtschlüsselattribut vom ganzen Schlüssel abhängt, nicht nur von einem Teil. Solche Teilabhängigkeiten wandern in eine eigene Tabelle. Die 3NF verbietet zusätzlich transitive Abhängigkeiten über andere Nichtschlüsselattribute.',
    'gast → telefon ist ebenfalls eine Teilabhängigkeit.',
    'Welche FD hat links nur einen Teil von {gast, film}? Unterscheide Teil- und transitive Abhängigkeit.',
  ),
  {
    ...sql(
      'festival',
      'Baue die 3NF-Tabellen für Säle und Filme. saal: name VARCHAR2(20) als Primärschlüssel und plaetze NUMBER. film: titel VARCHAR2(40) als Primärschlüssel, preis NUMBER und fk_saal VARCHAR2(20) als Fremdschlüssel auf saal(name). Fülle beide aus festival, jede Zeile nur einmal. Die Preise sind schon bereinigt.',
      roomsAndFilms,
      'In der 3NF bekommt jede Abhängigkeit ihre eigene Tabelle: saal → plaetze in saal, film → preis, saal in film. Die Determinante wird Primärschlüssel, der Saal im Film wird Fremdschlüssel. INSERT INTO … SELECT DISTINCT füllt eine Tabelle ohne Wiederholungen. Lege zuerst die Tabelle an, auf die verwiesen wird.',
      'CREATE TABLE ort (name VARCHAR2(20) PRIMARY KEY); INSERT INTO ort SELECT DISTINCT saal FROM festival',
      'Welche Tabelle muss zuerst existieren? Lege saal an und fülle sie, dann film mit REFERENCES saal(name).',
    ),
    before: cleanPrices,
    check: tablesOnly,
    schema: ['saal', 'film'],
    audit: ['saal', 'film'],
  },
  {
    ...sql(
      'festival',
      'saal und film stehen schon. Lege gast mit name VARCHAR2(40) als Primärschlüssel und telefon VARCHAR2(20) an. ticket bekommt fk_gast VARCHAR2(40) auf gast(name), fk_film VARCHAR2(40) auf film(titel), karten NUMBER und den Primärschlüssel aus fk_gast und fk_film. Fülle beide aus festival. Doppelte Zeilen zählen nur einmal.',
      'CREATE TABLE gast (name VARCHAR2(40) PRIMARY KEY, telefon VARCHAR2(20)); CREATE TABLE ticket (fk_gast VARCHAR2(40) REFERENCES gast(name), fk_film VARCHAR2(40) REFERENCES film(titel), karten NUMBER, PRIMARY KEY (fk_gast, fk_film)); INSERT INTO gast SELECT DISTINCT gast, telefon FROM festival; INSERT INTO ticket SELECT DISTINCT gast, film, karten FROM festival',
      'Was vom ganzen Schlüssel abhängt, bleibt in der Beziehungstabelle: ticket hält nur noch beide Schlüssel und karten. Ein zusammengesetzter Primärschlüssel steht als PRIMARY KEY (a, b) am Ende der Spaltenliste.',
      'CREATE TABLE besuch (fk_gast VARCHAR2(40), tag DATE, PRIMARY KEY (fk_gast, tag))',
      'Welche Tabelle braucht zwei Schlüsselspalten? Lege gast vor ticket an und setze PRIMARY KEY (fk_gast, fk_film) ans Ende.',
    ),
    before: cleanPrices + '; ' + roomsAndFilms,
    check: tablesOnly,
    schema: ['gast', 'ticket'],
    audit: ['gast', 'ticket'],
  },
)

mission(
  92,
  'Was der Verbund verrät',
  1,
  'Ari hatte zuerst anders geschnitten: Gäste mit Sälen, Säle mit Filmen. Klingt ordentlich. Aber setze ich beides wieder zusammen, sitzen plötzlich Leute in Filmen, die sie nie gebucht haben.',
  'Ein Schnitt am Saal erfindet Buchungen, ein Schnitt am Film verliert nichts. Tarek hängt die Regeln für verlustfreie Zerlegungen an die Wand von Studio 12.',
  {
    ...sql(
      'festival',
      'Ari hat festival in teil_a(gast, saal) und teil_b(saal, film) zerlegt. Zeige gast und film aller Paare, die der Verbund über saal erzeugt, die in festival aber nicht vorkommen.',
      'SELECT a.gast, b.film FROM teil_a a JOIN teil_b b ON a.saal = b.saal MINUS SELECT gast, film FROM festival',
      'Eine Zerlegung ist verbundtreu, wenn der Verbund der Teile genau die alten Zeilen ergibt. Ist das gemeinsame Attribut in keinem Teil Schlüssel, erzeugt der Verbund zusätzliche, falsche Zeilen. MINUS zeigt genau diese Zeilen.',
      'SELECT gast FROM teil_a MINUS SELECT gast FROM festival',
      'Was liefert der JOIN mehr als die alte Liste? Verbinde teil_a und teil_b über saal und ziehe die Paare aus festival mit MINUS ab.',
      { require: '\\bminus\\b' },
    ),
    before:
      'CREATE TABLE teil_a AS SELECT DISTINCT gast, saal FROM festival; CREATE TABLE teil_b AS SELECT DISTINCT saal, film FROM festival',
  },
  choice(
    'Ari zerlegt nun in film(titel, preis, saal) und ticket(gast, film, karten). Warum ist diese Zerlegung verbundtreu?',
    'Das gemeinsame Attribut ist der Schlüssel von film. Jede Ticketzeile findet genau einen passenden Film.',
    [
      'Weil beide Teile gleich viele Spalten haben.',
      'Weil ticket mehr Zeilen hat als film.',
      'Weil saal in beiden Teilen vorkommt.',
    ],
    'Eine Zerlegung in zwei Teile ist verbundtreu, wenn die gemeinsamen Attribute in mindestens einem Teil Schlüssel sind. Dann passt jede Zeile beim Verbund zu genau einer Zeile der anderen Seite.',
    'teil_a(gast, saal) ⋈ teil_b(saal, film): saal ist in keinem Teil Schlüssel.',
    'Welche Rolle spielt das gemeinsame Attribut? Prüfe, ob es in einem Teil Schlüssel ist.',
  ),
  choice(
    'Was bedeutet es, dass die Zerlegung in saal, film, gast und ticket abhängigkeitstreu ist?',
    'Jede FD lässt sich innerhalb einer einzigen neuen Tabelle prüfen.',
    [
      'Jede neue Tabelle hat einen Fremdschlüssel.',
      'Der Verbund aller Tabellen hat keine doppelten Zeilen.',
      'Keine Tabelle hat mehr als drei Spalten.',
    ],
    'Abhängigkeitstreu heißt: Alle FDs bleiben erhalten, jede liegt vollständig in einer Tabelle. Dann prüft schon der Primärschlüssel einer einzelnen Tabelle die Regel, ganz ohne Verbund.',
    'saal → plaetze liegt ganz in saal(name, plaetze).',
    'Wo steht nach der Zerlegung die FD saal → plaetze? Prüfe, ob jede FD in eine Tabelle passt.',
  ),
  choice(
    'Was verlangt die BCNF über die 3NF hinaus?',
    'Jede Determinante einer nicht-trivialen FD ist ein Schlüsselkandidat.',
    [
      'Jede Tabelle hat genau einen Schlüsselkandidaten.',
      'Es gibt keine Fremdschlüssel mehr.',
      'Alle Attribute sind atomar.',
    ],
    'In der 3NF darf eine FD auf ein Schlüsselattribut zeigen, auch wenn links kein Schlüssel steht. Die BCNF verbietet das: Links steht immer ein Schlüsselkandidat. Eine BCNF-Zerlegung ist verbundtreu, aber nicht immer abhängigkeitstreu.',
    'Betreuung(gast, saal, helfer) mit helfer → saal ist in der 3NF, aber nicht in der BCNF, weil helfer kein Schlüssel ist.',
    'Was muss links in jeder FD stehen? Denk an Determinanten und Schlüsselkandidaten.',
  ),
)

mission(
  93,
  'Formeln an der Tafel',
  2,
  'Herr Kern hat Formeln mit σ und π geschickt. Er sagt, das ist nur SQL in einer anderen Schrift. Übersetz sie mir für die neuen Tabellen.',
  'Selektion filtert Zeilen, Projektion wählt Spalten und entfernt Doppelte. Mit diesen Formeln liest du jetzt auch die Aufgaben auf dem Prüfungsblatt.',
  sql(
    'saal film',
    'Übersetze σ preis > 7 (film) in SQL. Gib alle Spalten aus.',
    'SELECT * FROM film WHERE preis > 7',
    'Die Selektion σ wählt Zeilen aus. Die Bedingung im Index wird zur WHERE-Klausel. Alle Spalten bleiben erhalten.',
    'SELECT * FROM saal WHERE plaetze < 50',
    'Welcher SQL-Teil filtert Zeilen? Schreibe die Bedingung aus σ in WHERE.',
  ),
  sql(
    'saal film',
    'Übersetze π fk_saal (film) in SQL.',
    'SELECT DISTINCT fk_saal FROM film',
    'Die Projektion π wählt Spalten aus. Eine Relation ist eine Menge, deshalb fallen doppelte Zeilen weg. In SQL brauchst du dafür DISTINCT.',
    'SELECT DISTINCT plaetze FROM saal',
    'Was passiert mit einem Saal, in dem mehrere Filme laufen? Ergänze DISTINCT.',
  ),
  sql(
    'saal film',
    'Übersetze π titel, plaetze (σ plaetze < 100 (film ⋈ fk_saal = name saal)) in SQL.',
    'SELECT DISTINCT f.titel, s.plaetze FROM film f JOIN saal s ON f.fk_saal = s.name WHERE s.plaetze < 100',
    'Lies verschachtelte Ausdrücke von innen nach außen. Der Verbund ⋈ wird zum JOIN mit der Bedingung im Index. Danach filtert σ, zuletzt wählt π die Spalten mit DISTINCT.',
    'SELECT DISTINCT s.name FROM film f JOIN saal s ON f.fk_saal = s.name WHERE f.preis < 8',
    'Was steht ganz innen? Beginne mit dem JOIN, ergänze WHERE und wähle dann zwei Spalten mit DISTINCT.',
  ),
)

mission(
  94,
  'Hannes Lieferliste',
  3,
  'Hanne hat gesehen, was wir mit der Festivalliste gemacht haben. Jetzt will sie dasselbe für ihre Lieferungen. Das ist wie die Übung aus dem Kurs, nur mit Äpfeln.',
  'Hanne teilt ihre Liste in drei Tabellen. Bei den Äpfeln steht jetzt nur noch eine Sorte. Juna fragt, ob du den ganzen Weg noch einmal Schritt für Schritt zeigen kannst.',
  fd(
    'keys',
    'datum lieferant telefon produkt sorte menge',
    [
      ['lieferant', 'telefon'],
      ['produkt', 'sorte'],
      ['datum, lieferant, produkt', 'menge'],
    ],
    '',
    'Lieferung(datum, lieferant, telefon, produkt, sorte, menge) hat drei FDs: lieferant → telefon; produkt → sorte; datum, lieferant, produkt → menge. Bestimme alle Schlüsselkandidaten.',
    'Beginne mit den Attributen, die auf keiner rechten Seite stehen. Bestimmt ihre Hülle schon alles, sind sie der einzige Schlüsselkandidat.',
    '{lieferant}+ = {lieferant, telefon}',
    'Welche Attribute stehen nie rechts? Berechne die Hülle von datum, lieferant und produkt.',
  ),
  choice(
    'In welcher Normalform ist Lieferung höchstens?',
    'In der 1NF: telefon und sorte hängen nur von einem Teil des Schlüssels ab.',
    [
      'In der 2NF: Es gibt nur transitive Abhängigkeiten.',
      'In der 3NF: Jede FD hat links einen Schlüssel.',
      'In der BCNF: Der Schlüssel besteht aus drei Attributen.',
    ],
    'Gehe die Normalformen der Reihe nach durch. Sind alle Werte atomar, gilt die 1NF. Hängt ein Nichtschlüsselattribut nur von einem Teil des Schlüssels ab, ist die 2NF verletzt. Höher kann die Relation dann nicht sein.',
    'Festival mit dem Schlüssel {gast, film} war wegen film → preis nur in der 1NF.',
    'Welche FDs haben links nur einen Teil des Schlüssels? Prüfe die 2NF.',
  ),
  choice(
    'Welche Zerlegung bringt Lieferung verlustfrei in die 3NF?',
    'Lieferant(lieferant, telefon), Produkt(produkt, sorte), Lieferung(datum, #lieferant, #produkt, menge)',
    [
      'Lieferant(lieferant, telefon), Lieferung(datum, #lieferant, produkt, sorte, menge)',
      'Produkt(produkt, sorte, menge), Lieferant(lieferant, telefon, datum)',
      'Lieferung(datum, lieferant, produkt), Rest(telefon, sorte, menge)',
    ],
    'Jede Teilabhängigkeit bekommt eine eigene Tabelle mit ihrer Determinante als Primärschlüssel. Die Ausgangstabelle behält den ganzen Schlüssel und die davon abhängigen Attribute. Mit # verweist sie auf die neuen Tabellen.',
    'Gast(gast, telefon), Film(film, preis, #saal), Saal(saal, plaetze), Ticket(#gast, #film, karten)',
    'Wo landen telefon und sorte? Jede Teilabhängigkeit wird eine Tabelle, menge bleibt beim ganzen Schlüssel.',
  ),
  sql(
    'lieferung',
    'Prüfe produkt → sorte in Hannes Liste. Zeige jedes Produkt, das mit mehr als einer Sorte eingetragen ist, zusammen mit jeder seiner Sorten.',
    'SELECT DISTINCT produkt, sorte FROM lieferung WHERE produkt IN (SELECT produkt FROM lieferung GROUP BY produkt HAVING COUNT(DISTINCT sorte) > 1)',
    'Prüfe die Daten, bevor du zerlegst. Verletzt eine Zeile die FD, scheitert später der Primärschlüssel der neuen Tabelle. Die Unterabfrage sucht die betroffenen Produkte, die äußere Abfrage zeigt ihre Sorten.',
    'SELECT DISTINCT lieferant, telefon FROM lieferung WHERE lieferant IN (SELECT lieferant FROM lieferung GROUP BY lieferant HAVING COUNT(DISTINCT telefon) > 1)',
    'Welche Produkte haben mehrere Sorten? Suche sie in einer Unterabfrage mit HAVING und zeige dann DISTINCT produkt und sorte.',
  ),
)

mission(
  95,
  'Schritt für Schritt',
  0,
  'Die Helfer für die Festivalwoche stehen in einer einzigen Liste, wie früher die Gäste. Zeig mir den Weg einmal ganz in Ruhe, Schritt für Schritt.',
  'Schichten, Stationen und Leitungen stehen jetzt getrennt. In Studio 12 zeichnet Tarek schon Rechtecke und Rauten für das neue Buchungssystem ans Whiteboard.',
  fd(
    'closure',
    'helfer name schicht station leitung',
    [
      ['helfer', 'name'],
      ['schicht', 'station'],
      ['station', 'leitung'],
    ],
    'schicht',
    'Dienst(helfer, name, schicht, station, leitung) hat drei FDs: helfer → name; schicht → station; station → leitung. Der Schlüssel ist {helfer, schicht}. Berechne {schicht}+.',
    'Schritt 1: Hüllen zeigen, was ein Teil des Schlüssels allein bestimmt. Alles in {schicht}+ außer schicht selbst hängt nur von einem Teil des Schlüssels ab.',
    '{helfer}+ = {helfer, name}',
    'Welche FD beginnt mit schicht, und welche mit deren Ergebnis? Wende beide nacheinander an.',
  ),
  choice(
    'Nach der 2NF-Zerlegung gibt es Schicht(schicht, station, leitung). Warum ist sie noch nicht in der 3NF?',
    'leitung hängt über station transitiv von schicht ab.',
    [
      'station hängt nur von einem Teil des Schlüssels ab.',
      'schicht ist kein atomarer Wert.',
      'Schicht hat keinen Fremdschlüssel.',
    ],
    'Schritt 2: Eine transitive Abhängigkeit führt vom Schlüssel über ein Nichtschlüsselattribut zu einem weiteren. Die 3NF löst sie in eine eigene Tabelle: Station(station, leitung).',
    'film → saal → plaetze war in der Festivalliste transitiv.',
    'Wovon hängt leitung direkt ab? Folge der Kette schicht → station → leitung.',
  ),
  {
    ...sql(
      'dienst',
      'Schritt 3: Lege die Tabelle station mit den Spalten station und leitung an, jede Kombination einmal. Nutze CREATE TABLE … AS SELECT.',
      'CREATE TABLE station AS SELECT DISTINCT station, leitung FROM dienst',
      'CREATE TABLE … AS SELECT legt eine Tabelle direkt aus einem Abfrageergebnis an. Schlüssel und Fremdschlüssel kommen dabei nicht mit. Sie folgen mit ALTER TABLE, wie in Kapitel 5.',
      'CREATE TABLE helfer AS SELECT DISTINCT helfer, name FROM dienst',
      'Welche Spalten gehören zur transitiven FD? Wähle station und leitung mit DISTINCT.',
    ),
    check: 'SELECT * FROM station',
    audit: ['station'],
  },
)
