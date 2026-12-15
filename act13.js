// Act III, chapter 17 "Wenn das Netz reißt": NoSQL basics, CAP, BASE and
// MapReduce (TP3-24 to TP3-30). Case first + i belongs to TP3-24 + i. The
// course slides F22 to F24 were not available; the questions follow the
// learning plan and mark the comparison table as an own exercise.
import { mission, sql } from './story.js'
import { field, formAnswer } from './erm.js'

// The chapter's first case. It follows chapter 16 "Pfade durch den Katalog".
export const first = 136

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
// One select per row: label, the right option and the options to choose from.
const rows = (options, pairs) =>
  pairs.map(([label, answer, why]) => field(label, options, answer, why))

mission(
  first,
  'Der Ansturm',
  2,
  'Der Vorverkauf ist seit drei Minuten offen, und der Server im Technikraum hängt. Ari will einen dickeren Rechner kaufen, ich will lieber mehrere kleine. Wer von uns hat recht?',
  'Der Vorverkauf läuft wieder, verteilt auf zwei Rechner. Nika hat die Daten gespiegelt, wie nach der Funkstille versprochen. Ari fragt, was passiert, wenn einer der beiden etwas anderes weiß als der andere.',
  choice(
    'Ari will den Server durch einen größeren mit mehr Speicher und schnellerer CPU ersetzen. Wie heißt das?',
    'Vertikale Skalierung: ein einzelner Rechner wird stärker.',
    [
      'Horizontale Skalierung: mehr Rechner teilen sich die Arbeit.',
      'Replikation: dieselben Daten liegen auf mehreren Rechnern.',
      'Sharding: die Daten werden aufgeteilt.',
    ],
    'Vertikal skalieren heißt, einen Rechner aufzurüsten (scale up). Das ist einfach, stößt aber an eine Obergrenze und bleibt ein einzelner Ausfallpunkt. Horizontal skalieren heißt, weitere Rechner dazuzustellen (scale out). Das wächst fast beliebig, verlangt aber, dass sich die Rechner die Daten teilen.',
    'Mehr Arbeitsspeicher für den einen Kassenrechner ist vertikal. Eine zweite Kasse daneben ist horizontal.',
    'Wird hier ein Rechner stärker, oder kommen Rechner dazu?',
  ),
  choice(
    'Warum lässt sich eine relationale Datenbank schwer auf viele Rechner verteilen?',
    'Joins und Transaktionen brauchen oft Daten von mehreren Rechnern gleichzeitig, und ACID verlangt, dass alle sofort denselben Stand sehen.',
    [
      'Weil SQL nur auf einem Rechner installiert werden darf.',
      'Weil Tabellen keine Schlüssel haben.',
      'Weil relationale Datenbanken keine Indizes kennen.',
    ],
    'Eine relationale Datenbank verspricht ACID: Jede Transaktion ist ganz oder gar nicht, und danach sehen alle denselben Stand. Liegen die Tabellen auf vielen Rechnern, müssen sich diese bei jedem Join und jeder Transaktion absprechen. Das kostet Zeit und fällt aus, sobald die Leitung zwischen ihnen gestört ist.',
    'Ein Join zwischen ticket auf Rechner A und gast auf Rechner B schickt Zeilen über das Netz hin und her.',
    'Was muss passieren, wenn ticket und gast auf zwei Rechnern liegen und du sie verbindest?',
  ),
  form(
    'Ordne jede Maßnahme zu.',
    rows(
      ['vertikal', 'horizontal'],
      [
        [
          'Mehr Arbeitsspeicher einbauen',
          'vertikal',
          'Der eine Rechner wird stärker.',
        ],
        [
          'Einen zweiten Server danebenstellen',
          'horizontal',
          'Ein weiterer Rechner teilt die Arbeit.',
        ],
        [
          'Eine schnellere CPU kaufen',
          'vertikal',
          'Auch das rüstet den einen Rechner auf.',
        ],
        [
          'Die Tickets auf drei Rechner verteilen',
          'horizontal',
          'Mehrere Rechner teilen sich die Daten.',
        ],
      ],
    ),
    'Vertikal: ein Rechner wird größer. Horizontal: es werden mehr Rechner. NoSQL-Systeme sind meist für horizontale Skalierung gebaut.',
    'Ein größerer Kühlschrank ist vertikal, ein zweiter Kühlschrank ist horizontal.',
    'Bleibt es ein Rechner, oder werden es mehr?',
  ),
)

