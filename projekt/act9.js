// Act III, chapter 13 "Vom Bild zur Tabelle": from Tarek's ER model to tables
// (TP3-49 to TP3-55). Case 106 + i belongs to TP3-49 + i. The rules follow the
// numbering in LERNPLAN-TP3.md (1, 3, 4, 5, 6). Cardinalities use the course
// format: the letter next to an entity set counts its elements per element of
// the other side, so a foreign key goes to the side with m, cm or c.
import { mission, sql } from './story.js'
import { field, formAnswer } from './erm.js'
import { guests, rest } from './act8.js'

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
const tablesOnly =
  "SELECT name FROM sqlite_master WHERE type='table' AND name <> 'dual' ORDER BY name"
// CREATE TABLE tasks: the engine compares columns, types, keys and references.
const ddl = (names, prompt, answer, lesson, example, hint, extra = {}) => ({
  ...sql('', prompt, answer, lesson, example, hint),
  check: tablesOnly,
  schema: names.split(' '),
  ...extra,
})
// Text form tasks: Film (_titel_, dauer, #saal).
const text = (prompt, answer, lesson, example, hint, extra = {}) => ({
  ...sql('', prompt, answer, lesson, example, hint),
  rdm: true,
  ...extra,
})

// Tarek's finished model from chapter 12, with the screening added.
const model = {
  w: 680,
  h: 330,
  nodes: [
    ['film', 'E', 'Film', 110, 75],
    ['titel', 'K', 'Titel', 50, 28],
    ['dauer', 'A', 'Dauer', 170, 28],
    ['lauf', 'R', 'läuft in', 290, 75],
    ['ab', 'A', 'ab', 290, 22],
    ['saal', 'E', 'Saal', 460, 75],
    ['sname', 'K', 'Name', 415, 28],
    ['plaetze', 'A', 'Plätze', 505, 28],
    ['betreut', 'R', 'betreut', 600, 75],
    ['wart', 'E', 'Saalwart', 600, 180],
    ['wname', 'A', 'Name', 560, 235],
    ['wtel', 'A', 'Telefon', 638, 260],
    ['zeigt', 'R', 'zeigt', 110, 175],
    ['vor', 'E', 'Vorstellung', 110, 270],
    ['beginn', 'A', 'Beginn', 45, 315],
    ['bucht', 'R', 'bucht', 290, 270],
    ['preis', 'A', 'Preis', 290, 315],
    ['gast', 'E', 'Gast', 460, 270],
    ['gname', 'A', 'Name', 525, 315],
  ],
  edges: [
    ['film', 'titel'],
    ['film', 'dauer'],
    ['saal', 'sname'],
    ['saal', 'plaetze'],
    ['wart', 'wname'],
    ['wart', 'wtel'],
    ['vor', 'beginn'],
    ['gast', 'gname'],
    ['lauf', 'ab'],
    ['bucht', 'preis'],
    ['lauf', 'film', 'm'],
    ['lauf', 'saal', '1'],
    ['betreut', 'saal', '1'],
    ['betreut', 'wart', 'c'],
    ['zeigt', 'film', '1'],
    ['zeigt', 'vor', 'cm'],
    ['bucht', 'vor', 'cm'],
    ['bucht', 'gast', 'm'],
  ],
}
const saal = 'CREATE TABLE saal (name VARCHAR2(20) PRIMARY KEY, plaetze NUMBER)'
const gast =
  'CREATE TABLE gast (id NUMBER PRIMARY KEY, name VARCHAR2(40) NOT NULL)'
const textLesson =
  'In der Textform steht jede Tabelle als Name (Attribut, Attribut, …). Im Kurs wird der Primärschlüssel unterstrichen. Im Spiel schreibst du ihn zwischen Unterstriche: _titel_. Ein Fremdschlüssel bekommt ein # und den Namen der Tabelle, auf die er zeigt, etwa #saal, #fk_saal oder #laeuft_in_saal.'

