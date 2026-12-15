// Act III, chapter 18 "Messwerte": MongoDB, InfluxDB and the TIG stack
// (TP3-31 to TP3-38). Case first + i belongs to TP3-31 + i. Guest feedback
// lands as documents in a document store; Hanne's cold room at the market
// gets a sensor that writes temperatures in line protocol. Both consoles are
// simulations in the browser (mongo.js, influx.js), never a real server.
import { mission, sql } from './story.js'
import { field, formAnswer } from './erm.js'

// The chapter's first case. Temporary number in this copy; the merge
// renumbers the chapter to 143–150.
export const first = 143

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
// MongoDB shell tasks. `state` names the collection whose final contents
// count (write tasks); otherwise the output of the last command counts.
const mongo = (prompt, answer, lesson, example, hint, extra = {}) => ({
  ...sql('', prompt, answer, lesson, example, hint),
  mongo: true,
  collections: ['feedback'],
  ...extra,
})
// InfluxDB console tasks. `influx` sets the start: databases and USE.
// With `state`, the databases at the end count, otherwise the last query.
const influx = (start, prompt, answer, lesson, example, hint, extra = {}) => ({
  ...sql('', prompt, answer, lesson, example, hint),
  influx: start,
  ...extra,
})
const markt = { dbs: ['markt'], use: 'markt' }

mission(
  first,
  'Post von den Gästen',
  0,
  'Seit gestern landet das Feedback der Gäste nicht mehr auf Karten in meiner Schublade, sondern in einer Datenbank. Nika nennt sie MongoDB. Da gibt es keine Tabellen, nur Dokumente, und jedes sieht ein bisschen anders aus. Ich soll heute allen antworten. Hilfst du mir, mich zurechtzufinden?',
  'Juna hat eine Liste mit Namen und Sternen, die neue Karte ist drin und Toms Feedback ist weg. Sie schiebt dir ihren Becher hin. Milo hat gefragt, ob man nicht gleich die schlechten Bewertungen zuerst sehen kann.',
  mongo(
    'Juna will einen Überblick. Zeige von allen Feedbacks nur gast und sterne, ohne _id.',
    'db.feedback.find({}, {gast: 1, sterne: 1, _id: 0})',
    'Eine Sammlung (collection) enthält Dokumente, so wie eine Tabelle Zeilen enthält. find(filter, projektion) liest sie. Der leere Filter {} passt auf alle Dokumente. Die Projektion wählt die Felder: 1 heißt zeigen. Die _id zeigt MongoDB immer mit, außer du schreibst _id: 0.',
    'db.gaeste.find({}, {name: 1, _id: 0})',
    'Welche Dokumente willst du? Alle, also {}. Welche Felder? Schreibe sie mit 1 in die Projektion und blende _id mit 0 aus.',
  ),
  mongo(
    'Eine Karte von heute fehlt noch: Hanne Vogt, Film Nachtzug, 4 Sterne, kanal Karte. Füge sie als ein Dokument ein.',
    "db.feedback.insertOne({gast: 'Hanne Vogt', film: 'Nachtzug', sterne: 4, kanal: 'Karte'})",
    'insertOne legt ein neues Dokument an. Felder stehen als feld: wert in geschweiften Klammern. Text steht in Anführungszeichen, Zahlen ohne. Ein Feld, das fehlt, schreibst du einfach nicht hin. Die _id vergibt MongoDB selbst.',
    "db.gaeste.insertOne({name: 'Ida Maier', plaetze: 2})",
    'Welche vier Felder hat die Karte? Schreibe sie in ein Dokument. Ist sterne ein Text oder eine Zahl?',
    { state: 'feedback' },
  ),
  mongo(
    'Juna hat alle Feedbacks aus der App gelesen. Setze bei allen Dokumenten mit kanal App das Feld gelesen auf true.',
    "db.feedback.updateMany({kanal: 'App'}, {$set: {gelesen: true}})",
    'updateMany(filter, änderung) ändert alle Dokumente, auf die der Filter passt. updateOne ändert nur das erste. Die Änderung braucht einen Operator: $set setzt ein Feld und legt es an, wenn es fehlt. Ohne $ wüsste MongoDB nicht, dass du nur ein Feld ändern willst.',
    "db.gaeste.updateOne({name: 'Ida Maier'}, {$set: {plaetze: 3}})",
    'Welche Dokumente betrifft es: eines oder alle aus der App? Danach kommt {$set: {feld: wert}}.',
    { state: 'feedback' },
  ),
  mongo(
    'Tom Rauch hat sein Feedback zurückgezogen. Lösche es und zähle danach, wie viele Feedbacks bleiben.',
    "db.feedback.deleteOne({gast: 'Tom Rauch'})\ndb.feedback.countDocuments({})",
    'deleteOne(filter) löscht das erste passende Dokument, deleteMany alle. countDocuments(filter) zählt, ohne die Dokumente zu zeigen. Mehrere Befehle schreibst du untereinander. Gewertet wird hier die Zahl am Ende.',
    "db.gaeste.deleteOne({name: 'Ida Maier'})\ndb.gaeste.countDocuments({})",
    'Welcher Filter findet genau Toms Dokument? Schreibe darunter countDocuments mit leerem Filter.',
  ),
)

