// Act III, chapter 12 "Das Whiteboard": entity-relationship models after Chen
// in the course notation (TP3-39 to TP3-48). Case 96 + i belongs to TP3-39 + i.
// Cardinalities follow the course format 1, c, m, cm. The letter next to an
// entity set says how many of its elements belong to one element on the other side.
import { mission, sql } from './story.js'
import { field, formAnswer, KIND, SHAPE, CARD, RULE } from './erm.js'

const choice = (prompt, answer, wrong, lesson, example, hint) => ({
  ...sql('', prompt, answer, lesson, example, hint),
  choices: [answer, ...wrong],
})
const form = (prompt, fields, lesson, example, hint, extra = {}) => ({
  ...sql('', prompt, formAnswer(fields), lesson, example, hint),
  form: fields,
  ...extra,
})
const card = (label, answer, why) => field(label, CARD, answer, why)
const pair = (a, b, side) => a + ' – ' + b + ': neben ' + side

const cardLesson =
  'Im Kursformat steht an jeder Seite einer Beziehung einer von vier Buchstaben: 1 heißt genau eins, c heißt keins oder eins, m heißt eins oder mehrere, cm heißt beliebig viele, auch keins. Der Buchstabe neben einer Entitätsmenge sagt, wie viele ihrer Elemente zu genau einem Element der anderen Seite gehören.'
const cardExample =
  'Abteilung (1) — arbeitet in — (m) Mitarbeiter: Neben Abteilung steht 1, weil jeder Mitarbeiter genau eine Abteilung hat. Neben Mitarbeiter steht m, weil jede Abteilung mindestens einen Mitarbeiter hat.'