mission(
  106,
  'Ein Kasten, eine Tabelle',
  3,
  'Tareks Modell hängt an der Wand, aber an einer Wand kann ich keine Karten verkaufen. Ab heute bauen wir echte Tabellen daraus. Tarek sagt, dafür gibt es feste Regeln. Fangen wir bei den Kästen an?',
  'Film, Saal und Saalwart haben eigene Tabellen mit Schlüssel. Nur die Linien fehlen noch: Wer welche Vorstellung gebucht hat, steht nirgends. Juna wartet am Empfang mit der ersten Buchung.',
  choice(
    'Regel 1: Jede Entitätsmenge wird eine Tabelle. Wie viele Tabellen entstehen allein aus den Kästen in Tareks Modell?',
    'Fünf: film, saal, saalwart, vorstellung und gast.',
    [
      'Drei: Nur film, saal und gast haben einen eindeutigen Namen.',
      'Neun: jeder Kasten und jede Raute.',
      'Eine: alles in eine große Buchungstabelle.',
    ],
    'Regel 1: Jede Entitätsmenge wird eine eigene Tabelle. Ihre Attribute werden Spalten, ihr Schlüsselattribut wird Primärschlüssel. Hat eine Entitätsmenge kein Attribut, das jedes Element sicher unterscheidet, bekommt sie eine neue ID als Primärschlüssel.',
    'Abteilung (Nummer, Name) und Mitarbeiter (Personalnummer, Name) sind zwei Kästen, also zwei Tabellen: abteilung und mitarbeiter.',
    'Zähle nur die Rechtecke in Tareks Modell. Was aus den Rauten wird, regeln die nächsten Regeln.',
    { diagram: model },
  ),
  ddl(
    'saal film',
    'Lege saal und film an. saal: name VARCHAR2(20) als Primärschlüssel, plaetze NUMBER. film: titel VARCHAR2(40) als Primärschlüssel, dauer NUMBER.',
    saal + '; CREATE TABLE film (titel VARCHAR2(40) PRIMARY KEY, dauer NUMBER)',
    'Aus dem Kasten wird CREATE TABLE, aus jedem Oval eine Spalte mit Datentyp. Das unterstrichene Attribut bekommt PRIMARY KEY. Damit lehnt die Datenbank doppelte und leere Schlüssel ab.',
    'CREATE TABLE abteilung (nr NUMBER PRIMARY KEY, name VARCHAR2(30))',
    'Welche Attribute sind in Tareks Modell unterstrichen? Schreibe zwei CREATE TABLE, getrennt mit Semikolon.',
    { diagram: model },
  ),
  ddl(
    'saalwart',
    'Saalwarte haben nur Name und Telefon, und zwei können gleich heißen. Lege saalwart mit einer neuen ID an: id NUMBER als Primärschlüssel, name VARCHAR2(40) als Pflichtfeld und telefon VARCHAR2(20).',
    'CREATE TABLE saalwart (id NUMBER PRIMARY KEY, name VARCHAR2(40) NOT NULL, telefon VARCHAR2(20))',
    'Ein Name ist selten eindeutig. Fehlt ein sicherer Schlüssel, bekommt die Tabelle eine neue, künstliche ID. Sie bedeutet nichts außer: Diese Zeile ist genau diese eine.',
    'CREATE TABLE helfer (id NUMBER PRIMARY KEY, name VARCHAR2(40) NOT NULL)',
    'Welche Spalte unterscheidet zwei gleichnamige Saalwarte? Setze PRIMARY KEY auf id und NOT NULL auf name.',
    {
      probes: [
        "INSERT INTO saalwart VALUES (1, 'Kim', NULL); INSERT INTO saalwart VALUES (2, 'Kim', NULL)",
      ],
    },
  ),
)