mission(
  first + 1,
  'Die schlechten zuerst',
  1,
  'Ich plane die nächste Woche und will wissen, was den Leuten nicht gefallen hat. Aber Feedback mit fünf Sternen lese ich gerade nicht. In SQL hätte ich WHERE und ORDER BY. Wie geht das bei Dokumenten?',
  'Milo heftet die drei schlechten Feedbacks an seine Planung. Die Heizung in der Aula kommt auf die Liste. Am Rand notiert er, dass die Kommentare zu jedem Film eigentlich in den Film gehören.',
  mongo(
    'Zeige alle Feedbacks mit weniger als 3 Sternen, mit allen Feldern.',
    'db.feedback.find({sterne: {$lt: 3}})',
    'Vergleiche stehen als Operator im Filter: {feld: {$lt: wert}}. $lt heißt kleiner als, $lte kleiner oder gleich, $gt größer, $gte größer oder gleich. Ohne Projektion zeigt find alle Felder.',
    'db.gaeste.find({plaetze: {$gt: 2}})',
    'Welches Feld vergleichst du? Weniger als 3 heißt $lt mit der Grenze 3.',
  ),
  mongo(
    'Zeige gast und film aller Feedbacks zu Mondlicht oder Kurzfilmnacht, ohne _id.',
    "db.feedback.find({film: {$in: ['Mondlicht', 'Kurzfilmnacht']}}, {_id: 0, gast: 1, film: 1})",
    '$in prüft, ob ein Wert in einer Liste vorkommt, wie IN in SQL. Dasselbe geht mit $or und einer Liste von Bedingungen: {$or: [{film: …}, {film: …}]}. $and verlangt, dass alle Bedingungen zutreffen.',
    "db.gaeste.find({stadt: {$in: ['Wien', 'Graz']}}, {_id: 0, name: 1})",
    'Ein Feld, zwei erlaubte Werte. Welcher Operator nimmt eine Liste? Denke an die Projektion ohne _id.',
  ),
  mongo(
    'Milo will die zwei besten App-Feedbacks mit mehr als 2 Sternen sehen, das beste zuerst. Zeige gast und sterne ohne _id. Nutze $and und $gt.',
    "db.feedback.find({$and: [{kanal: 'App'}, {sterne: {$gt: 2}}]}, {_id: 0, gast: 1, sterne: 1}).sort({sterne: -1}).limit(2)",
    'An find hängst du weitere Schritte: sort({feld: -1}) sortiert absteigend, 1 aufsteigend. limit(n) behält die ersten n Dokumente. Erst wird gefiltert, dann sortiert, dann abgeschnitten, egal in welcher Reihenfolge du sort und limit schreibst.',
    "db.gaeste.find({stadt: 'Wien'}).sort({plaetze: -1}).limit(3)",
    'Welche zwei Bedingungen müssen beide gelten? Schreibe sie in $and. Danach sortieren mit -1 und auf zwei begrenzen.',
  ),
)