// Tarek's sketches.
const shapes = {
  w: 540,
  h: 230,
  nodes: [
    ['film', 'E', 'Film', 130, 110, 1],
    ['lauf', 'R', 'läuft in', 280, 110, 2],
    ['saal', 'E', 'Saal', 430, 110],
    ['titel', 'K', 'Titel', 60, 35, 3],
    ['dauer', 'A', 'Dauer', 190, 35, 4],
    ['name', 'K', 'Name', 380, 195, 5],
    ['platz', 'A', 'Plätze', 485, 195],
  ],
  edges: [
    ['film', 'lauf'],
    ['lauf', 'saal'],
    ['film', 'titel'],
    ['film', 'dauer'],
    ['saal', 'name'],
    ['saal', 'platz'],
  ],
}
const cards = {
  w: 540,
  h: 230,
  nodes: [
    ['film', 'E', 'Film', 70, 40],
    ['lauf', 'R', 'läuft in', 240, 40],
    ['saal', 'E', 'Saal', 430, 40],
    ['betreut', 'R', 'betreut', 430, 125],
    ['wart', 'E', 'Saalwart', 430, 205],
    ['gast', 'E', 'Gast', 70, 205],
    ['bucht', 'R', 'bucht', 210, 205],
    ['vor', 'E', 'Vorstellung', 210, 125],
  ],
  edges: [
    ['lauf', 'film', '?'],
    ['lauf', 'saal', '?'],
    ['betreut', 'saal', '?'],
    ['betreut', 'wart', '?'],
    ['bucht', 'gast', '?'],
    ['bucht', 'vor', '?'],
  ],
}
const flawed = {
  w: 520,
  h: 235,
  nodes: [
    ['titel', 'K', 'Titel', 60, 40],
    ['film', 'E', 'Film', 190, 40],
    ['saal', 'E', 'Saal', 390, 40],
    ['dauer', 'A', 'Dauer', 60, 125],
    ['zahlt', 'R', 'zahlt', 230, 125],
    ['karten', 'A', 'Karten', 380, 135],
    ['gast', 'E', 'Gast', 70, 205],
    ['bucht', 'R', 'bucht', 230, 205],
    ['vor', 'E', 'Vorstellung', 420, 205],
  ],
  edges: [
    ['film', 'titel'],
    ['film', 'saal', '', 1],
    ['gast', 'bucht', '', 2],
    ['bucht', 'vor', '', 3],
    ['bucht', 'zahlt', '', 4],
    ['titel', 'dauer', '', 5],
    ['bucht', 'karten', '', 6],
  ],
}
const lead = {
  w: 460,
  h: 230,
  nodes: [
    ['helfer', 'E', 'Helfer', 130, 115],
    ['leitet', 'R', 'leitet', 340, 115],
  ],
  // Two lines from the same diamond to the same box, one per role.
  edges: [
    [
      'leitet',
      'helfer',
      '? Leitung',
      0,
      [
        [340, 40],
        [130, 40],
      ],
    ],
    [
      'leitet',
      'helfer',
      '? Team',
      0,
      [
        [340, 190],
        [130, 190],
      ],
    ],
  ],
}
export const guests = {
  w: 520,
  h: 225,
  nodes: [
    ['gast', 'E', 'Gast', 260, 35],
    ['isa', 'G', 'ist ein', 260, 105],
    ['presse', 'E', 'Presse', 90, 195],
    ['crew', 'E', 'Crew', 260, 195],
    ['publikum', 'E', 'Publikum', 430, 195],
  ],
  edges: [
    ['gast', 'isa'],
    ['isa', 'presse'],
    ['isa', 'crew'],
    ['isa', 'publikum'],
  ],
}
// Suggested solutions, shown only after the paper task is handed in.
export const rest = {
  w: 640,
  h: 340,
  nodes: [
    ['rast', 'E', 'Raststätte', 100, 80],
    ['rnr', 'K', 'Nr', 40, 25],
    ['ort', 'A', 'Ort', 165, 25],
    ['arbeitet', 'R', 'arbeitet in', 100, 170],
    ['ma', 'E', 'Mitarbeiter', 100, 260],
    ['pnr', 'K', 'Personalnr', 60, 318],
    ['mname', 'A', 'Name', 165, 318],
    ['austritt', 'A', 'Austritt', 245, 318],
    ['stellt', 'R', 'stellt aus', 265, 260],
    ['rech', 'E', 'Rechnung', 430, 260],
    ['renr', 'K', 'Nr', 395, 318],
    ['datum', 'A', 'Datum', 480, 318],
    ['enth', 'R', 'enthält', 430, 160],
    ['menge', 'A', 'Menge', 570, 210],
    ['epreis', 'A', 'Einzelpreis', 565, 160],
    ['esteuer', 'A', 'Steuersatz', 300, 160],
    ['prod', 'E', 'Produkt', 430, 60],
    ['pronr', 'K', 'Nr', 330, 22],
    ['bez', 'A', 'Bezeichnung', 450, 15],
    ['ppreis', 'A', 'Preis', 560, 40],
    ['psteuer', 'A', 'Steuersatz', 570, 90],
  ],
  edges: [
    ['rast', 'rnr'],
    ['rast', 'ort'],
    ['ma', 'pnr'],
    ['ma', 'mname'],
    ['ma', 'austritt'],
    ['rech', 'renr'],
    ['rech', 'datum'],
    ['prod', 'pronr'],
    ['prod', 'bez'],
    ['prod', 'ppreis'],
    ['prod', 'psteuer'],
    ['enth', 'menge'],
    ['enth', 'epreis'],
    ['enth', 'esteuer'],
    ['arbeitet', 'rast', '1'],
    ['arbeitet', 'ma', 'm'],
    ['stellt', 'ma', '1'],
    ['stellt', 'rech', 'cm'],
    ['enth', 'rech', 'cm'],
    ['enth', 'prod', 'm'],
  ],
}
const pizza = {
  w: 700,
  h: 380,
  nodes: [
    ['kunde', 'E', 'Kunde', 300, 75],
    ['knr', 'K', 'Kundennr', 190, 35],
    ['kname', 'A', 'Name', 300, 22],
    ['adr', 'A', 'Adresse', 410, 35],
    ['tel', 'A', 'Telefon', 420, 95],
    ['gibt', 'R', 'gibt auf', 300, 180],
    ['best', 'E', 'Bestellung', 300, 285],
    ['bnr', 'K', 'Nr', 220, 345],
    ['bdat', 'A', 'Datum', 300, 355],
    ['bzeit', 'A', 'Uhrzeit', 385, 345],
    ['fahrer', 'E', 'Fahrer', 70, 285],
    ['fnr', 'K', 'Nr', 40, 225],
    ['fname', 'A', 'Name', 115, 225],
    ['liefert', 'R', 'liefert aus', 175, 285],
    ['enth', 'R', 'enthält', 460, 285],
    ['anz', 'A', 'Anzahl', 460, 350],
    ['pizza', 'E', 'Pizza', 610, 285],
    ['pnr', 'K', 'Nr', 565, 345],
    ['pname', 'A', 'Name', 612, 357],
    ['ppreis', 'A', 'Preis', 670, 335],
    ['besteht', 'R', 'besteht aus', 610, 180],
    ['zutat', 'E', 'Zutat', 610, 75],
    ['zbez', 'K', 'Bezeichnung', 600, 22],
  ],
  edges: [
    ['kunde', 'knr'],
    ['kunde', 'kname'],
    ['kunde', 'adr'],
    ['kunde', 'tel'],
    ['best', 'bnr'],
    ['best', 'bdat'],
    ['best', 'bzeit'],
    ['enth', 'anz'],
    ['pizza', 'pnr'],
    ['pizza', 'pname'],
    ['pizza', 'ppreis'],
    ['zutat', 'zbez'],
    ['fahrer', 'fnr'],
    ['fahrer', 'fname'],
    ['gibt', 'kunde', '1'],
    ['gibt', 'best', 'm'],
    ['enth', 'best', 'cm'],
    ['enth', 'pizza', 'm'],
    ['besteht', 'pizza', 'cm'],
    ['besteht', 'zutat', 'm'],
    ['liefert', 'fahrer', '1'],
    ['liefert', 'best', 'cm'],
  ],
}
const band = {
  w: 700,
  h: 400,
  nodes: [
    ['mitglied', 'E', 'Mitglied', 300, 70],
    ['mnr', 'K', 'Mitgliedsnr', 165, 35],
    ['mname', 'A', 'Name', 175, 105],
    ['eintritt', 'A', 'Eintritt', 300, 18],
    ['leitet', 'R', 'leitet', 470, 70],
    ['register', 'E', 'Register', 630, 70],
    ['rname', 'K', 'Name', 630, 130],
    ['isa', 'G', 'ist ein', 300, 150],
    ['musiker', 'E', 'Musiker', 190, 235],
    ['unter', 'E', 'Unterstützer', 440, 235],
    ['beitrag', 'A', 'Jahresbeitrag', 590, 235],
    ['spielt', 'R', 'spielt', 70, 235],
    ['instr', 'E', 'Instrument', 70, 325],
    ['ibez', 'K', 'Bezeichnung', 70, 378],
    ['tritt', 'R', 'tritt auf', 190, 325],
    ['konzert', 'E', 'Konzert', 340, 325],
    ['kdat', 'K', 'Datum', 340, 378],
    ['kort', 'A', 'Ort', 440, 325],
  ],
  edges: [
    ['mitglied', 'mnr'],
    ['mitglied', 'mname'],
    ['mitglied', 'eintritt'],
    ['register', 'rname'],
    ['unter', 'beitrag'],
    ['instr', 'ibez'],
    ['konzert', 'kdat'],
    ['konzert', 'kort'],
    ['mitglied', 'isa', 'disjunkt, vollständig'],
    ['isa', 'musiker'],
    ['isa', 'unter'],
    ['leitet', 'mitglied', '1'],
    ['leitet', 'register', 'c'],
    ['spielt', 'musiker', 'cm'],
    ['spielt', 'instr', 'm'],
    ['tritt', 'musiker', 'm'],
    ['tritt', 'konzert', 'cm'],
  ],
}

