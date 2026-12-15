// Chapter XVI. Each exercise runs on two small, independent archive extracts.
import { mission, sql } from './story.js'

const catalog = [
  `<katalog>
  <film nr="7"><titel>Salz &amp; Meer</titel><dauer>146</dauer></film>
  <film nr="8"><titel>Heimweg</titel><dauer>120</dauer></film>
  <film nr="9"><titel>Flut</titel><dauer>131</dauer></film>
  <film nr="10"><titel>Steg</titel><dauer>38</dauer></film>
</katalog>`,
  `<katalog>
  <film nr="8"><titel>Heimweg XL</titel><dauer>148</dauer></film>
  <film nr="9"><titel>Flut</titel><dauer>119</dauer></film>
  <film nr="7"><titel>Salz &amp; Meer</titel><dauer>146</dauer></film>
</katalog>`,
]
const schedule = [
  `<plan>
  <saal name="Deck">
    <termin nr="4"><min>131</min></termin>
  </saal>
  <saal name="Aula">
    <termin nr="5"><min>146</min></termin>
    <termin nr="6"><min>120</min></termin>
  </saal>
  <saal name="Dach"/>
</plan>`,
  `<plan>
  <saal name="Dach"><termin nr="5"><min>38</min></termin></saal>
  <saal name="Deck">
    <termin nr="6"><min>120</min></termin>
    <termin nr="7"><min>120</min></termin>
    <termin nr="8"><min>146</min></termin>
  </saal>
  <saal name="Aula"><termin nr="9"><min>131</min></termin></saal>
  <saal name="Hof"/>
</plan>`,
]
const company = [
  `<company>
  <department id="A">
    <name>Archiv</name>
    <employee ssn="5"><name>Ida</name><salary>4300</salary></employee>
    <employee ssn="6"><name>Leo</name><salary>4000</salary></employee>
  </department>
  <department id="B">
    <name>Ton</name>
    <employee ssn="7"><name>Kim</name><salary>3100</salary></employee>
  </department>
  <department id="C"><name>Licht</name></department>
</company>`,
  `<company>
  <department id="C"><name>Licht</name></department>
  <department id="A">
    <name>Archiv</name>
    <employee ssn="7"><name>Kim</name><salary>4200</salary></employee>
  </department>
  <department id="B">
    <name>Ton</name>
    <employee ssn="8"><name>Lu</name><salary>3800</salary></employee>
    <employee ssn="5"><name>Ida</name><salary>3900</salary></employee>
    <employee ssn="9"><name>Lio</name><salary>4900</salary></employee>
  </department>
</company>`,
]
const receipts = [
  `<toprast>
  <filiale ort="West">
    <bon nr="41"><betrag>5.80</betrag></bon>
    <bon nr="42"><betrag>2.00</betrag></bon>
  </filiale>
  <filiale ort="Ost">
    <bon nr="43"><betrag>12.50</betrag></bon>
  </filiale>
  <filiale ort="Nord"/>
</toprast>`,
  `<toprast>
  <filiale ort="Nord"><bon nr="41"><betrag>4.50</betrag></bon></filiale>
  <filiale ort="Ost"><bon nr="45"><betrag>8.00</betrag></bon></filiale>
  <filiale ort="West">
    <bon nr="46"><betrag>6.00</betrag></bon>
    <bon nr="47"><betrag>6.00</betrag></bon>
    <bon nr="48"><betrag>1.20</betrag></bon>
  </filiale>
</toprast>`,
]

function path(documents, prompt, answer, lesson, example, hint) {
  const label =
    documents === company
      ? 'company.xml'
      : documents === receipts
        ? 'Toprast · Belegsummen'
        : documents === catalog
          ? 'Idas Katalog'
          : 'Idas Saalplan'
  return sql('', prompt, answer, lesson, example, hint, {
    documents,
    label,
    path: answer.startsWith('for ') ? 'XQuery' : 'XPath',
  })
}