mission(
  first + 2,
  'Ein Dokument pro Film',
  2,
  'Milo will die Kommentare direkt beim Film sehen. In Oracle hätten wir zwei Tabellen und einen JOIN. In MongoDB kann ein Dokument andere Dokumente enthalten. Aber sollen wir wirklich alles hineinstecken? Lass uns das am Nachtzug ausprobieren.',
  'Die Sammlung filme läuft, das Feedback steckt im Film, und die Gäste bleiben eine eigene Sammlung. Nika lehnt sich zurück. Dann klingelt ihr Telefon: Hanne vom Markt, ihre Äpfel sind über Nacht weich geworden.',
  {
    ...sql(
      '',
      'Schreibe den Film Nachtzug als ein Dokument für MongoDB: titel, saal und eine Liste feedback. Jeder Eintrag darin hat gast und sterne.',
      '{"titel": "Nachtzug", "saal": "Aula", "feedback": [{"gast": "Mira Maier", "sterne": 5}, {"gast": "Lale Kern", "sterne": 4}, {"gast": "Ole Brandt", "sterne": 2}]}',
      'Aus zwei Tabellen mit Fremdschlüssel wird ein Dokument mit eingebetteter Liste. Die Spalte film brauchst du im Feedback nicht mehr, denn es steht schon im Film. MongoDB speichert Dokumente als BSON, geschrieben werden sie wie JSON.',
      '{"name": "Technik", "leute": [{"name": "Nika"}, {"name": "Ole"}]}',
      'Welche Zeilen der Tabelle feedback gehören zum Nachtzug? Schreibe sie als Liste unter den Schlüssel feedback.',
    ),
    json: true,
    text: 'film\ntitel       saal\nNachtzug    Aula\n\nfeedback\nnr  film        gast         sterne\n1   Nachtzug    Mira Maier   5\n3   Nachtzug    Lale Kern    4\n7   Nachtzug    Ole Brandt   2',
  },
  choice(
    'Jeder Gast hat eine Adresse und schreibt Feedback zu vielen Filmen. Wie speicherst du die Gäste?',
    'Als eigene Sammlung gaeste. Jedes Feedback nennt nur die gast_id, wie ein Fremdschlüssel.',
    [
      'Die ganze Adresse in jedes Feedback kopieren. Dann braucht man nie einen Verweis.',
      'Alle Filme in das Dokument des Gastes kopieren und die Sammlung filme löschen.',
      'Gar nicht, MongoDB kann nicht auf andere Dokumente verweisen.',
    ],
    'Einbetten passt, wenn Teile nur zu einem Dokument gehören und meist zusammen gelesen werden, wie das Feedback im Film. Referenzieren passt, wenn dieselben Daten an vielen Stellen vorkommen oder sich ändern, wie ein Gast mit Adresse. Sonst entstehen Kopien und dieselben Anomalien wie in einer nicht normalisierten Tabelle.',
    'Eine Bestellung bettet ihre Positionen ein, verweist aber mit kunde_id auf den Kunden.',
    'Was passiert mit zwanzig Kopien der Adresse, wenn der Gast umzieht?',
  ),
  mongo(
    'In der Sammlung filme steckt das Feedback im Film. Zeige nur den titel aller Filme, die mindestens ein Feedback mit höchstens 2 Sternen haben.',
    "db.filme.find({'feedback.sterne': {$lte: 2}}, {_id: 0, titel: 1})",
    'In eingebettete Dokumente greifst du mit einem Pfad aus Punkten: "feedback.sterne". Der Pfad steht in Anführungszeichen. Ist feedback eine Liste, passt das Dokument, sobald ein Eintrag die Bedingung erfüllt.',
    "db.abteilungen.find({'leute.name': 'Nika'}, {_id: 0, name: 1})",
    'Wie heißt der Weg vom Film zu den Sternen? Setze ihn in Anführungszeichen und vergleiche mit $lte.',
    { collections: ['filme'] },
  ),
)