mission(
  96,
  'Tareks Notizzettel',
  1,
  'Tarek plant mit mir das Buchungssystem für die Festivalwoche. Bevor er zeichnet, hat er alles in Sätzen aufgeschrieben. Er will wissen, was davon Kästen, Rauten und Ovale werden. Liest du mit?',
  'Aus den Sätzen sind Kästen, Rauten und Ovale geworden. Tarek wollte gleich losmalen, aber sein letzter Marker ist leer. Und Nika fragt, ob wir die Formen überhaupt sicher auseinanderhalten.',
  form(
    'Ordne jedem Begriff aus Tareks erster Notiz zu, was er im ERM wird.',
    [
      field('Film', KIND, 'Entitätsmenge'),
      field('Saal', KIND, 'Entitätsmenge'),
      field(
        'läuft in',
        KIND,
        'Beziehungsmenge',
        'Ein Verb, das zwei Entitätsmengen verbindet, wird eine Beziehungsmenge.',
      ),
      field('Titel', KIND, 'Attribut'),
      field('Dauer', KIND, 'Attribut'),
      field('Plätze', KIND, 'Attribut'),
      field(
        'Woche',
        KIND,
        'kein Element',
        'Nicht jedes Nomen kommt ins Modell. Die Woche beschreibt nur, wie lange das Festival dauert.',
      ),
    ],
    'Nomen für Dinge, die du einzeln unterscheiden und mit eigenen Angaben speichern willst, werden Entitätsmengen. Verben, die solche Dinge verbinden, werden Beziehungsmengen. Eigenschaften einer Sache werden Attribute. Manche Wörter beschreiben nur den Rahmen und kommen gar nicht ins Modell.',
    '„Ein Kunde bestellt Pizzen. Jede Pizza hat einen Namen.“ → Kunde, Pizza: Entitätsmengen · bestellt: Beziehungsmenge · Name: Attribut',
    'Wovon gibt es viele einzelne Exemplare mit eigenen Angaben? Das sind Entitätsmengen. Verben dazwischen werden Beziehungsmengen, Eigenschaften werden Attribute.',
    {
      text: 'Jeder Film läuft in genau einem Saal. Ein Film hat einen Titel und eine Dauer. Ein Saal hat einen Namen und eine bestimmte Zahl an Plätzen. Das Festival dauert eine Woche.',
    },
  ),
  form(
    'Tareks zweite Notiz ist länger. Ordne wieder jeden Begriff zu.',
    [
      field('Gast', KIND, 'Entitätsmenge'),
      field('Vorstellung', KIND, 'Entitätsmenge'),
      field('Helfer', KIND, 'Entitätsmenge'),
      field('bucht', KIND, 'Beziehungsmenge'),
      field('zeigt', KIND, 'Beziehungsmenge'),
      field('betreut', KIND, 'Beziehungsmenge'),
      field('Beginn', KIND, 'Attribut'),
      field(
        'Zahl der Karten',
        KIND,
        'Attribut',
        'Die Zahl der Karten ist eine Angabe zu einer Buchung, also ein Attribut.',
      ),
      field('Telefonnummer', KIND, 'Attribut'),
      field(
        'Stimmung',
        KIND,
        'kein Element',
        'Die Stimmung wird nirgends gespeichert. Sie beschreibt nur den Abend.',
      ),
    ],
    'Lies die Angabe Satz für Satz. Unterstreiche zuerst die Nomen und prüfe bei jedem: Gibt es davon viele einzelne Exemplare mit eigenen Angaben? Dann suche die Verben, die zwei solche Nomen verbinden.',
    '„Ein Arzt behandelt Patienten. Bei jeder Behandlung wird die Dauer notiert.“ → Arzt, Patient: Entitätsmengen · behandelt: Beziehungsmenge · Dauer: Attribut',
    'Welche Nomen haben eigene Angaben? Gast, Vorstellung und Helfer werden Kästen, die Verben dazwischen Rauten.',
    {
      text: 'Gäste buchen Vorstellungen. Eine Vorstellung zeigt einen Film und hat einen Beginn. Bei jeder Buchung wird die Zahl der Karten festgehalten. Helfer betreuen die Vorstellungen. Von jedem Helfer kennen wir die Telefonnummer. Die Stimmung im Saal ist meistens gut.',
    },
  ),
  choice(
    'Warum wird „Festival“ in Tareks Modell keine Entitätsmenge?',
    'Es gibt nur dieses eine Festival. Das ganze Modell beschreibt es bereits.',
    [
      'Weil Entitätsmengen immer Personen sein müssen.',
      'Weil das Festival keine Attribute haben darf.',
      'Weil zusammengesetzte Wörter keine Entitätsmengen werden.',
    ],
    'Eine Entitätsmenge fasst viele gleichartige Exemplare zusammen. Gibt es nur ein einziges Exemplar, und ist es der Gegenstand des ganzen Modells, braucht es keinen eigenen Kasten.',
    'In einem Modell für eine einzige Schule wird „Schule“ meist keine Entitätsmenge, „Klasse“ und „Schüler“ schon.',
    'Wie viele Festivals verwaltet das System? Denk daran, was eine Menge ausmacht.',
  ),
)

mission(
  97,
  'Kästen, Rauten, Ovale',
  2,
  'Ich soll Tareks Skizze für die Technik nachzeichnen. Aber ich weiß nicht mehr sicher, welche Form was bedeutet. Hilfst du mir, bevor ich alles falsch abmale?',
  'Meine Nachzeichnung stimmt jetzt Form für Form, die Schlüssel sind unterstrichen. Ari hat angerufen: An Tareks Linien stehen Buchstaben, und keiner weiß, was 1, c und m heißen.',
  form(
    'Bestimme für jede nummerierte Form in Tareks Skizze, was sie darstellt.',
    [
      field(
        'Form 1',
        SHAPE,
        'Entitätsmenge',
        'Ein Rechteck ist eine Entitätsmenge.',
      ),
      field(
        'Form 2',
        SHAPE,
        'Beziehungsmenge',
        'Eine Raute ist eine Beziehungsmenge.',
      ),
      field(
        'Form 3',
        SHAPE,
        'Schlüsselattribut',
        'Ein Oval mit unterstrichenem Text ist ein Schlüsselattribut.',
      ),
      field(
        'Form 4',
        SHAPE,
        'Attribut',
        'Ein Oval ohne Unterstreichung ist ein gewöhnliches Attribut.',
      ),
      field('Form 5', SHAPE, 'Schlüsselattribut'),
    ],
    'In der Kursnotation nach Chen ist ein Rechteck eine Entitätsmenge, eine Raute eine Beziehungsmenge und ein Oval ein Attribut. Schlüsselattribute werden unterstrichen. Linien verbinden Attribute mit ihrer Entitäts- oder Beziehungsmenge und Beziehungsmengen mit den beteiligten Entitätsmengen.',
    'Rechteck „Kunde“ — Raute „bestellt“ — Rechteck „Pizza“. Am Kunden hängt das Oval „Kundennummer“, unterstrichen.',
    'Welche Form hat die Nummer, und ist ihr Text unterstrichen? Rechteck, Raute und Oval haben je eine feste Bedeutung.',
    { diagram: shapes },
  ),
  choice(
    'Wie zeigst du in der Kursnotation, dass der Titel einen Film eindeutig bestimmt?',
    'Ich unterstreiche das Attribut Titel.',
    [
      'Ich zeichne den Titel als doppeltes Rechteck.',
      'Ich schreibe PK in die Raute neben dem Film.',
      'Ich verbinde den Titel mit beiden Entitätsmengen.',
    ],
    'Der Schlüssel einer Entitätsmenge wird im Oval unterstrichen. Erst bei der Überführung in Tabellen wird daraus der Primärschlüssel.',
    'Am Kasten „Kunde“ hängt das Oval „Kundennummer“ mit unterstrichenem Text.',
    'Wie sieht ein Schlüssel in der Skizze aus? Schau dir Form 3 an.',
  ),
  choice(
    'Nika will den Beginn einer Vorstellung einzeichnen. Wie sieht das aus?',
    'Ein Oval „Beginn“, verbunden mit dem Rechteck Vorstellung.',
    [
      'Eine Raute „Beginn“ zwischen Vorstellung und Uhrzeit.',
      'Ein Rechteck „Beginn“ neben der Vorstellung.',
      'Ein Oval „Beginn“, das frei neben der Skizze steht.',
    ],
    'Ein Attribut ist immer mit genau einer Entitäts- oder Beziehungsmenge verbunden. Ohne Linie weiß niemand, wozu es gehört.',
    'Oval „Dauer“ — Linie — Rechteck „Film“.',
    'Ist der Beginn ein eigenes Ding oder eine Eigenschaft? Eigenschaften werden Ovale mit Linie.',
  ),
)