mission(
  first + 1,
  'Später gleich',
  3,
  'Am Kassenhäuschen zeigt mein Bildschirm 40 freie Plätze, Junas zeigt 38. Nika sagt, das gleicht sich gleich aus. Bei der Bank würde ich da nervös werden. Wo ist der Unterschied?',
  'Ari hat beide Bildschirme nebeneinander gestellt. Nach ein paar Sekunden zeigen sie dieselbe Zahl. Er schreibt „BASE“ auf einen Zettel und darunter: „Basically gelassen bleiben“.',
  form(
    'Gehört die Aussage zu ACID oder zu BASE?',
    rows(
      ['ACID', 'BASE'],
      [
        ['Jede Transaktion gilt ganz oder gar nicht.', 'ACID', 'Atomicity.'],
        [
          'Das System antwortet fast immer, notfalls mit einem älteren Stand.',
          'BASE',
          'Basically Available.',
        ],
        [
          'Der Zustand darf sich ohne neue Eingabe noch ändern.',
          'BASE',
          'Soft state.',
        ],
        [
          'Nach dem Commit sehen alle sofort denselben Stand.',
          'ACID',
          'Consistency und Isolation.',
        ],
        [
          'Alle Kopien werden irgendwann gleich.',
          'BASE',
          'Eventual consistency.',
        ],
        [
          'Bestätigte Änderungen überstehen einen Absturz.',
          'ACID',
          'Durability.',
        ],
      ],
    ),
    'ACID (Atomicity, Consistency, Isolation, Durability) ist das Versprechen relationaler Datenbanken: sofort richtig und für alle gleich. BASE (Basically Available, Soft state, Eventual consistency) ist das Versprechen vieler NoSQL-Systeme: immer erreichbar, und die Kopien gleichen sich mit der Zeit an.',
    'Eine Überweisung braucht ACID. Die Zahl der Likes unter einem Foto darf ein paar Sekunden hinterherhinken, das ist BASE.',
    'Klingt die Aussage nach „sofort und für alle gleich“ oder nach „erreichbar, und später gleich“?',
  ),
  choice(
    'Wofür reicht Eventual Consistency beim Festival aus?',
    'Für die Zahl der Likes unter dem Festivalfoto in Sams App.',
    [
      'Für den Verkauf des letzten Platzes in der Aula.',
      'Für die Abbuchung des Ticketpreises.',
      'Für die Vergabe der Platznummern.',
    ],
    'Eventual Consistency passt, wo ein kurz veralteter Wert niemandem schadet. Wo zwei Leute nicht dasselbe bekommen dürfen oder Geld fließt, braucht es den sofort gleichen Stand.',
    'Die Anzahl der Aufrufe eines Videos darf hinterherhinken, der Kontostand nicht.',
    'Wo wäre ein Wert, der ein paar Sekunden alt ist, wirklich schlimm?',
  ),
)