mission(
  107,
  'Mira bucht dreimal',
  0,
  'Die erste Buchung ist da: Mira will drei Vorstellungen sehen. Aber wo steht, dass Mira am Freitag zum Nachtzug kommt? Beim Gast nicht, bei der Vorstellung auch nicht.',
  'Jede Karte ist jetzt eine Zeile in ticket, mit dem Preis von damals. Mira steht dreimal darin, aber nie zweimal für dieselbe Vorstellung. Milo fragt, wohin der Saal eines Films gehört.',
  choice(
    'bucht hat cm neben Vorstellung und m neben Gast. Was macht Regel 3 daraus?',
    'Eine eigene Tabelle ticket mit fk_gast und fk_vorstellung, die zusammen den Primärschlüssel bilden.',
    [
      'Eine Spalte fk_vorstellung in der Tabelle gast.',
      'Eine Spalte fk_gast in der Tabelle vorstellung.',
      'Nichts, Rauten werden nie zu Tabellen.',
    ],
    'Regel 3: Eine komplex-komplexe Beziehung, also m oder cm auf beiden Seiten, wird eine eigene Tabelle. Sie enthält die Primärschlüssel beider Entitätsmengen als Fremdschlüssel. Zusammen bilden sie ihren Primärschlüssel. Attribute der Beziehung kommen als weitere Spalten dazu.',
    'Student (m) — besucht — (cm) Kurs wird besuch(fk_student, fk_kurs) mit beiden Spalten als Primärschlüssel.',
    'Ein Gast hat viele Vorstellungen, eine Vorstellung viele Gäste. Passt da eine einzige Spalte in eine der beiden Tabellen?',
    { diagram: model },
  ),
  ddl(
    'ticket',
    'gast und vorstellung stehen schon. Lege ticket an: fk_gast NUMBER verweist auf gast(id), fk_vorstellung NUMBER auf vorstellung(nr), dazu preis NUMBER für den Preis zum Buchungszeitpunkt. Der Primärschlüssel besteht aus fk_gast und fk_vorstellung.',
    'CREATE TABLE ticket (fk_gast NUMBER REFERENCES gast(id), fk_vorstellung NUMBER REFERENCES vorstellung(nr), preis NUMBER, PRIMARY KEY (fk_gast, fk_vorstellung))',
    'Ein zusammengesetzter Primärschlüssel steht als PRIMARY KEY (a, b) am Ende der Spaltenliste. Jede Schlüsselspalte verweist mit REFERENCES auf ihre Tabelle. Der Preis ist ein Attribut von bucht und kommt deshalb in ticket: So bleibt er, auch wenn der Film später teurer wird.',
    'CREATE TABLE besuch (fk_student NUMBER REFERENCES student(id), fk_kurs NUMBER REFERENCES kurs(nr), note NUMBER, PRIMARY KEY (fk_student, fk_kurs))',
    'Welche zwei Spalten machen eine Karte eindeutig? Setze PRIMARY KEY (fk_gast, fk_vorstellung) ans Ende.',
    {
      before:
        gast +
        '; CREATE TABLE vorstellung (nr NUMBER PRIMARY KEY, beginn DATE)',
      probes: [
        "INSERT INTO gast VALUES (1, 'Mira'); INSERT INTO vorstellung VALUES (5, NULL); INSERT INTO ticket VALUES (1, 5, 9); INSERT INTO ticket VALUES (1, 5, 8)",
      ],
    },
  ),
  sql(
    'gast ticket',
    'Juna will wissen, wer schon mehr als eine Karte hat. Zeige name und die Zahl der Karten jedes Gastes mit mehr als einer Karte. Achtung: Zwei Gäste heißen gleich, sind aber verschiedene Personen.',
    'SELECT g.name, COUNT(*) FROM gast g JOIN ticket t ON t.fk_gast = g.id GROUP BY g.id, g.name HAVING COUNT(*) > 1',
    'Die Zwischentabelle verbindet die beiden Seiten. Über sie zählst du, wie viele Karten ein Gast hat. Gruppiere nach dem Schlüssel und nicht nach dem Namen: Zwei Gäste können gleich heißen. Genau deshalb hat gast eine eigene ID.',
    'SELECT k.titel, COUNT(*) FROM kurs k JOIN besuch b ON b.fk_kurs = k.nr GROUP BY k.nr, k.titel',
    'Welche Tabelle kennt jede einzelne Karte? Verbinde gast mit ticket, gruppiere nach g.id und g.name und filtere mit HAVING.',
  ),
)