mission(
  127,
  'Die Schrift auf der Rolle',
  0,
  'Ida hat Papas Filme gefunden. Sam kann die Titel in seiner App anzeigen. Aber im ersten Versuch steht dort der ganze Katalog. Hilfst du uns, nur die Titel herauszuholen?',
  'Salz & Meer steht wieder auf dem Spielplan. Den Film hat Papa damals zweimal geschnitten. Milo braucht die Laufzeit der langen Fassung.',
  path(
    catalog,
    'Öffne das vollständige Wurzelelement katalog mit allen Filmen.',
    '/katalog',
    'Ein Pfad beginnt am Dokument. Der erste Schrägstrich führt zu seinen Kindern. Das äußerste Element enthält den ganzen Bestand.',
    '/archiv',
    'Welcher Tag umschließt alle Filme? Schreibe seinen Namen direkt hinter den Schrägstrich.',
  ),
  path(
    catalog,
    'Gib alle titel-Elemente der Filme mitsamt ihren Tags aus.',
    '//film/titel',
    'Ein einfacher Schrägstrich geht eine Ebene tiefer. Zwei suchen auf allen Ebenen. Ein Element behält seine Tags.',
    '//album/lied',
    'Wem gehört der Titel? Suche film und gehe zu seinem Kind titel.',
  ),
  path(
    catalog,
    'Für Sams Anzeige brauche ich die Filmtitel als Textknoten, ohne Tags.',
    '//film/titel/text()',
    'text() wählt die direkten Textknoten im Element. Ein maskiertes Zeichen erscheint als lesbarer Text.',
    '//album/lied/text()',
    'Auf welcher Ebene steht die Schrift? Gehe vom Titel noch einen Schritt zum Text.',
  ),
)

mission(
  128,
  'Die lange Fassung',
  1,
  'Über 120 Minuten muss ich eine Pause einplanen. Auf der Dose steht nur eine Nummer. Ich will wissen, welche Rollen ich markieren muss.',
  'Zwei Dosen tragen jetzt einen gelben Streifen. Bei Salz & Meer passt die Nummer. Tarek sucht schon den Saal für die Pause.',
  path(
    catalog,
    'Welche Filme dauern mehr als 120 Minuten? Gib nur ihre Titel als Textknoten aus.',
    '//film[dauer > 120]/titel/text()',
    'Das Prädikat in eckigen Klammern prüft jeden Kandidaten einzeln. Für die Laufzeit vergleichst du den Wert des Kindelements mit einer Zahl.',
    '//lied[sekunden > 90]/name/text()',
    'Welcher Knoten hat Dauer und Titel als Kinder? Filtere dort. Genau 120 Minuten reichen nicht.',
  ),
  path(
    catalog,
    'Prüfe die Dose mit nr 7. Gib das vollständige film-Element aus.',
    "//film[@nr='7']",
    'Das Zeichen @ kennzeichnet ein Attribut im Starttag. Ein Wert in Hochkommas ist Text.',
    "//album[@code='B']",
    'Wo steht die Nummer? Filtere film über das Attribut nr.',
  ),
  path(
    catalog,
    'Ida greift zur zweiten Dose in der Datei. Gib deren nr als Attribut zurück.',
    '/katalog/film[2]/@nr',
    'Positionen beginnen mit 1. Die Zahl in Klammern bezieht sich auf die Treffer dieses Schritts pro Elternknoten.',
    '/archiv/rolle[3]/@code',
    'Welche Reihenfolge gilt? Wähle erst den zweiten Film und lies dann sein Attribut.',
  ),
)

mission(
  129,
  'Licht in der Pause',
  2,
  'Tarek kennt nur die Nummer des Termins. Ich muss die Pausenbeleuchtung im richtigen Saal programmieren. Wie viele Schaltungen und wie viel Filmzeit haben wir insgesamt?',
  'Termin 5 liegt in der Aula. Das Pausenlicht geht beim Probelauf an. Jetzt möchte Tarek die Schaltungen für jeden Saal getrennt sehen.',
  path(
    schedule,
    'Zu welchem Saal gehört Termin 5? Gib das Attribut name seines Saals aus.',
    "//termin[@nr='5']/../@name",
    'Zwei Punkte führen zum direkten Elternknoten. Von dort erreichst du dessen Attribute und andere Kinder.',
    "//lied[@id='2']/../@jahr",
    'Wo hängt der Saalname? Finde den Termin und gehe eine Ebene hoch.',
  ),
  path(
    schedule,
    'Zähle alle Termine im Plan. Gib eine einzige Zahl zurück.',
    'count(//termin)',
    'count() zählt die ausgewählten Knoten. Zwei verschiedene Termine zählen auch bei gleicher Dauer doppelt.',
    'count(//album/lied)',
    'Was löst eine Schaltung aus? Zähle termin über alle Säle hinweg.',
  ),
  path(
    schedule,
    'Wie viele Minuten laufen die Filme zusammen, ohne Pausen? Gib die Summe aus.',
    'sum(//termin/min)',
    'sum() addiert die Zahlenwerte der gewählten Knoten. Eine leere Auswahl ergibt null als Zahl.',
    'sum(//lied/sekunden)',
    'Welche Kinder tragen die Minutenwerte? Addiere alle min unter den Terminen.',
  ),
)