mission(
  first + 2,
  'Die Leitung reißt',
  2,
  'Die Leitung zwischen Studio 11 und Studio 12 ist schon wieder weg, mitten im Vorverkauf. Drüben stehen zwanzig Leute vor Tareks Terminal. Verkaufen wir weiter, oder warten wir, bis die Leitung zurück ist?',
  'Am Morgen ist die Leitung zurück, und beide Hälften haben sich abgeglichen. Drei Plätze waren doppelt verkauft. Juna ruft die Gäste an und bietet ihnen Plätze in der ersten Reihe an. Nika bestellt einen zweiten Serverschrank.',
  choice(
    'Die Leitung zwischen den Studios ist getrennt (Partition). Studio 12 verkauft weiter. Was gibt es damit auf?',
    'Konsistenz: Beide Studios können denselben Platz verkaufen, weil keines vom anderen weiß.',
    [
      'Verfügbarkeit: Studio 12 nimmt keine Buchungen mehr an.',
      'Partitionstoleranz: Die Leitung muss sofort repariert werden.',
      'Nichts, mit genug Servern gehen alle drei.',
    ],
    'Das CAP-Theorem sagt: Ein verteiltes System kann bei einer Netzpartition (P) nur entweder konsistent (C, alle sehen denselben Stand) oder verfügbar (A, jede Anfrage bekommt eine Antwort) bleiben. Wer weiter verkauft, wählt AP und muss später Doppelbuchungen auflösen. Wer wartet, wählt CP und lässt die Leute stehen.',
    'Ein Geldautomat ohne Verbindung zur Bank, der trotzdem auszahlt, wählt Verfügbarkeit. Einer, der „Außer Betrieb“ zeigt, wählt Konsistenz.',
    'Was weiß Studio 12 während der Störung über die Verkäufe in Studio 11?',
  ),
  form(
    'Ordne jedes Verhalten bei einer Netzpartition zu.',
    rows(
      ['CP', 'AP'],
      [
        [
          'Die Bank sperrt Überweisungen, bis die Leitung zurück ist.',
          'CP',
          'Lieber keine Antwort als eine falsche.',
        ],
        [
          'Sams App zeigt Likes weiter an, auch wenn sie veraltet sind.',
          'AP',
          'Lieber eine alte Antwort als keine.',
        ],
        [
          'Studio 12 verkauft weiter und gleicht später ab.',
          'AP',
          'Verfügbar, Doppelbuchungen werden danach aufgelöst.',
        ],
        [
          'Tareks Terminal zeigt „Bitte warten“.',
          'CP',
          'Konsistent, aber nicht verfügbar.',
        ],
      ],
    ),
    'CP-Systeme verweigern während einer Partition lieber die Antwort. AP-Systeme antworten weiter und gleichen ihre Kopien danach an. Ohne Partition können beide konsistent und verfügbar sein, die Wahl fällt erst, wenn das Netz reißt.',
    'Ein Kalender, den du offline weiter bearbeiten kannst, ist AP.',
    'Antwortet das System während der Störung, oder wartet es?',
  ),
  sql(
    'verkauf',
    'Nach der Störung liegen die Verkäufe beider Studios in einer Tabelle. Zeige jeden Platz, der mehr als einmal verkauft wurde, mit der Zahl der Verkäufe, nach platz sortiert.',
    'SELECT platz, COUNT(*) FROM verkauf GROUP BY platz HAVING COUNT(*) > 1 ORDER BY platz',
    'Ein AP-System muss nach der Partition abgleichen. Doppelt vergebene Plätze findest du, indem du nach dem Platz gruppierst und nur Gruppen mit mehr als einer Zeile behältst.',
    'SELECT gast, COUNT(*) FROM buchung GROUP BY gast HAVING COUNT(*) > 1',
    'Was haben zwei Verkäufe desselben Platzes gemeinsam? Gruppiere danach und filtere die Gruppen mit HAVING.',
    { order: true },
  ),
)