mission(
  first + 3,
  'Der Kühlraum',
  3,
  'Hanne ist ganz aufgelöst. Im Kühlraum am Markt sind ihre Äpfel über Nacht weich geworden, und niemand weiß, wann es zu warm wurde. Nika hat einen Sensor bestellt, der Temperaturen in eine InfluxDB schreibt. Bevor er kommt, richten wir die Datenbank ein. Ich habe die Konsole hier am Kassenlaptop offen.',
  'Die Datenbank steht, der erste Messwert ist drin. Ari zeigt dir noch die alte Datenbank markt mit den Werten von gestern Nacht. Hanne fragt, was raum=kuehlraum eigentlich bedeutet.',
  influx(
    { dbs: ['markt'] },
    'Lege die Datenbank kuehlung an und wähle sie aus.',
    'CREATE DATABASE kuehlung\nUSE kuehlung',
    'InfluxDB ist eine Zeitreihendatenbank: Sie speichert Messwerte mit Zeitstempel. In der Konsole legt CREATE DATABASE eine Datenbank an. USE wählt sie aus, danach gelten alle Befehle für sie. Ein Befehl steht in einer Zeile.',
    'CREATE DATABASE wetter\nUSE wetter',
    'Zwei Befehle: Welcher legt an, welcher wählt aus? Schreibe sie untereinander.',
    { state: true },
  ),
  influx(
    { dbs: ['kuehlung'], use: 'kuehlung' },
    'Schreibe den ersten Messwert im Line Protocol: Measurement temperatur, Tag raum=kuehlraum, Field wert=7.5, Zeitstempel 1773432000000000000.',
    'INSERT temperatur,raum=kuehlraum wert=7.5 1773432000000000000',
    'Im Line Protocol hat ein Punkt drei Teile mit je einem Leerzeichen dazwischen: Measurement mit Tags (durch Kommas, ohne Leerzeichen), dann die Fields, dann der Zeitstempel in Nanosekunden seit 1970. Fehlt der Zeitstempel, nimmt InfluxDB die aktuelle Zeit. In der Konsole steht davor INSERT.',
    'INSERT wetter,stadt=wien temp=3.5 1773432000000000000',
    'Wo steht das Leerzeichen? Nach den Tags und nach den Fields, sonst nirgends.',
    { state: true },
  ),
  influx(
    { dbs: ['markt'] },
    'In der alten Datenbank markt liegen die Werte von gestern Nacht. Wähle sie aus und zeige, welche Measurements es darin gibt.',
    'USE markt\nSHOW MEASUREMENTS',
    'SHOW MEASUREMENTS listet die Measurements der gewählten Datenbank. Ein Measurement ist so etwas wie eine Tabelle für eine Art Messwert. SHOW DATABASES zeigt dagegen die Datenbanken selbst.',
    'USE wetter\nSHOW MEASUREMENTS',
    'Ohne USE weiß die Konsole nicht, welche Datenbank du meinst. Was kommt danach?',
  ),
)