mission(
  108,
  'Ein Saal, viele Filme',
  1,
  'Ich plane mit Tarek das Programm. Im Modell läuft jeder Film in genau einem Saal, aber in der Tabelle film steht gar kein Saal. Brauchen wir dafür auch eine Zwischentabelle?',
  'film zeigt jetzt auf saal, und ohne Saal kommt kein Film mehr ins Programm. Auch Nikas Helfer zeigen auf ihre Leitung. Nika fragt, wo der Saalwart seinen Saal einträgt.',
  form(
    'Bestimme für jede Beziehung, wohin ihr Fremdschlüssel kommt.',
    [
      field(
        'läuft in · neben Film m, neben Saal 1',
        ['in film', 'in saal', 'eigene Tabelle'],
        'in film',
        'Jeder Film hat genau einen Saal. Die Spalte gehört auf die Seite mit m.',
      ),
      field(
        'zeigt · neben Film 1, neben Vorstellung cm',
        ['in film', 'in vorstellung', 'eigene Tabelle'],
        'in vorstellung',
        'Jede Vorstellung zeigt genau einen Film. Die Spalte gehört auf die Seite mit cm.',
      ),
      field(
        'bucht · neben Gast m, neben Vorstellung cm',
        ['in gast', 'in vorstellung', 'eigene Tabelle'],
        'eigene Tabelle',
        'Auf beiden Seiten steht m oder cm. Das ist Regel 3.',
      ),
      field(
        'arbeitet in · neben Raststätte 1, neben Mitarbeiter m',
        ['in raststaette', 'in mitarbeiter', 'eigene Tabelle'],
        'in mitarbeiter',
      ),
    ],
    'Regel 4: Bei einer einfach-komplexen Beziehung steht auf einer Seite 1 oder c, auf der anderen m oder cm. Sie braucht keine eigene Tabelle. Der Fremdschlüssel kommt in die Tabelle auf der Seite mit m oder cm, zusammen mit den Attributen der Beziehung. Jedes Element dieser Seite gehört nämlich zu höchstens einem Element der anderen.',
    'Abteilung (1) — arbeitet in — (m) Mitarbeiter: mitarbeiter bekommt fk_abteilung.',
    'Wo steht m oder cm? Dort trägt jede Zeile genau einen Verweis.',
    { diagram: model },
  ),
  ddl(
    'film',
    'saal steht schon. Lege film neu an: titel VARCHAR2(40) als Primärschlüssel, dauer NUMBER, fk_saal VARCHAR2(20) als Pflichtfeld mit Verweis auf saal(name), dazu ab DATE. ab ist ein Attribut von läuft in: seit wann der Film in diesem Saal läuft.',
    'CREATE TABLE film (titel VARCHAR2(40) PRIMARY KEY, dauer NUMBER, fk_saal VARCHAR2(20) NOT NULL REFERENCES saal(name), ab DATE)',
    'Neben Saal steht 1: Jeder Film hat genau einen Saal. Deshalb ist fk_saal ein Pflichtfeld mit NOT NULL. Stünde dort c, dürfte die Spalte leer bleiben. Das Attribut der Beziehung wandert mit dem Fremdschlüssel in dieselbe Tabelle.',
    'CREATE TABLE mitarbeiter (nr NUMBER PRIMARY KEY, fk_abteilung NUMBER NOT NULL REFERENCES abteilung(nr), seit DATE)',
    'Was bedeutet die 1 neben Saal für fk_saal? Ergänze NOT NULL und REFERENCES saal(name).',
    {
      before: saal,
      probes: ["INSERT INTO film VALUES ('Nachtzug', 95, NULL, NULL)"],
    },
  ),
  ddl(
    'helfer',
    'Nikas Helfer leiten Helfer: Jeder hat höchstens eine Leitung, die oberste hat keine. Lege helfer an: id NUMBER als Primärschlüssel, name VARCHAR2(40) und fk_leitung NUMBER mit Verweis auf helfer(id).',
    'CREATE TABLE helfer (id NUMBER PRIMARY KEY, name VARCHAR2(40), fk_leitung NUMBER REFERENCES helfer(id))',
    'Eine rekursive einfach-komplexe Beziehung folgt derselben Regel. Beide Seiten sind dieselbe Tabelle, also zeigt der Fremdschlüssel auf die eigene Tabelle. Neben Leitung steht c, deshalb darf fk_leitung leer bleiben: Die oberste Leitung hat niemanden über sich.',
    'CREATE TABLE mitarbeiter (nr NUMBER PRIMARY KEY, fk_chef NUMBER REFERENCES mitarbeiter(nr))',
    'Auf welche Tabelle zeigt die Leitung eines Helfers? Lass NOT NULL weg, weil die oberste Leitung keine hat.',
    {
      probes: [
        "INSERT INTO helfer VALUES (1, 'Nika', NULL); INSERT INTO helfer VALUES (2, 'Sami', 1)",
        "INSERT INTO helfer VALUES (2, 'Sami', 9)",
      ],
    },
  ),
)