mission(
  first + 3,
  'Spiegel und Scheiben',
  2,
  'Ich habe die Daten gespiegelt, aber Tarek fragt, ob man in Studio 12 auch schreiben darf oder nur lesen. Und Ari will die Tickets lieber aufteilen statt kopieren. Hilfst du mir, das auseinanderzuhalten?',
  'An Nikas Brett hängen jetzt zwei Zettel: „Spiegel: alles doppelt“ und „Scheiben: jeder ein Stück“. Darunter hat sie mit Rot geschrieben: Der zweite Schrank kommt morgen.',
  form(
    'Welcher Begriff passt zur Beschreibung?',
    rows(
      ['Master-Slave', 'Master-Master', 'Sharding'],
      [
        [
          'Studio 11 nimmt alle Buchungen an, Studio 12 hat eine Kopie zum Lesen.',
          'Master-Slave',
          'Nur einer schreibt, die anderen lesen.',
        ],
        [
          'Beide Studios nehmen Buchungen an und gleichen sich gegenseitig ab.',
          'Master-Master',
          'Alle schreiben, Konflikte sind möglich.',
        ],
        [
          'Vorstellungen 1 bis 50 liegen auf Rechner A, ab 51 auf Rechner B.',
          'Sharding',
          'Die Daten werden aufgeteilt, nicht kopiert.',
        ],
      ],
    ),
    'Replikation kopiert dieselben Daten auf mehrere Rechner. Bei Master-Slave schreibt nur der Master, die Slaves lesen und springen bei einem Ausfall ein. Bei Master-Master schreiben alle, dafür können Konflikte entstehen. Sharding teilt die Daten nach einem Schlüssel auf mehrere Rechner auf. Jeder trägt nur einen Teil, so wächst die Menge der speicherbaren Daten.',
    'Eine Bibliothek mit zwei gleichen Katalogen repliziert. Eine mit A bis M im Erdgeschoss und N bis Z im ersten Stock shardet.',
    'Liegen auf beiden Rechnern dieselben Daten oder verschiedene? Und wer darf schreiben?',
  ),
  choice(
    'Ari will die Tickets auf zwei Rechner aufteilen. Welcher Shard-Schlüssel hält alle Tickets einer Vorstellung zusammen?',
    'Die Nummer der Vorstellung: Alle Tickets einer Vorstellung landen auf demselben Rechner.',
    [
      'Der Preis: Teure Tickets auf Rechner A, günstige auf B.',
      'Der Anfangsbuchstabe des Gastes.',
      'Zufällig, damit beide gleich voll sind.',
    ],
    'Ein guter Shard-Schlüssel hält zusammen, was zusammen abgefragt wird. Die freien Plätze einer Vorstellung lassen sich dann auf einem einzigen Rechner zählen, ohne die anderen zu fragen.',
    'Ein Onlineshop teilt Bestellungen nach Kundennummer auf, damit die Bestellungen eines Kunden beisammenbleiben.',
    'Welche Frage stellt das Festival am häufigsten an die Tickets?',
  ),
)