mission(
  first + 4,
  'Tags und Fields',
  2,
  'Die Werte aus Hannes Kühlraum sind da, sieben Stück pro Raum. Bevor wir Kurven malen, musst du verstehen, was in einem Punkt steckt. Tags sind Text und werden indiziert, Fields sind die eigentlichen Messwerte. Danach fragen wir mit InfluxQL ab, das sieht fast aus wie SQL.',
  'Jetzt ist klar: In der Nacht stieg die Temperatur im Kühlraum über acht Grad. Im Lager ist es ohnehin wärmer. Nika malt die Kurve auf einen Zettel. Milo fragt, wer das in Zukunft jede Nacht so sammeln und zeigen soll.',
  form(
    'Ordne jedem Teil des Punkts temperatur,raum=kuehlraum,sensor=s1 wert=8.4,batterie=92 1773446400000000000 seine Rolle zu.',
    [
      field(
        'temperatur',
        ['Measurement', 'Tag', 'Field', 'Timestamp'],
        'Measurement',
        'Ganz vorne steht der Name der Messreihe.',
      ),
      field(
        'raum=kuehlraum',
        ['Measurement', 'Tag', 'Field', 'Timestamp'],
        'Tag',
        'Was nach einem Komma am Measurement hängt, ist ein Tag.',
      ),
      field(
        'sensor=s1',
        ['Measurement', 'Tag', 'Field', 'Timestamp'],
        'Tag',
        'Auch der Sensor hängt mit Komma am Measurement.',
      ),
      field(
        'wert=8.4',
        ['Measurement', 'Tag', 'Field', 'Timestamp'],
        'Field',
        'Nach dem ersten Leerzeichen kommen die Fields.',
      ),
      field(
        'batterie=92',
        ['Measurement', 'Tag', 'Field', 'Timestamp'],
        'Field',
        'batterie steht nach dem Leerzeichen bei wert.',
      ),
      field(
        '1773446400000000000',
        ['Measurement', 'Tag', 'Field', 'Timestamp'],
        'Timestamp',
        'Die lange Zahl am Ende sind Nanosekunden seit 1970.',
      ),
    ],
    'Ein Punkt in InfluxDB besteht aus Measurement, Tags, Fields und Timestamp. Tags sind indizierte Texte, die beschreiben, woher ein Wert kommt (Raum, Sensor). Nach ihnen filtert und gruppiert man schnell. Fields sind die gemessenen Werte, nicht indiziert und oft Zahlen. Der Timestamp sagt, wann gemessen wurde.',
    'wetter,stadt=wien,station=nord temp=3.5,wind=12 1773432000000000000',
    'Wo stehen Kommas, wo Leerzeichen? Alles vor dem ersten Leerzeichen gehört zu Measurement und Tags.',
  ),
  influx(
    markt,
    'Zeige alle Messwerte des Kühlraums, die über 8 Grad liegen. Die Datenbank markt ist schon ausgewählt.',
    "SELECT wert FROM temperatur WHERE raum = 'kuehlraum' AND wert > 8",
    'InfluxQL liest sich wie SQL: SELECT field FROM measurement WHERE bedingung. Die Zeit (time) kommt immer automatisch mit. Tag-Werte vergleichst du als Text in einfachen Anführungszeichen. Doppelte Anführungszeichen stehen für Namen.',
    "SELECT temp FROM wetter WHERE stadt = 'wien' AND temp < 0",
    'Welche Bedingung betrifft den Tag raum, welche das Field wert? Verbinde sie mit AND.',
  ),
  influx(
    markt,
    'Zeige für jeden Raum die höchste Temperatur.',
    'SELECT max(wert) FROM temperatur GROUP BY raum',
    'Funktionen wie mean(), max(), min() und count() fassen Fields zusammen. GROUP BY geht in InfluxDB nur nach Tags (oder nach Zeitabschnitten), denn nur Tags sind indiziert. max() liefert dazu die Zeit, zu der der höchste Wert gemessen wurde.',
    'SELECT min(temp) FROM wetter GROUP BY stadt',
    'Welche Funktion liefert den höchsten Wert? Und nach welchem Tag gruppierst du?',
  ),
)