mission(
  98,
  '1, c, m, cm',
  3,
  'Tarek hat an jede Linie Buchstaben geschrieben. Ich muss danach die Kasse planen. Wie viele Säle hat ein Film, wie viele Gäste eine Vorstellung? Lies es mir vor.',
  'Jetzt weiß ich, was an jeder Linie steht, und ich lese sie in die richtige Richtung. Milo hat mir eben geschrieben: In Tareks neuer Skizze stimmt etwas nicht.',
  form(
    'Setze an jede Seite der drei Beziehungen den passenden Buchstaben.',
    [
      card(
        'läuft in: neben Saal',
        '1',
        'Neben Saal steht, wie viele Säle zu einem Film gehören.',
      ),
      card(
        'läuft in: neben Film',
        'm',
        'Neben Film steht, wie viele Filme zu einem Saal gehören. Mindestens einer heißt m.',
      ),
      card(
        'bucht: neben Vorstellung',
        'cm',
        'Beliebig viele, auch keine, heißt cm.',
      ),
      card('bucht: neben Gast', 'm'),
      card(
        'betreut: neben Saalwart',
        'c',
        'Höchstens einer, vielleicht auch keiner, heißt c.',
      ),
      card('betreut: neben Saal', '1'),
    ],
    cardLesson,
    cardExample,
    'Welche Frage beantwortet der Buchstabe neben dem Saal? Er sagt, wie viele Säle zu einem einzigen Film gehören.',
    {
      text: 'Jeder Film läuft in genau einem Saal. In einem Saal laufen mehrere Filme, mindestens einer. Ein Gast bucht beliebig viele Vorstellungen, vielleicht auch keine. Jede Vorstellung hat mindestens einen Gast. Jeder Saal hat höchstens einen Saalwart, und jeder Saalwart betreut genau einen Saal.',
      diagram: cards,
    },
  ),
  choice(
    'Neben Vorstellung steht bei bucht cm. Was sagt dieser Buchstabe aus?',
    'Ein Gast kann beliebig viele Vorstellungen buchen, auch keine.',
    [
      'Eine Vorstellung kann beliebig viele Gäste haben, auch keine.',
      'Jede Vorstellung wird genau einmal gebucht.',
      'Ein Gast muss mindestens eine Vorstellung buchen.',
    ],
    'Lies den Buchstaben immer von der anderen Seite her: Zu einem Gast gehören cm Vorstellungen. Wer den Buchstaben der eigenen Seite zuordnet, liest das Modell verkehrt herum, so wie in der Min-Max-Notation.',
    'Neben Mitarbeiter steht m: Zu einer Abteilung gehören mindestens ein Mitarbeiter.',
    'Von welcher Seite liest du den Buchstaben? Er zählt Vorstellungen pro Gast.',
  ),
  choice(
    'Was unterscheidet c von m?',
    'c heißt keins oder eins, m heißt eins oder mehrere.',
    [
      'c heißt genau eins, m heißt beliebig viele.',
      'c heißt mehrere, m heißt höchstens eins.',
      'c und m bedeuten dasselbe, nur in anderer Schrift.',
    ],
    'Die vier Buchstaben kombinieren zwei Fragen: Darf es keins sein (c), und darf es mehr als eins sein (m)? 1 verneint beides, cm bejaht beides.',
    'Ein Saal hat c Saalwarte: keinen oder einen. Ein Saal zeigt m Filme: einen oder mehrere.',
    'Welcher Buchstabe erlaubt null? Denk an c wie „kann fehlen“.',
  ),
)

mission(
  99,
  'Tareks Skizze',
  1,
  'Tarek hat über Nacht weitergezeichnet. Irgendetwas sieht schief aus, aber ich kann nicht sagen, was. Schaust du drüber, bevor Ari daraus Tabellen baut?',
  'Drei rote Kreise, drei Korrekturen. Tarek hat die falschen Linien weggewischt und Rauten dazwischengezeichnet. Nika hat schon die nächste Frage: Wie zeichnet man Helfer, die andere Helfer leiten?',
  form(
    'Prüfe jede nummerierte Linie in Tareks Skizze. Ist sie in Ordnung, oder verletzt sie eine Regel?',
    [
      field(
        'Linie 1',
        RULE,
        'Regelfehler',
        'Zwei Rechtecke werden nie direkt verbunden. Dazwischen gehört eine Raute.',
      ),
      field('Linie 2', RULE, 'in Ordnung'),
      field('Linie 3', RULE, 'in Ordnung'),
      field(
        'Linie 4',
        RULE,
        'Regelfehler',
        'Zwei Rauten werden nie direkt verbunden.',
      ),
      field(
        'Linie 5',
        RULE,
        'Regelfehler',
        'Ein Attribut hängt an einer Entitäts- oder Beziehungsmenge, nie an einem anderen Attribut.',
      ),
      field(
        'Linie 6',
        RULE,
        'in Ordnung',
        'Eine Beziehungsmenge darf eigene Attribute haben.',
      ),
    ],
    'Drei Regeln halten ein ERM lesbar: Zwischen zwei Rechtecken steht immer eine Raute. Zwei Rauten werden nie direkt verbunden. Attribute hängen nur an einer Entitäts- oder Beziehungsmenge.',
    'Falsch: Kunde — Pizza. Richtig: Kunde — bestellt — Pizza.',
    'Welche zwei Formen verbindet die Linie? Rechteck an Rechteck, Raute an Raute und Oval an Oval sind verboten.',
    { diagram: flawed },
  ),
  choice(
    'Wie korrigierst du Linie 1 zwischen Film und Saal?',
    'Ich setze eine Raute „läuft in“ zwischen Film und Saal.',
    [
      'Ich zeichne die Linie doppelt.',
      'Ich lösche den Saal aus dem Modell.',
      'Ich setze ein Oval „läuft in“ zwischen beide.',
    ],
    'Die Raute benennt, wie die beiden Entitätsmengen zusammenhängen. Erst dann kannst du an beide Seiten Kardinalitäten schreiben.',
    'Kunde — bestellt — Pizza statt Kunde — Pizza.',
    'Was fehlt zwischen zwei Rechtecken? Denk an die Regel aus Linie 1.',
  ),
  choice(
    'Wohin gehört das Attribut Dauer?',
    'An die Entitätsmenge Film.',
    [
      'An das Attribut Titel.',
      'An die Beziehungsmenge bucht.',
      'An die Entitätsmenge Saal.',
    ],
    'Ein Attribut beschreibt die Sache, mit der es verbunden ist. Die Dauer gehört zum Film, nicht zu seinem Titel.',
    'Oval „Preis“ hängt an Rechteck „Pizza“, nicht an Oval „Name“.',
    'Wessen Eigenschaft ist die Dauer? Verbinde sie mit diesem Rechteck.',
  ),
)