mission(
  109,
  'Ein Saal, ein Wart',
  2,
  'Fürs Festival bekommt jeder Saal einen Saalwart, der nachts abschließt. Nur im Keller gibt es keinen. Wo trage ich ein, wer welchen Saal betreut? In saal hätte der Keller ein leeres Feld.',
  'Jeder Saalwart zeigt auf genau einen Saal, und kein Saal hat zwei. Der Keller bleibt ohne Wart und ohne leeres Feld. Juna kommt mit dem Gästestapel: Presse, Crew und Publikum.',
  choice(
    'betreut hat 1 neben Saal und c neben Saalwart. Wohin kommt nach Regel 5 der Fremdschlüssel?',
    'In saalwart, als Pflichtfeld fk_saal, das nur einmal vorkommen darf.',
    [
      'In saal als fk_saalwart, das beim Keller leer bleibt.',
      'In eine eigene Tabelle betreut.',
      'In beide Tabellen, damit man von beiden Seiten suchen kann.',
    ],
    'Regel 5: Bei einer einfach-einfachen Beziehung steht auf beiden Seiten 1 oder c. Der Fremdschlüssel kommt in die Tabelle auf der Seite mit c. Dort hat jede Zeile genau einen Partner, die Spalte bleibt also nie leer. UNIQUE verhindert, dass ein Partner zweimal vorkommt.',
    'Mitglied (1) — leitet — (c) Register: register bekommt fk_leitung mit NOT NULL und UNIQUE.',
    'Welche Seite hat das c? In ihrer Tabelle hat jede Zeile genau einen Partner.',
    { diagram: model },
  ),
  ddl(
    'saalwart',
    'saal steht schon. Lege saalwart an: id NUMBER als Primärschlüssel, name VARCHAR2(40) als Pflichtfeld und fk_saal VARCHAR2(20) als Pflichtfeld mit Verweis auf saal(name). Kein Saal darf zwei Saalwarte haben.',
    'CREATE TABLE saalwart (id NUMBER PRIMARY KEY, name VARCHAR2(40) NOT NULL, fk_saal VARCHAR2(20) NOT NULL UNIQUE REFERENCES saal(name))',
    'NOT NULL heißt: Jeder Saalwart hat einen Saal, das ist die 1 neben Saal. UNIQUE heißt: Kein Saal kommt zweimal vor, das ist das c neben Saalwart. Zusammen bilden sie die einfach-einfache Beziehung in einer einzigen Spalte ab.',
    'CREATE TABLE register (name VARCHAR2(20) PRIMARY KEY, fk_leitung NUMBER NOT NULL UNIQUE REFERENCES mitglied(nr))',
    'Was verhindert einen zweiten Saalwart für denselben Saal? Ergänze UNIQUE neben NOT NULL und REFERENCES.',
    {
      before: saal,
      probes: [
        "INSERT INTO saal VALUES ('Aula', 120); INSERT INTO saalwart VALUES (1, 'Kim', 'Aula'); INSERT INTO saalwart VALUES (2, 'Lu', 'Aula')",
      ],
    },
  ),
  sql(
    'saal saalwart',
    'Nika braucht für den Schließplan alle Säle ohne Saalwart. Zeige ihren name.',
    'SELECT s.name FROM saal s LEFT JOIN saalwart w ON w.fk_saal = s.name WHERE w.id IS NULL',
    'Weil der Fremdschlüssel beim Saalwart steht, fehlt für den Keller einfach eine Zeile in saalwart. Ein LEFT JOIN vom Saal aus zeigt solche Lücken als NULL.',
    'SELECT m.name FROM mitglied m LEFT JOIN register r ON r.fk_leitung = m.nr WHERE r.name IS NULL',
    'Welche Tabelle kennt alle Säle? Stelle sie links, verbinde saalwart mit LEFT JOIN und behalte nur Säle ohne Treffer.',
  ),
)