mission(
  first + 5,
  'Drei Werkzeuge',
  1,
  'Damit wir nicht jede Nacht von Hand abfragen, will Nika einen TIG-Stack aufbauen. Telegraf, InfluxDB, Grafana. Für mich klingt das nach drei Bands. Erklär mir bitte, wer da was macht, bevor ich die Rechnung freigebe.',
  'Milo zeichnet drei Kästen mit Pfeilen auf seine Rechnung und gibt sie frei. Nika bestellt einen Monitor für den Technikraum. Ari fragt, ob du dir die MongoDB-Befehle von heute auf einen Zettel schreiben kannst.',
  form(
    'Ordne jedem Teil der Kette seine Aufgabe zu.',
    [
      field(
        'Sensor im Kühlraum',
        [
          'misst die Temperatur',
          'sammelt Messwerte ein',
          'speichert die Zeitreihen',
          'zeigt Kurven und Alarme',
        ],
        'misst die Temperatur',
        'Der Sensor ist das Thermometer selbst.',
      ),
      field(
        'Telegraf',
        [
          'misst die Temperatur',
          'sammelt Messwerte ein',
          'speichert die Zeitreihen',
          'zeigt Kurven und Alarme',
        ],
        'sammelt Messwerte ein',
        'Telegraf ist ein Agent mit Eingängen und Ausgängen. Er holt Werte ab und schickt sie weiter.',
      ),
      field(
        'InfluxDB',
        [
          'misst die Temperatur',
          'sammelt Messwerte ein',
          'speichert die Zeitreihen',
          'zeigt Kurven und Alarme',
        ],
        'speichert die Zeitreihen',
        'InfluxDB ist die Datenbank in der Mitte.',
      ),
      field(
        'Grafana',
        [
          'misst die Temperatur',
          'sammelt Messwerte ein',
          'speichert die Zeitreihen',
          'zeigt Kurven und Alarme',
        ],
        'zeigt Kurven und Alarme',
        'Grafana fragt InfluxDB ab und malt Dashboards.',
      ),
    ],
    'TIG steht für Telegraf, InfluxDB und Grafana. Telegraf sammelt Messwerte über Eingänge (inputs) und schreibt sie über Ausgänge (outputs) weiter. InfluxDB speichert sie als Zeitreihen. Grafana fragt InfluxDB ab und zeigt Kurven, Dashboards und Alarme. Jedes Werkzeug lässt sich austauschen, ohne die anderen neu zu bauen.',
    'Wetterstation → Telegraf → InfluxDB → Grafana zeigt die Temperatur von Wien als Kurve.',
    'Welches Werkzeug steht am Anfang der Kette, welches am Ende? Was liegt dazwischen?',
  ),
  choice(
    'Der Monitor zeigt seit einer Stunde keine neuen Werte. In InfluxDB kommen auch keine neuen Punkte an. Wo suchst du zuerst?',
    'Bei Telegraf: Er sammelt die Werte nicht mehr ein oder schickt sie nicht weiter.',
    [
      'Bei Grafana: Das Dashboard ist falsch eingestellt.',
      'In InfluxDB: Die Datenbank muss jede Stunde neu angelegt werden.',
      'Am Monitor: Er braucht einen Neustart.',
    ],
    'Fehlen schon in InfluxDB die Punkte, liegt das Problem vor der Datenbank: beim Sensor oder bei Telegraf. Grafana kann nur zeigen, was in InfluxDB steht.',
    'Die Wetterkurve bleibt flach, und SELECT zeigt keine neuen Werte: Telegraf läuft nicht.',
    'Wo in der Kette Sensor → Telegraf → InfluxDB → Grafana reißt der Faden, wenn InfluxDB nichts Neues bekommt?',
  ),
  choice(
    'Am nächsten Tag stehen alle Werte in InfluxDB, aber das Panel bleibt leer. Was prüfst du?',
    'Grafana: die Datenquelle und die Abfrage im Panel.',
    [
      'Telegraf: Er muss die Werte noch einmal senden.',
      'Den Sensor: Er misst wohl falsch.',
      'InfluxDB: Die Werte müssen erst in eine Tabelle kopiert werden.',
    ],
    'Grafana speichert selbst keine Messwerte. Es fragt über eine Datenquelle InfluxDB ab, etwa mit SELECT mean(wert) FROM temperatur. Stimmen Datenbankname oder Abfrage nicht, bleibt das Panel leer, obwohl die Daten da sind.',
    "Ein Grafana-Panel fragt SELECT max(temp) FROM wetter WHERE stadt = 'wien' ab.",
    'Die Daten sind gespeichert. Wer liest sie für die Anzeige?',
  ),
)

const sheet =
  'Spickzettel MongoDB\ndb.sammlung.insertMany([{ … }, { … }])\ndb.sammlung.find({ feld: { $gte: 4 } })\ndb.sammlung.updateOne({ feld: wert }, { $set: { neu: wert } })\ndb.sammlung.countDocuments({ … })\ndb.sammlung.deleteMany({ feld: { $exists: false } })\ndb.sammlung.find().sort({ feld: -1 }).limit(3)'