mission(
  130,
  'Ein Blatt je Saal',
  1,
  'Beim letzten Wechsel stand eine Helferin vor einem leeren Saal. Tarek möchte diesmal nur bespielte Säle auf dem Zettel. Wo brauchen wir die meisten Wechsel?',
  'Die Aula steht oben. Am Dach wartet niemand mehr umsonst. Juna möchte dieselbe Ordnung für ihre Pressemappen.',
  path(
    schedule,
    'Schreibe eine XQuery. Gib für jeden bespielten Saal das Attribut name aus, alphabetisch aufsteigend.',
    'for $s in //saal\nwhere count($s/termin) > 0\norder by $s/@name\nreturn $s/@name',
    'for bindet pro Durchlauf einen Knoten an eine Variable. where filtert die Durchläufe. order by sortiert, return liefert das Ergebnis. Der Pfad hinter der Variablen bleibt im aktuellen Zweig.',
    'for $a in //album\nwhere $a/lied\norder by $a/@jahr\nreturn $a/@jahr',
    'Wie erkennst du einen bespielten Saal? Behalte nur Säle mit mindestens einem Termin. Sortiere nach dem Namensattribut.',
  ),
  path(
    schedule,
    'Gib je bespieltem Saal zuerst das Namensattribut und dann die Anzahl seiner Termine aus. Sortiere nach Anzahl absteigend, bei Gleichstand in Dateireihenfolge.',
    'for $s in //saal\nlet $n := count($s/termin)\nwhere $n > 0\norder by $n descending\nreturn ($s/@name, $n)',
    'let bindet ein Zwischenergebnis mit :=. Du kannst es zum Filtern, Sortieren und Ausgeben verwenden. Klammern und Komma bilden eine Folge. Hier erscheint jeder Wert in einer eigenen Zeile.',
    'for $a in //album\nlet $n := count($a/lied)\nwhere $n > 2\norder by $n descending\nreturn ($a/@jahr, $n)',
    'Welcher Wert wird dreimal gebraucht? Zähle relativ zum Saal und verwende die Zahl auch für die absteigende Sortierung.',
  ),
)

const oracle = (prompt, choices, lesson, example, hint, text) =>
  sql('', prompt, choices[0], lesson, example, hint, {
    choices,
    text,
    label: 'Junas Druckprobe',
  })
mission(
  131,
  'Die Druckprobe',
  0,
  'Die Redaktion verlangt eine XML-Datei mit einem Gast pro Eintrag. Nika zeigt mir drei Entwürfe für die Oracle-Werkbank. Welcher bringt alle Namen unter ein Dach?',
  'Die Druckprobe hat eine Wurzel und zwei Gäste. Die Redaktion kann sie lesen. Für die Unterschrift fehlt mir jetzt nur noch der Ausdruck mit den Ausweisnummern.',
  oracle(
    'Welcher Oracle-Datentyp speichert den Katalog als XML und unterstützt XML-Abfragen?',
    ['XMLTYPE', 'DATE', 'NUMBER'],
    'Oracle kann XML in einer Spalte vom Typ XMLTYPE verwalten. SQL/XML-Funktionen arbeiten mit diesen Werten.',
    'CREATE TABLE archiv (nr NUMBER, inhalt XMLTYPE)',
    'Welche Struktur muss erhalten bleiben? Suche den Typ für Dokumente mit Elementen.',
  ),
  oracle(
    'Eine Zeile liefert den Namen eines Gasts in g.name. Welcher Ausdruck erzeugt daraus genau das gezeigte Element?',
    [
      'XMLELEMENT("gast", g.name)',
      'XMLELEMENT("name", g.name)',
      'XMLAGG(g.name)',
    ],
    'XMLELEMENT baut ein Element. Der erste Teil benennt das Tag, der zweite liefert den Inhalt. Doppelte Anführungszeichen erhalten die Schreibweise des Namens.',
    'XMLELEMENT("film", f.titel)',
    'Was soll zwischen den spitzen Klammern stehen? Setze den Tagnamen vor den Spaltenwert.',
    '<gast>Sami Kurz</gast>',
  ),
  oracle(
    'Die Abfrage liefert bereits nur Pressegäste. Welcher Ausdruck sammelt alle gast-Elemente unter genau einer Wurzel presse?',
    [
      'XMLELEMENT("presse", XMLAGG(XMLELEMENT("gast", g.name) ORDER BY p.ausweis))',
      'XMLAGG(XMLELEMENT("presse", g.name))',
      'XMLELEMENT("presse", g.name)',
    ],
    'XMLAGG sammelt XML-Fragmente über mehrere Zeilen. Ein äußeres XMLELEMENT umschließt die ganze Folge. ORDER BY innerhalb von XMLAGG legt die Reihenfolge fest.',
    'SELECT XMLELEMENT("plan", XMLAGG(XMLELEMENT("film", titel) ORDER BY titel)) FROM film',
    'Was kommt einmal vor, was pro Gast? Sammle die inneren Elemente und setze die Wurzel außen herum.',
    '<presse>\n  <gast>Sami Kurz</gast>\n  <gast>Lale Kern</gast>\n</presse>',
  ),
)