mission(
  110,
  'Drei Sorten Gäste',
  0,
  'Am Empfang stehen Presse, Crew und Publikum. In Tareks Modell hängen sie unter dem Gast. Aber Tabellen haben kein Dreieck. Wie viele Tabellen werden das?',
  'Presse, Crew und Publikum haben eigene Tabellen und teilen sich die Nummer des Gastes. Der Presseausweis steht nur bei der Presse. Ari will das ganze Schema auf einer Seite haben, so wie in der Prüfung.',
  choice(
    'Gast ist Presse, Crew oder Publikum. Wie viele Tabellen macht Regel 6 daraus?',
    'Vier: gast, presse, crew und publikum.',
    [
      'Eine: gast mit allen Attributen aller Gruppen.',
      'Drei: presse, crew und publikum, jede mit eigenem Namen.',
      'Zwei: gast und eine Tabelle für alle Gruppen.',
    ],
    'Regel 6: Bei einer Generalisierung bekommt jede Entitätsmenge eine eigene Tabelle, die Obermenge und jede Spezialisierung. Der Primärschlüssel der Obertabelle ist auch Primärschlüssel der Untertabellen. Dort ist er zugleich Fremdschlüssel auf die Obertabelle. Gemeinsame Attribute stehen nur oben.',
    'Fahrzeug (_kennzeichen_, marke), PKW (_#fahrzeug_, sitzplaetze), LKW (_#fahrzeug_, nutzlast)',
    'Zähle alle Kästen der Generalisierung, oben und unten.',
    { diagram: guests },
  ),
  ddl(
    'presse crew',
    'gast steht schon. Lege presse und crew an. presse: fk_gast NUMBER ist Primärschlüssel und verweist auf gast(id), dazu ausweis VARCHAR2(20). crew: fk_gast NUMBER ebenso, dazu abteilung VARCHAR2(20).',
    'CREATE TABLE presse (fk_gast NUMBER PRIMARY KEY REFERENCES gast(id), ausweis VARCHAR2(20)); CREATE TABLE crew (fk_gast NUMBER PRIMARY KEY REFERENCES gast(id), abteilung VARCHAR2(20))',
    'In der Untertabelle ist eine Spalte Primärschlüssel und Fremdschlüssel zugleich. PRIMARY KEY verhindert, dass ein Gast zweimal bei der Presse steht. REFERENCES verhindert Presse ohne Gast. Der Name steht nur in gast.',
    'CREATE TABLE pkw (fk_fahrzeug VARCHAR2(10) PRIMARY KEY REFERENCES fahrzeug(kennzeichen), sitzplaetze NUMBER)',
    'Welche Spalte übernimmt die Untertabelle von gast? Setze PRIMARY KEY und REFERENCES gast(id) auf dieselbe Spalte.',
    {
      before: gast,
      probes: ["INSERT INTO presse VALUES (9, 'P-77')"],
    },
  ),
  sql(
    'gast presse',
    'Juna legt die Presseausweise bereit. Zeige name und ausweis aller Pressegäste, alphabetisch nach name.',
    'SELECT g.name, p.ausweis FROM gast g JOIN presse p ON p.fk_gast = g.id ORDER BY g.name',
    'Die Angaben eines Pressegastes stehen in zwei Tabellen: der Name in gast, der Ausweis in presse. Ein JOIN über den gemeinsamen Schlüssel setzt sie wieder zusammen.',
    'SELECT f.kennzeichen, f.marke, p.sitzplaetze FROM fahrzeug f JOIN pkw p ON p.fk_fahrzeug = f.kennzeichen',
    'Wo steht der Name, wo der Ausweis? Verbinde gast und presse über g.id = p.fk_gast und sortiere nach name.',
    { order: true },
  ),
)