mission(
  first + 6,
  'Der Spickzettel',
  3,
  'Im Kurs sollen wir Beispiele vom MongoDB-Spickzettel im Mongo Playground nachbauen. Ich habe mir die wichtigsten Zeilen abgeschrieben. Hier an der Kasse geht das auch, mit Junas Feedback. Probierst du sie mit mir durch?',
  'Auf Aris Spickzettel ist jede Zeile abgehakt. Er klebt ihn an den Laptop, neben die JSON-Regeln. Am Abend ruft Hanne an: Der Sensor ist angekommen, und sie will wissen, ob ihr Kühlraum die nächste Nacht übersteht.',
  mongo(
    'Am Empfang liegen zwei neue Karten: Nora Lind, Mondlicht, 4 Sterne, kanal Karte, und Paul Ost, Nachtzug, 3 Sterne, kanal Karte. Füge beide mit einem einzigen Befehl ein.',
    "db.feedback.insertMany([{gast: 'Nora Lind', film: 'Mondlicht', sterne: 4, kanal: 'Karte'}, {gast: 'Paul Ost', film: 'Nachtzug', sterne: 3, kanal: 'Karte'}])",
    'insertMany legt mehrere Dokumente auf einmal an. Es bekommt eine Liste in eckigen Klammern, darin die Dokumente in geschweiften Klammern, durch Kommas getrennt.',
    "db.gaeste.insertMany([{name: 'Ida'}, {name: 'Ole'}])",
    'Schreibe zuerst die zwei Dokumente. Dann setze eckige Klammern darum und insertMany davor.',
    { state: 'feedback', heading: 'Aris Spickzettel', text: sheet },
  ),
  mongo(
    "Mira Maier bekommt eine Antwort. Setze bei ihrem Feedback das Feld antwort auf 'Danke, Mira!'.",
    "db.feedback.updateOne({gast: 'Mira Maier'}, {$set: {antwort: 'Danke, Mira!'}})",
    'updateOne(filter, {$set: {…}}) ändert das erste passende Dokument. Andere Felder bleiben, wie sie sind. Gibt es das Feld noch nicht, legt $set es an.',
    "db.gaeste.updateOne({name: 'Ole'}, {$set: {plaetze: 4}})",
    'Welches Dokument? Filtere nach dem Gast. Welches Feld bekommt den neuen Wert?',
    { state: 'feedback', heading: 'Aris Spickzettel', text: sheet },
  ),
  mongo(
    'Zähle, wie viele Feedbacks mindestens 4 Sterne haben.',
    'db.feedback.countDocuments({sterne: {$gte: 4}})',
    'countDocuments(filter) liefert nur eine Zahl. Der Filter funktioniert wie bei find. Mindestens 4 heißt $gte: 4, also größer oder gleich.',
    'db.gaeste.countDocuments({plaetze: {$gte: 2}})',
    'Ist die 4 selbst dabei? Dann brauchst du $gte, nicht $gt.',
    { heading: 'Aris Spickzettel', text: sheet },
  ),
  mongo(
    'Feedbacks ohne Text helfen Juna nicht. Lösche alle Dokumente, die kein Feld text haben.',
    'db.feedback.deleteMany({text: {$exists: false}})',
    '$exists: false findet Dokumente, in denen ein Feld fehlt. In einer Dokumentendatenbank kommt das oft vor, weil nicht jedes Dokument dieselben Felder hat. deleteMany löscht alle Treffer, deleteOne nur den ersten.',
    'db.gaeste.deleteMany({telefon: {$exists: false}})',
    'Wie findest du ein Feld, das gar nicht da ist? Und sollen alle Treffer weg oder nur einer?',
    { state: 'feedback', heading: 'Aris Spickzettel', text: sheet },
  ),
)