mission(
  first + 4,
  'Vier Schubladen',
  0,
  'Tarek hat eine Liste mit Datenbanken, die alle NoSQL heißen. Redis, MongoDB, Cassandra, Neo4j. Für mich klingt das wie vier Bands. Was ist der Unterschied, und was davon bräuchten wir?',
  'Juna hat vier Schubladen beschriftet und in jede eine Karte gelegt. In der Schublade „Dokument“ liegen schon die Feedbackkarten der Gäste. Milo schaut hinein und zählt.',
  form(
    'Welche Art NoSQL-Datenbank ist das?',
    rows(
      ['Key-Value', 'Dokument', 'Wide Column', 'Graph'],
      [
        [
          'Redis',
          'Key-Value',
          'Zu jedem Schlüssel genau ein Wert, sehr schnell.',
        ],
        ['MongoDB', 'Dokument', 'Speichert JSON-artige Dokumente.'],
        [
          'Cassandra',
          'Wide Column',
          'Zeilen mit vielen, frei wählbaren Spalten.',
        ],
        ['Neo4j', 'Graph', 'Knoten und Kanten.'],
      ],
    ),
    'NoSQL ist ein Sammelbegriff für vier Arten. Key-Value-Speicher wie Redis merken sich zu einem Schlüssel einen Wert. Dokumentdatenbanken wie MongoDB speichern ganze Dokumente, meist JSON. Wide-Column-Speicher wie Cassandra legen Zeilen mit sehr vielen Spalten ab. Graphdatenbanken wie Neo4j speichern Knoten und die Beziehungen dazwischen.',
    'Ein Wörterbuch ist Key-Value, ein Aktenordner voller Formulare ist eine Dokumentdatenbank.',
    'Denke an die Form der Daten: ein Wert, ein Dokument, viele Spalten oder ein Netz?',
  ),
  form(
    'Welche Art passt am besten zur Aufgabe beim Festival?',
    rows(
      ['Key-Value', 'Dokument', 'Wide Column', 'Graph'],
      [
        [
          'Die Anmeldung in Sams App für die nächsten 30 Minuten merken',
          'Key-Value',
          'Ein Schlüssel, ein Wert, schnell weg.',
        ],
        [
          'Feedbackkarten mit unterschiedlich vielen Angaben',
          'Dokument',
          'Jede Karte ist ein eigenes Dokument.',
        ],
        [
          'Millionen Messwerte pro Sensor und Minute',
          'Wide Column',
          'Viele Spalten pro Zeile, gut verteilbar.',
        ],
        [
          'Wer hat wen zum Festival mitgebracht?',
          'Graph',
          'Ein Netz aus Personen und Beziehungen.',
        ],
      ],
    ),
    'Die Art folgt der Frage. Für schnelle Zwischenspeicher reicht Key-Value. Uneinheitliche Datensätze passen in Dokumente. Riesige, gleichförmige Datenmengen verteilt Wide Column. Beziehungen zwischen vielen Dingen beantwortet ein Graph am schnellsten.',
    'Ein Warenkorb ist Key-Value, ein soziales Netzwerk ein Graph.',
    'Was ist an den Daten besonders: kurzlebig, uneinheitlich, riesig oder vernetzt?',
  ),
)

const cards =
  'Karte 1: kino super kino\nKarte 2: super laut\nKarte 3: kino laut kino'

mission(
  first + 5,
  'Hundert Karten',
  1,
  'Juna hat mir hundert Feedbackkarten gegeben. Ich soll zählen, welches Wort am häufigsten vorkommt. Tarek sagt, große Firmen machen das mit MapReduce. Spielen wir es an drei Karten durch, bevor ich mit allen hundert anfange?',
  'Milo hat die Karten in drei Stapel sortiert und zählt laut. „kino“ gewinnt mit Abstand. Er klebt das Ergebnis an Junas Bildschirm und merkt, dass GROUP BY genau dasselbe tut.',
  choice(
    'Map: Was gibt die Map-Funktion für Karte 1 „kino super kino“ aus?',
    '(kino, 1), (super, 1), (kino, 1)',
    ['(kino, 2), (super, 1)', '(kino super kino, 1)', '(1, kino), (1, super)'],
    'MapReduce zählt in drei Schritten. Map zerlegt jede Eingabe für sich und gibt Paare aus Schlüssel und Wert aus, hier (Wort, 1) für jedes Wort. Map zählt noch nichts zusammen, das macht erst Reduce.',
    'Map für „rot blau rot“: (rot, 1), (blau, 1), (rot, 1).',
    'Map schaut nur auf ein Wort nach dem anderen. Was schreibt es für jedes Wort auf?',
    { text: cards, label: 'Feedbackkarten' },
  ),
  form(
    'Gruppieren (Shuffle): Welche Werte landen bei welchem Wort, wenn alle drei Karten gemappt sind?',
    rows(
      ['[1]', '[1, 1]', '[1, 1, 1]', '[1, 1, 1, 1]'],
      [
        ['kino', '[1, 1, 1, 1]', 'Zweimal auf Karte 1, zweimal auf Karte 3.'],
        ['super', '[1, 1]', 'Je einmal auf Karte 1 und 2.'],
        ['laut', '[1, 1]', 'Je einmal auf Karte 2 und 3.'],
      ],
    ),
    'Nach Map sammelt das System alle Paare mit demselben Schlüssel. Jedes Wort bekommt eine Liste seiner Einsen, egal von welcher Karte sie kommen. Diese Gruppen kann es auf verschiedene Rechner verteilen.',
    'Aus (rot, 1), (blau, 1), (rot, 1) wird rot → [1, 1] und blau → [1].',
    'Zähle jedes Vorkommen des Wortes auf allen drei Karten.',
    { text: cards, label: 'Feedbackkarten' },
  ),
  sql(
    'feedback',
    'Reduce in SQL: Die Tabelle feedback hat eine Zeile pro Wort auf einer Karte. Zähle, wie oft jedes Wort vorkommt, das häufigste zuerst, bei Gleichstand alphabetisch.',
    'SELECT wort, COUNT(*) FROM feedback GROUP BY wort ORDER BY COUNT(*) DESC, wort',
    'Reduce fasst jede Gruppe zu einem Ergebnis zusammen, hier die Summe der Einsen. In SQL erledigen GROUP BY und COUNT(*) Gruppieren und Reduce in einem Schritt. MapReduce macht dasselbe, nur verteilt auf viele Rechner.',
    'SELECT farbe, COUNT(*) FROM stimme GROUP BY farbe ORDER BY COUNT(*) DESC',
    'Wonach gruppierst du, und was zählst du pro Gruppe? Sortiere erst nach der Zahl, dann nach dem Wort.',
    { order: true },
  ),
)