const staff = (...args) => path(company, ...args)
mission(
  132,
  'Zehn Felder im Dienstplan',
  2,
  'Für die Pressevorführung brauche ich die alten Teams. Ida hat eine Personalliste, aber zehn Felder im Dienstplan sind leer. Die Personalkosten bleiben bei uns.',
  'Die zehn Felder sind gefüllt. Im Lichtteam fehlt jemand. Ari findet einen Umschlag mit Belegen für die Fahrt der Aushilfe.',
  staff(
    'Öffne das gesamte company-Element.',
    '/company',
    'Das Dokument steht eine Ebene über dem Wurzelelement.',
    '/schule',
    'Welches Element umfasst alle Abteilungen? Starte am Dokument.',
  ),
  staff(
    'Gib alle vollständigen department-Elemente aus.',
    '//department',
    'Ein Element enthält seinen gesamten Teilbaum.',
    '//klasse',
    'Welche Ebene entspricht einem Team? Bleibe beim Abteilungselement stehen.',
  ),
  staff(
    'Liefere die name-Elemente der Abteilungen mit Tags.',
    '//department/name',
    'Gleichnamige Kinder können zu verschiedenen Eltern gehören.',
    '//klasse/ort',
    'Welche Namen gehören den Teams? Wähle nur direkte Kinder der Abteilung.',
  ),
  staff(
    'Für die Schilder brauche ich dieselben Abteilungsnamen als Textknoten.',
    '//department/name/text()',
    'Ein weiterer Schritt trennt den Text vom umgebenden Element.',
    '//klasse/ort/text()',
    'Welche Tags stören auf dem Schild? Lies den Text im Namen der Abteilung.',
  ),
  staff(
    'Liefere alle Personalnummern als ssn-Attribute.',
    '//employee/@ssn',
    'Attribute stehen im Starttag ihres Elements.',
    '//kind/@id',
    'Wer trägt die Nummer? Lies das Attribut jeder Person.',
  ),
  staff(
    'Zeige die Namen aller Beschäftigten mit Gehalt über 4000 als Textknoten.',
    '//employee[salary > 4000]/name/text()',
    'Eine strenge Grenze schließt den Grenzwert aus.',
    '//klasse[anzahl > 20]/ort/text()',
    'Wem ist das Gehalt zugeordnet? Prüfe salary beim jeweiligen employee.',
  ),
  staff(
    'Finde die Person mit ssn 5. Gib das ganze employee-Element aus.',
    "//employee[@ssn='5']",
    'Ein Prädikat auf einem Attribut behält das zugehörige Element.',
    "//kind[@id='2']",
    'Ist ssn ein Kind? Suche im Starttag von employee.',
  ),
  staff(
    'Gib je besetzter Abteilung den Namen der ersten Person als Textknoten aus.',
    '//department/employee[1]/name/text()',
    'Ein Positionsfilter direkt am Kind beginnt für jede Elterngruppe neu. Klammern um den gesamten Pfad bilden dagegen eine gemeinsame Liste.',
    '//klasse/kind[1]/ort/text()',
    'Wo soll die Zählung neu beginnen? Setze die Position direkt hinter employee.',
  ),
  staff(
    'Aus welcher Abteilung kommt die Person mit ssn 5? Gib den Abteilungsnamen als Textknoten aus.',
    "//employee[@ssn='5']/../name/text()",
    'Vom gefundenen Kind führt der Weg zurück zu seiner Gruppe.',
    "//kind[@id='2']/../ort/text()",
    'Wer kennt den Abteilungsnamen? Gehe von der Person zum Elternknoten.',
  ),
  staff(
    'Zähle alle Beschäftigten der gesamten Firma.',
    'count(//employee)',
    'Eine Zählung über alle Ebenen ergibt einen einzigen Wert.',
    'count(//klasse/kind)',
    'Welches Element gibt es einmal pro Person? Zähle dieses Element im ganzen Dokument.',
  ),
)