mission(
  first + 7,
  'Übung: Die Nacht im Kühlraum',
  3,
  'Hanne hat mir ein Blatt mit Aufgaben gegeben, so wie im Kurs mit der InfluxDB-Befehlsliste. Für dich ist das eine Übung ohne Lösung: Du tippst jeden Befehl selbst. Erst eine eigene Datenbank für ihren Stand, dann die Auswertung der letzten Nacht.',
  'Hanne hat jetzt ihre eigene Datenbank, und du weißt, wie warm es nach Mitternacht im Schnitt war. Ari klappt den Laptop zu. Im Technikraum hängt Nika schon den neuen Monitor an die Wand.',
  influx(
    { dbs: ['markt'] },
    'Lege die Datenbank obststand an und wähle sie aus. Schreibe dann zwei Punkte für das Measurement temperatur mit dem Tag raum=kuehlraum: wert=7.2 zum Zeitstempel 1773432000000000000 und wert=7.9 zum Zeitstempel 1773439200000000000.',
    'CREATE DATABASE obststand\nUSE obststand\nINSERT temperatur,raum=kuehlraum wert=7.2 1773432000000000000\nINSERT temperatur,raum=kuehlraum wert=7.9 1773439200000000000',
    'Eine Übung aus der Befehlsliste beginnt immer gleich: Datenbank anlegen, auswählen, Punkte schreiben. raum gehört als Tag direkt ans Measurement, wert ist das Field.',
    'CREATE DATABASE wetter\nUSE wetter\nINSERT wetter,stadt=wien temp=3.5 1773432000000000000',
    'Vier Zeilen: CREATE, USE und zweimal INSERT. Hängt raum mit Komma am Measurement?',
    { state: true },
  ),
  influx(
    markt,
    "Wie warm war es im Kühlraum im Schnitt ab Mitternacht? Zeige den Mittelwert von wert für raum kuehlraum ab '2026-03-14T00:00:00Z'.",
    "SELECT mean(wert) FROM temperatur WHERE raum = 'kuehlraum' AND time >= '2026-03-14T00:00:00Z'",
    "Die Zeit filterst du wie eine Spalte: time >= '2026-03-14T00:00:00Z' oder time > now() - 3h. Bei mean() zeigt InfluxDB als Zeit den Beginn des Zeitraums.",
    "SELECT mean(temp) FROM wetter WHERE stadt = 'wien' AND time >= '2026-03-14T00:00:00Z'",
    'Welche Funktion liefert den Durchschnitt? Und welche zwei Bedingungen brauchst du in WHERE?',
  ),
  influx(
    markt,
    'Hanne will die letzten drei Messwerte des Kühlraums sehen, den neuesten zuerst. Zeige nur wert.',
    "SELECT wert FROM temperatur WHERE raum = 'kuehlraum' ORDER BY time DESC LIMIT 3",
    'Ergebnisse kommen nach der Zeit sortiert, der älteste zuerst. ORDER BY time DESC dreht das um. LIMIT n behält die ersten n Zeilen. Sortieren kannst du in InfluxQL nur nach time.',
    'SELECT temp FROM wetter ORDER BY time DESC LIMIT 1',
    'Was kommt zuerst: sortieren oder begrenzen? Und in welche Richtung sortierst du?',
  ),
  choice(
    'Damit der Sensor ohne dich weiterschreibt, richtet Nika Telegraf ein. Welcher Teil der Telegraf-Einstellung sorgt dafür, dass die Werte in InfluxDB landen?',
    'Der Ausgang [[outputs.influxdb]] mit der Adresse und dem Namen der Datenbank.',
    [
      'Der Eingang [[inputs.influxdb]], er holt die Werte aus der Datenbank.',
      'Ein Dashboard in Grafana, es schreibt die Werte in die Datenbank.',
      'CREATE DATABASE, das jede Minute neu ausgeführt wird.',
    ],
    'In der Einstellungsdatei von Telegraf stehen Eingänge (inputs) und Ausgänge (outputs). Ein Eingang sagt, woher die Werte kommen, etwa von einem Sensor. Der Ausgang [[outputs.influxdb]] mit urls und database sagt, wohin sie geschrieben werden.',
    '[[inputs.cpu]] misst die Rechnerlast, [[outputs.influxdb]] schreibt sie in die Datenbank telegraf.',
    'Werte gehen von Telegraf in die Datenbank. Ist das ein Eingang oder ein Ausgang von Telegraf?',
  ),
)