mission(
  111,
  'Auf einer Seite',
  3,
  'In der Prüfung schreibt niemand CREATE TABLE. Herr Kern sagt, dort steht das Schema in Textform, eine Zeile pro Tabelle. Schreibst du mir Tareks Modell so auf, dass ich es an die Kasse hängen kann?',
  'Das Schema passt auf eine Seite und hängt an Aris Kasse. Jeder Schlüssel ist unterstrichen, jeder Verweis hat ein #. Milo legt dir eine alte Prüfungsangabe hin: die Raststätte, diesmal als Tabellen.',
  text(
    'Schreibe Saal und Film in Textform: eine Zeile pro Tabelle, den Primärschlüssel zwischen Unterstrichen, Fremdschlüssel mit #.',
    'Saal (_name_, plaetze)\nFilm (_titel_, dauer, #saal, ab)',
    textLesson,
    'Abteilung (_nr_, name)\nMitarbeiter (_svn_, vorname, #arbeitet_in_abteilung)',
    'Welches Attribut ist in jeder Tabelle der Schlüssel? Setze es zwischen Unterstriche und markiere den Verweis auf den Saal mit #.',
    {
      text: 'Saal: name ist der Schlüssel, dazu plaetze. Film: titel ist der Schlüssel, dazu dauer, der Verweis auf den Saal und ab.',
    },
  ),
  text(
    'Schreibe den Buchungsteil in Textform: Gast, Vorstellung und die Zwischentabelle Ticket.',
    'Gast (_id_, name)\nVorstellung (_nr_, beginn, #film)\nTicket (_#gast_, _#vorstellung_, preis)',
    'Eine Zwischentabelle hat einen zusammengesetzten Schlüssel aus zwei Fremdschlüsseln. In der Textform ist jeder Teil unterstrichen und hat ein #: _#gast_. Attribute der Beziehung wie preis stehen dahinter.',
    'Besuch (_#student_, _#kurs_, note)',
    'Welche zwei Verweise machen ein Ticket eindeutig? Unterstreiche beide und markiere sie mit #.',
    {
      known: ['Film', 'Saal'],
      text: 'Gast: neue ID als Schlüssel, dazu name. Vorstellung: nr ist der Schlüssel, dazu beginn, und sie zeigt genau einen Film. Ticket verbindet Gast und Vorstellung und speichert den Preis zum Buchungszeitpunkt.',
    },
  ),
  text(
    'Schreibe die Gästegruppen in Textform: Gast und darunter Presse, Crew und Publikum.',
    'Gast (_id_, name)\nPresse (_#gast_, ausweis)\nCrew (_#gast_, abteilung)\nPublikum (_#gast_, ticketnr)',
    'Bei einer Generalisierung übernimmt jede Untertabelle den Schlüssel der Obertabelle. In der Textform ist er unterstrichen und hat ein #, weil er zugleich auf die Obertabelle zeigt.',
    'Fahrzeug (_kennzeichen_, marke)\nPKW (_#fahrzeug_, sitzplaetze)',
    'Welchen Schlüssel haben Presse, Crew und Publikum? Den von Gast, unterstrichen und mit #.',
    {
      text: 'Gast: id ist der Schlüssel, dazu name. Presse hat einen ausweis, Crew eine abteilung, Publikum eine ticketnr.',
      diagram: guests,
    },
  ),
)