mission(
  133,
  'Der Beleg ohne Stempel',
  3,
  'Beleg 41 hat keinen Stempel. Ohne Filiale kann ich die Fahrt nicht abrechnen. Und für West brauche ich noch den Gesamtbetrag.',
  'Die Filiale ist ermittelt. Auf der Abrechnung für West stehen beide Belege. Jetzt fehlt nur die Zahl der Essen pro Team.',
  path(
    receipts,
    'Gib das ort-Attribut der Filiale aus, zu der Bon 41 gehört.',
    "//bon[@nr='41']/../@ort",
    'Vom Beleg führt der Elternschritt zur ausstellenden Filiale.',
    "//karte[@nr='2']/../@saal",
    'Wo steht der Ort? Wähle den Bon nach Nummer und wechsle zur Filiale.',
  ),
  path(
    receipts,
    'Addiere die Beträge aller Bons der Filiale West.',
    "sum(//filiale[@ort='West']/bon/betrag)",
    'Begrenze die Auswahl vor der Summe auf den richtigen Zweig.',
    "sum(//saal[@id='A']/reihe/sitze)",
    'Welcher Knoten bestimmt die Filiale? Filtere vor dem Schritt zu bon und betrag.',
  ),
)

mission(
  134,
  'Ein Essen zu wenig',
  1,
  'Hanne hat für jedes Team genau eine Portion eingepackt. Das Archiv hat aber zwei Leute und beim Licht sitzt noch niemand. Wie viele Essen gehen an welches Team?',
  'Die leere Abteilung steht mit einer Null auf der Liste. Hanne verteilt die Portionen neu und reicht Ari die Umsätze der Filialen.',
  staff(
    'Department Headcount in XQuery. Gib je Abteilung den Namen als Textknoten und dann die Zahl der Beschäftigten aus, auch bei null. Sortiere alphabetisch nach Abteilungsname.',
    'for $d in //department\nlet $n := count($d/employee)\norder by $d/name\nreturn ($d/name/text(), $n)',
    'Eine Schleife über die Gruppen erhält auch leere Gruppen. Zähle ihre Kinder jeweils relativ zur gebundenen Gruppe.',
    'for $k in //klasse\norder by $k/ort\nreturn ($k/ort/text(), count($k/kind))',
    'Was muss auch ohne Beschäftigte vorkommen? Beginne die Schleife bei department und zähle die direkten employee-Kinder.',
  ),
)

mission(
  135,
  'Die letzte Abholung',
  3,
  'Die Filiale mit dem höchsten Umsatz schließt zuerst ab. Der Fahrer wartet am Markt. Kannst du die Reihenfolge für seine Runde ausrechnen?',
  'Ost kommt vor West. Die Kassen sind abgerechnet und am Empfang leuchtet der Vorverkauf. Dann ruft Nika an. Studio 12 antwortet nicht mehr.',
  path(
    receipts,
    'Filialenumsatz in XQuery. Gib pro Filiale das ort-Attribut und danach die Summe der Bonbeträge aus. Nur Filialen mit positivem Umsatz, nach Umsatz absteigend.',
    'for $f in //filiale\nlet $u := sum($f/bon/betrag)\nwhere $u > 0\norder by $u descending\nreturn ($f/@ort, $u)',
    'Berechne die Summe pro Gruppe einmal. Verwende sie als Zahl in Filter und Sortierung. Die Ausgabe ist eine Folge aus Ort und Betrag je Durchlauf.',
    'for $r in //reise\nlet $km := sum($r/etappe/km)\nwhere $km > 10\norder by $km descending\nreturn ($r/@ziel, $km)',
    'Wessen Bons gehören in die Summe? Beginne den Pfad beim aktuellen Filialknoten. Verwende dieselbe Summe für Filter, Sortierung und Ausgabe.',
  ),
)