mission(
  100,
  'Helfer leiten Helfer',
  2,
  'Ich leite die Technik-Helfer der Festivalwoche. Manche Helfer leiten selbst wieder andere. Und jeder arbeitet in einer Schicht an einer Station. Wie soll Tarek das zeichnen?',
  'Am Whiteboard führt jetzt eine Linie von Helfer über leitet zurück zu Helfer. Für die Schichten steht eine einzige Raute zwischen drei Kästen. Juna wartet am Empfang mit den Gästegruppen.',
  choice(
    'Gast bucht Vorstellung. Wo zeichnest du die Zahl der gebuchten Karten ein?',
    'Als Attribut an der Raute bucht.',
    [
      'Als Attribut am Gast.',
      'Als Attribut an der Vorstellung.',
      'Als Oval zwischen Gast und Vorstellung, ohne Raute.',
    ],
    'Ein Attribut, das erst durch die Beziehung entsteht, gehört an die Raute. Die Zahl der Karten hängt von Gast und Vorstellung zusammen ab.',
    'Arzt behandelt Patient: Die Dauer einer Behandlung hängt als Oval an der Raute behandelt.',
    'Wovon hängt die Zahl der Karten ab? Von einem Kasten allein oder von beiden zusammen?',
  ),
  form(
    'Die Beziehung leitet verbindet Helfer mit Helfer. Setze die Buchstaben an beide Rollen.',
    [
      card(
        'leitet: neben Leitung',
        'c',
        'Ein Helfer hat höchstens eine Leitung, die oberste Leitung hat keine.',
      ),
      card(
        'leitet: neben Team',
        'cm',
        'Eine Leitung führt beliebig viele Helfer, manche führen niemanden.',
      ),
    ],
    'In einer rekursiven Beziehung ist dieselbe Entitätsmenge zweimal beteiligt. Zwei Linien führen von der Raute zum selben Rechteck. Rollennamen wie Leitung und Team zeigen, welche Linie was bedeutet.',
    'Mitarbeiter — ist Vorgesetzter von — Mitarbeiter, mit den Rollen „Chef“ und „Angestellter“.',
    'Wie viele Leitungen hat ein einzelner Helfer? Der Buchstabe neben Leitung zählt Leitungen pro Helfer.',
    {
      text: 'Jeder Helfer hat höchstens eine Leitung. Die oberste Leitung hat keine. Eine Leitung führt beliebig viele Helfer, manche führen niemanden.',
      diagram: lead,
    },
  ),
  choice(
    'Ein Helfer arbeitet in einer Schicht an einer Station. Alle drei Angaben gehören zusammen. Wie zeichnest du das?',
    'Eine Raute „arbeitet“, die mit Helfer, Schicht und Station verbunden ist.',
    [
      'Zwei Rauten: Helfer mit Schicht und Schicht mit Station.',
      'Station als Attribut der Schicht.',
      'Drei Rauten, je eine zwischen zwei Kästen.',
    ],
    'Eine ternäre Beziehung verbindet drei Entitätsmengen über eine einzige Raute. Drei einzelne Zweierbeziehungen verlieren, welche drei Angaben zusammengehören.',
    'Lehrer unterrichtet Fach in Klasse: eine Raute mit drei Linien.',
    'Wie viele Kästen gehören zu einer einzigen Tatsache? Eine Raute kann mehr als zwei Linien haben.',
  ),
)