mission(
  first + 6,
  'Die Vergleichstabelle',
  3,
  'Herr Kern will für die Prüfung eine Vergleichstabelle, SQL gegen NoSQL, aus dem Kopf. Ich habe am Markt ein leeres Blatt an die Kasse geklebt. Füllst du sie mit mir aus?',
  'Die Tabelle hängt neben dem Schema von neulich. Ari fotografiert sie für Herrn Kern. Nika ruft an: Der zweite Serverschrank ist da, und Hanne fragt nach einem Thermometer für den Kühlraum.',
  form(
    'Fülle die Vergleichstabelle aus. Was gilt typischerweise für relationale Datenbanken (SQL), was für NoSQL?',
    rows(
      ['SQL', 'NoSQL'],
      [
        [
          'Festes Schema, das vor dem ersten Datensatz steht',
          'SQL',
          'CREATE TABLE legt Spalten und Typen fest.',
        ],
        [
          'Jeder Datensatz darf andere Felder haben',
          'NoSQL',
          'Etwa Dokumente in MongoDB.',
        ],
        [
          'ACID-Transaktionen über mehrere Tabellen',
          'SQL',
          'Das Kernversprechen relationaler Systeme.',
        ],
        [
          'Eventual Consistency nach BASE',
          'NoSQL',
          'Viele verteilte Systeme gleichen später ab.',
        ],
        [
          'Wächst vor allem durch einen stärkeren Rechner',
          'SQL',
          'Vertikale Skalierung.',
        ],
        [
          'Wächst durch weitere Rechner',
          'NoSQL',
          'Horizontale Skalierung, Sharding.',
        ],
        [
          'Eine gemeinsame, genormte Abfragesprache',
          'SQL',
          'NoSQL-Systeme haben meist ihre eigene.',
        ],
      ],
    ),
    'Die Tabelle zeigt Tendenzen, keine Gesetze: Manche NoSQL-Systeme kennen Transaktionen, und relationale Systeme lassen sich mit Aufwand verteilen. In der Prüfung zählt, die typischen Unterschiede zu nennen und an einem Beispiel zu begründen.',
    'Kassenbuch: SQL. Feedback mit Fotos und freien Feldern: NoSQL.',
    'Gehe Zeile für Zeile: Schema, Konsistenz, Skalierung, Abfragesprache. Was hast du in den letzten Fällen gesehen?',
  ),
)