mission(
  112,
  'Die Raststätte als Tabellen',
  1,
  'Erinnerst du dich an die Raststätte? Tarek hat die Fortsetzung gefunden: dasselbe Modell, diesmal als Tabellen in Textform. Ohne Lösung, wie in der Prüfung. Ich stoppe wieder die Zeit.',
  'Fünf Tabellen, alle Schlüssel unterstrichen, und die Preise von damals stehen in der Position. Tarek vergleicht mit seiner Lösung und nickt. Das Buchungsterminal in Studio 12 läuft jetzt mit allen Tabellen dieses Kapitels.',
  text(
    'Überführe Tareks Raststätten-Modell in Textform, ohne Lösung. Nenne die Tabellen Raststaette, Mitarbeiter, Rechnung, Produkt und Position.',
    'Raststaette (_nr_, ort)\nMitarbeiter (_personalnr_, name, austritt, #raststaette)\nRechnung (_nr_, datum, #mitarbeiter)\nProdukt (_nr_, bezeichnung, preis, steuersatz)\nPosition (_#rechnung_, _#produkt_, menge, einzelpreis, steuersatz)',
    'Gehe das Modell Regel für Regel durch. Jeder Kasten wird eine Tabelle (Regel 1). Jede komplex-komplexe Raute wird eine Zwischentabelle (Regel 3). Bei einfach-komplex kommt der Fremdschlüssel auf die Seite mit m oder cm (Regel 4). Attribute einer Raute gehen mit.',
    'Kino (_nr_, ort)\nKarte (_nr_, preis, #kino)',
    'Beginne mit den vier Kästen. Welche Raute hat auf beiden Seiten m oder cm? Sie wird Position, mit Menge, Einzelpreis und Steuersatz.',
    {
      text: 'Übernimm die Namen der Attribute aus dem Modell. Groß- und Kleinschreibung und Umlaute spielen keine Rolle. Benenne jeden Fremdschlüssel nach der Tabelle, auf die er zeigt.',
      diagram: rest,
    },
  ),
  choice(
    'Warum steht steuersatz in Produkt und in Position?',
    'In Produkt steht der aktuelle Satz, in Position der Satz zum Rechnungszeitpunkt.',
    [
      'Das ist doppelt und verletzt die 3NF. Einer muss weg.',
      'Weil Position keinen eigenen Schlüssel hat.',
      'Weil jeder Fremdschlüssel einen Steuersatz braucht.',
    ],
    'Zwei gleich benannte Spalten können Verschiedenes bedeuten. Der Satz in Position hängt von Rechnung und Produkt zusammen ab. Er bleibt gleich, wenn sich der aktuelle Satz beim Produkt ändert.',
    'film.preis ist der Preis von heute, ticket.preis der Preis beim Kauf.',
    'Was passiert mit alten Rechnungen, wenn der Satz beim Produkt steigt?',
  ),
)