mission(
  101,
  'Presse, Crew, Publikum',
  0,
  'Am Empfang stehen bald drei Arten von Gästen: Presse, Crew und Publikum. Alle haben einen Namen. Aber die Presse zeigt einen Ausweis, und das Publikum hat ein Ticket. Wie bringt Tarek das in ein Bild?',
  'Unter dem Gast hängt jetzt ein Dreieck mit drei Kästen. Ari hat vom Markt angerufen: Ein Gast hat für den Nachtzug weniger bezahlt, als heute auf der Tafel steht. Ist das ein Fehler?',
  form(
    'Ordne jedes Attribut der Entitätsmenge zu, an die es in Tareks Generalisierung gehört.',
    [
      field(
        'Name',
        ['bei Gast', 'bei Presse', 'bei Crew', 'bei Publikum'],
        'bei Gast',
        'Gemeinsame Attribute stehen einmal bei der Obermenge und werden vererbt.',
      ),
      field(
        'Presseausweis',
        ['bei Gast', 'bei Presse', 'bei Crew', 'bei Publikum'],
        'bei Presse',
      ),
      field(
        'Abteilung',
        ['bei Gast', 'bei Presse', 'bei Crew', 'bei Publikum'],
        'bei Crew',
      ),
      field(
        'Ticketnummer',
        ['bei Gast', 'bei Presse', 'bei Crew', 'bei Publikum'],
        'bei Publikum',
      ),
    ],
    'Bei einer Generalisierung steht oben die allgemeine Entitätsmenge mit allen gemeinsamen Attributen. Die Spezialisierungen darunter erben diese Attribute und bekommen nur ihre eigenen dazu. Das Symbol dazwischen kann im Kurs anders aussehen als hier. Prüfe es in den Kursfolien.',
    'Fahrzeug mit Kennzeichen; darunter PKW mit Sitzplätzen und LKW mit Nutzlast.',
    'Welches Attribut haben alle Gäste? Es gehört nach oben, die übrigen zu ihrer Gruppe.',
    {
      text: 'Von jedem Gast kennen wir den Namen. Die Presse zeigt einen Presseausweis, die Crew gehört zu einer Abteilung, das Publikum hat eine Ticketnummer.',
      diagram: guests,
    },
  ),
  form(
    'Bestimme für beide Generalisierungen, ob sie disjunkt oder überlappend und ob sie vollständig oder unvollständig sind.',
    [
      field('Gast: Überschneidung', ['disjunkt', 'überlappend'], 'disjunkt'),
      field(
        'Gast: Abdeckung',
        ['vollständig', 'unvollständig'],
        'vollständig',
        'Jeder Gast gehört zu einer der drei Gruppen.',
      ),
      field(
        'Helfer: Überschneidung',
        ['disjunkt', 'überlappend'],
        'überlappend',
        'Manche Helfer fahren und machen Technik zugleich.',
      ),
      field(
        'Helfer: Abdeckung',
        ['vollständig', 'unvollständig'],
        'unvollständig',
        'Es gibt Helfer, die weder fahren noch Technik machen.',
      ),
    ],
    'Disjunkt heißt: Kein Element gehört zu zwei Spezialisierungen. Überlappend heißt: Es darf zu mehreren gehören. Vollständig heißt: Jedes Element der Obermenge gehört zu mindestens einer Spezialisierung. Unvollständig heißt: Es gibt auch Elemente ohne Spezialisierung.',
    'Fahrzeug: PKW oder LKW, nie beides, und jedes Fahrzeug ist eins davon → disjunkt und vollständig.',
    'Kann ein Element zu zwei Gruppen gehören? Und gibt es Elemente ohne Gruppe?',
    {
      text: 'Am Empfang ist jeder Gast genau eins: Presse, Crew oder Publikum. Bei den Helfern ist es anders. Manche Helfer sind Fahrer und Techniker zugleich, andere sind keins von beiden.',
    },
  ),
  choice(
    'Warum steht Name nicht bei Presse, Crew und Publikum?',
    'Alle Gäste haben einen Namen. Er steht einmal beim Gast und wird vererbt.',
    [
      'Weil Spezialisierungen keine Attribute haben dürfen.',
      'Weil Name ein Schlüssel ist und Schlüssel nie vererbt werden.',
      'Weil Presse, Crew und Publikum keine Namen haben.',
    ],
    'Was alle Spezialisierungen gemeinsam haben, steht bei der Obermenge. Dreimal dasselbe Attribut wäre doppelte Arbeit und eine Quelle für Widersprüche.',
    'Kennzeichen steht bei Fahrzeug, nicht bei PKW und LKW.',
    'Wer hat einen Namen? Gemeinsames gehört nach oben.',
  ),
)

mission(
  102,
  'Der Preis von damals',
  3,
  'Sami hat für den Nachtzug acht Euro bezahlt, auf der Tafel stehen neun. Wir haben das vor ein paar Tagen als Fehler korrigiert. Aber Sami hat vor der Preiserhöhung gebucht. Wo speichern wir so etwas richtig?',
  'Die Tafel zeigt den Preis von heute, die Buchung den Preis von damals. Beides stimmt. Milo hat eine Übung aus dem Drucker gezogen: eine Raststätte, ganz ohne Lösung.',
  sql(
    'festival saal film',
    'Zeige gast, film, den bezahlten Preis aus festival und den heutigen Preis aus film für alle Buchungen, die billiger waren als der Film heute.',
    'SELECT f.gast, f.film, f.preis, m.preis FROM festival f JOIN film m ON f.film = m.titel WHERE f.preis < m.preis',
    'Ein Preis kann sich ändern, eine bezahlte Buchung nicht. Deshalb speichert die Buchung ihren eigenen Preis zum Buchungszeitpunkt. Der Preis beim Film ist der aktuelle Preis. Beide Spalten heißen preis, bedeuten aber Verschiedenes.',
    'SELECT r.nr, r.betrag, p.preis FROM rechnung r JOIN produkt p ON r.produkt = p.nr WHERE r.betrag <> p.preis',
    'Welche zwei Tabellen kennen einen Preis? Verbinde festival und film über den Filmtitel und vergleiche f.preis < m.preis.',
  ),
  choice(
    'Wo speicherst du im ERM den Preis, den ein Gast bezahlt hat?',
    'Als Attribut der Beziehung bucht, zusätzlich zum aktuellen Preis beim Film.',
    [
      'Nur beim Film, dann ändert er sich überall mit.',
      'Beim Gast, weil der Gast bezahlt.',
      'Gar nicht, der Preis lässt sich jederzeit nachschauen.',
    ],
    'Historische Werte gehören dorthin, wo das Ereignis gespeichert ist: an die Beziehung bucht. So bleibt eine alte Buchung richtig, auch wenn der Film teurer wird.',
    'Rechnung enthält Produkt: Einzelpreis und Steuersatz zum Rechnungszeitpunkt hängen an enthält.',
    'Wann wurde der Preis festgelegt? Speichere ihn bei diesem Ereignis.',
  ),
  choice(
    'Ein Helfer hört nach dem Festival auf. Seine Schichten stehen auf der Abrechnung. Was machst du mit ihm?',
    'Ich behalte ihn und speichere zusätzlich, bis wann er dabei war.',
    [
      'Ich lösche ihn mit allen Schichten.',
      'Ich lösche ihn und lasse die Schichten ohne Helfer stehen.',
      'Ich trage einen neuen Helfer unter seinem Namen ein.',
    ],
    'Wer auf alten Belegen steht, darf nicht verschwinden. Ein Austrittsdatum oder ein Status zeigt, dass jemand nicht mehr dabei ist, ohne die Geschichte zu verlieren.',
    'Mitarbeiter mit Austrittsdatum bleiben auf alten Rechnungen sichtbar.',
    'Was passiert mit alten Abrechnungen, wenn der Helfer fehlt? Denk an referentielle Integrität.',
  ),
)

mission(
  103,
  'Die Raststätte',
  1,
  'Aus dem Drucker kam eine Übung über eine Raststättenkette, ganz ohne Lösung. Tarek sagt, so sieht eine Prüfungsangabe aus. Zeichne sie auf Papier, ich stoppe die Zeit.',
  'Dein Papier liegt neben Tareks Lösungsvorschlag. Die Preise zum Rechnungszeitpunkt sitzen an der richtigen Stelle. Juna bestellt gerade Pizza für die Crew und hat eine Idee für die nächste Übung.',
  form(
    'Zeichne das ERM zur Angabe auf Papier, ohne Lösung. Danach trägst du hier ein, was in deiner Zeichnung steht.',
    [
      card(pair('Raststätte', 'Mitarbeiter', 'Mitarbeiter'), 'm'),
      card(pair('Raststätte', 'Mitarbeiter', 'Raststätte'), '1'),
      card(pair('Mitarbeiter', 'Rechnung', 'Rechnung'), 'cm'),
      card(pair('Mitarbeiter', 'Rechnung', 'Mitarbeiter'), '1'),
      card(pair('Rechnung', 'Produkt', 'Produkt'), 'm'),
      card(
        pair('Rechnung', 'Produkt', 'Rechnung'),
        'cm',
        'Ein Produkt kann auf beliebig vielen Rechnungen stehen, ein neues auf keiner.',
      ),
      field(
        'Menge steht bei',
        ['Rechnung', 'Produkt', 'Beziehung Rechnung–Produkt'],
        'Beziehung Rechnung–Produkt',
        'Die Menge gehört zu einem Produkt auf einer bestimmten Rechnung.',
      ),
      field(
        'Preis zum Rechnungszeitpunkt steht bei',
        ['Rechnung', 'Produkt', 'Beziehung Rechnung–Produkt'],
        'Beziehung Rechnung–Produkt',
        'Der Preis beim Produkt ändert sich. Der Preis auf der Rechnung muss bleiben.',
      ),
      field(
        'Ausgeschiedene Mitarbeiter',
        ['werden gelöscht', 'bleiben mit Austrittsdatum'],
        'bleiben mit Austrittsdatum',
      ),
    ],
    'Arbeite die Angabe Satz für Satz durch: Nomen markieren, Verben als Beziehungen, Zahlwörter als Kardinalitäten. Achte auf Sätze über Zeit. Was sich ändern kann, aber auf alten Belegen gleich bleiben muss, gehört zusätzlich an die Beziehung. ' +
      cardLesson,
    'Kino verkauft Karten: Kino (1) — verkauft — (cm) Karte, Kartenpreis zum Kaufzeitpunkt an verkauft.',
    'Welche Angaben ändern sich mit der Zeit? Preis und Steuersatz gehören zusätzlich an die Beziehung zwischen Rechnung und Produkt.',
    {
      paper: 20,
      text: 'Eine Raststättenkette betreibt mehrere Raststätten. Jede Raststätte hat eine Nummer, einen Ort und mindestens einen Mitarbeiter. Jeder Mitarbeiter arbeitet in genau einer Raststätte und hat eine Personalnummer und einen Namen. Mitarbeiter stellen Rechnungen aus, neue Mitarbeiter haben noch keine ausgestellt. Eine Rechnung hat eine Nummer und ein Datum und gehört zu genau einem Mitarbeiter. Auf einer Rechnung stehen ein oder mehrere Produkte, jedes mit einer Menge. Ein Produkt hat eine Nummer, eine Bezeichnung, einen Preis und einen Steuersatz. Es kann auf vielen Rechnungen stehen, ein neues Produkt auf noch keiner. Preis und Steuersatz können sich ändern; auf der Rechnung muss der Wert zum Rechnungszeitpunkt stehen. Ausgeschiedene Mitarbeiter bleiben auf alten Rechnungen sichtbar.',
      after: rest,
    },
  ),
  choice(
    'Warum reicht der Steuersatz beim Produkt nicht aus?',
    'Ändert sich der Satz, würden sonst alte Rechnungen mit dem neuen Satz berechnet.',
    [
      'Weil ein Produkt keine Attribute haben darf.',
      'Weil der Steuersatz ein Schlüssel ist.',
      'Weil jede Raststätte einen eigenen Steuersatz hat.',
    ],
    'Beim Produkt steht der aktuelle Steuersatz für neue Rechnungen. An der Beziehung Rechnung–Produkt steht der Satz, der damals galt.',
    'Einzelpreis an enthält bleibt gleich, auch wenn das Produkt teurer wird.',
    'Was passiert mit einer alten Rechnung, wenn der Satz steigt? Speichere den alten Wert dort, wo die Rechnung ist.',
  ),
)

mission(
  104,
  'Pizza in 30 Minuten',
  0,
  'Ich bestelle Pizza für die Crew, und der Pizzaservice nebenan baut gerade sein Bestellsystem neu. Tarek sagt, das ist genau die Übung mit dem 30-Minuten-Timer. Schaffst du sie, bevor die Pizza kommt?',
  'Die Pizza ist da, und dein Modell auch. Fünf Kästen, vier Rauten, alle Buchstaben an den Linien. Nika spielt abends im Musikverein und hat dir die letzte Übung des Kapitels mitgebracht.',
  form(
    'Zeichne das ERM zur Angabe auf Papier. Du hast 30 Minuten. Danach trägst du hier ein, was in deiner Zeichnung steht.',
    [
      card(
        pair('Kunde', 'Bestellung', 'Bestellung'),
        'm',
        'Kunden werden erst bei ihrer ersten Bestellung gespeichert.',
      ),
      card(pair('Kunde', 'Bestellung', 'Kunde'), '1'),
      card(pair('Bestellung', 'Pizza', 'Pizza'), 'm'),
      card(
        pair('Bestellung', 'Pizza', 'Bestellung'),
        'cm',
        'Manche Pizzen wurden noch nie bestellt.',
      ),
      card(pair('Pizza', 'Zutat', 'Zutat'), 'm'),
      card(
        pair('Pizza', 'Zutat', 'Pizza'),
        'cm',
        'Manche Zutaten liegen gerade auf keiner Pizza.',
      ),
      card(
        pair('Fahrer', 'Bestellung', 'Bestellung'),
        'cm',
        'Neue Fahrer haben noch nichts ausgeliefert.',
      ),
      card(pair('Fahrer', 'Bestellung', 'Fahrer'), '1'),
      field(
        'Anzahl steht bei',
        ['Bestellung', 'Pizza', 'Beziehung Bestellung–Pizza'],
        'Beziehung Bestellung–Pizza',
        'Die Anzahl gehört zu einer Pizza in einer bestimmten Bestellung.',
      ),
    ],
    'Unter Zeitdruck hilft eine feste Reihenfolge: erst alle Entitätsmengen als Kästen, dann die Rauten, dann die Buchstaben an jeder Linie, zuletzt die Attribute mit unterstrichenen Schlüsseln. ' +
      cardLesson,
    'Bibliothek: Leser (1) — leiht — (cm) Ausleihe … erst Kästen, dann Rauten, dann Buchstaben.',
    'Welche Sätze enthalten Zahlwörter wie genau, mindestens, manche? Daraus werden die Buchstaben an den Linien.',
    {
      paper: 30,
      text: 'Ein Pizzaservice speichert Kunden mit Kundennummer, Name, Adresse und Telefonnummer. Kunden werden erst bei ihrer ersten Bestellung gespeichert. Jede Bestellung hat eine Nummer, ein Datum und eine Uhrzeit und gehört zu genau einem Kunden. Eine Bestellung enthält eine oder mehrere Pizzen, jeweils in einer bestimmten Anzahl. Jede Pizza hat eine Nummer, einen Namen und einen Preis. Manche Pizzen wurden noch nie bestellt. Jede Pizza hat mindestens eine Zutat; eine Zutat kann auf vielen Pizzen liegen, manche liegen gerade auf keiner. Jede Bestellung wird von genau einem Fahrer ausgeliefert. Fahrer haben eine Nummer und einen Namen; neue Fahrer haben noch nichts ausgeliefert.',
      after: pizza,
    },
  ),
  choice(
    'Wie viele Entitätsmengen hat dein Modell?',
    'Fünf: Kunde, Bestellung, Pizza, Zutat und Fahrer.',
    [
      'Vier: Kunde, Pizza, Zutat und Fahrer.',
      'Sechs: Kunde, Bestellung, Pizza, Zutat, Fahrer und Anzahl.',
      'Drei: Kunde, Pizza und Fahrer.',
    ],
    'Jedes Ding mit eigenen Angaben wird ein Kasten. Die Bestellung hat Nummer, Datum und Uhrzeit, also ist sie eine Entitätsmenge. Die Anzahl beschreibt nur eine Pizza in einer Bestellung.',
    'Bibliothek: Leser, Buch und Ausleihe mit Datum werden Kästen.',
    'Hat die Bestellung eigene Angaben? Dann ist sie mehr als eine Raute.',
  ),
)

mission(
  105,
  'Der Musikverein',
  2,
  'Unser Musikverein verwaltet alles noch auf Karteikarten. Tarek meint, das ist die perfekte Übung für Generalisierungen. Zeichnest du das Modell, bevor die Probe anfängt?',
  'Dein Modell hängt neben Tareks Whiteboard. Tarek fotografiert beides und schickt es Ari. Morgen werden aus den Kästen echte Tabellen.',
  form(
    'Zeichne das ERM zur Angabe auf Papier, mit Generalisierung. Danach trägst du hier ein, was in deiner Zeichnung steht.',
    [
      field(
        'Mitglied: Überschneidung',
        ['disjunkt', 'überlappend'],
        'disjunkt',
      ),
      field(
        'Mitglied: Abdeckung',
        ['vollständig', 'unvollständig'],
        'vollständig',
      ),
      field(
        'Jahresbeitrag steht bei',
        ['Mitglied', 'Musiker', 'Unterstützer'],
        'Unterstützer',
        'Nur unterstützende Mitglieder zahlen den Jahresbeitrag.',
      ),
      field(
        'Eintrittsdatum steht bei',
        ['Mitglied', 'Musiker', 'Unterstützer'],
        'Mitglied',
        'Alle Mitglieder haben ein Eintrittsdatum.',
      ),
      card(pair('Musiker', 'Instrument', 'Instrument'), 'm'),
      card(
        pair('Musiker', 'Instrument', 'Musiker'),
        'cm',
        'Manche Instrumente spielt gerade niemand.',
      ),
      card(pair('Musiker', 'Konzert', 'Musiker'), 'm'),
      card(pair('Musiker', 'Konzert', 'Konzert'), 'cm'),
      card(
        pair('Mitglied', 'Register', 'Mitglied'),
        '1',
        'Jedes Register hat genau eine Leitung.',
      ),
      card(
        pair('Mitglied', 'Register', 'Register'),
        'c',
        'Ein Mitglied leitet höchstens ein Register.',
      ),
    ],
    'Eine Generalisierung lohnt sich, wenn Gruppen gemeinsame Attribute teilen und eigene haben. Beziehungen hängen an der Gruppe, für die sie gelten: Konzerte spielen nur Musiker, nicht alle Mitglieder. ' +
      cardLesson,
    'Fahrzeug (Kennzeichen) ist ein PKW (Sitzplätze) oder LKW (Nutzlast); nur LKW — hat — Anhänger.',
    'Für wen gilt die Beziehung? Konzerte und Instrumente hängen an Musiker, das Register an Mitglied.',
    {
      paper: 25,
      text: 'Ein Musikverein verwaltet seine Mitglieder mit Mitgliedsnummer, Name und Eintrittsdatum. Jedes Mitglied ist entweder aktiver Musiker oder unterstützendes Mitglied, nie beides. Unterstützende Mitglieder zahlen einen Jahresbeitrag. Aktive Musiker spielen ein oder mehrere Instrumente; ein Instrument kann von vielen Musikern gespielt werden, manche Instrumente spielt gerade niemand. Der Verein gibt Konzerte mit Datum und Ort. Bei jedem Konzert spielt mindestens ein Musiker, ein Musiker spielt bei beliebig vielen Konzerten. Der Verein hat Register wie Blech oder Holz. Jedes Register hat genau eine Leitung aus den Mitgliedern, und ein Mitglied leitet höchstens ein Register.',
      after: band,
    },
  ),
  choice(
    'Mit welcher Entitätsmenge verbindest du die Raute „tritt auf“ zum Konzert?',
    'Mit Musiker, weil nur aktive Musiker bei Konzerten spielen.',
    [
      'Mit Mitglied, weil alle Mitglieder zum Verein gehören.',
      'Mit Unterstützer, weil sie die Konzerte bezahlen.',
      'Mit Instrument, weil bei Konzerten Instrumente spielen.',
    ],
    'Eine Beziehung hängt an der speziellsten Entitätsmenge, für die sie gilt. Würde sie an Mitglied hängen, könnten auch Unterstützer auf der Bühne stehen.',
    'Nur LKW — hat — Anhänger, nicht Fahrzeug — hat — Anhänger.',
    'Wer steht beim Konzert auf der Bühne? Verbinde die Raute mit genau dieser Gruppe.',
  ),
)
