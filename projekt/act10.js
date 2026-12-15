// Act III, chapter XIV. Original exercises for TP3-01 through TP3-09.
// The brief is public. Answers are compared only on submission.
import { mission, sql } from './story.js'

const xml = (prompt, text, answer, lesson, example, hint, extra = {}) =>
  sql('', prompt, answer, lesson, example, hint, { xml: 'XML', text, ...extra })
const dtd = (prompt, sample, answer, lesson, example, hint) =>
  sql('', prompt, answer, lesson, example, hint, { xml: 'DTD', sample })
const choice = (prompt, answer, wrong, lesson, example, hint, text) =>
  sql('', prompt, answer, lesson, example, hint, {
    choices: [answer, ...wrong],
    text,
  })

const filmDTD =
  '<!ELEMENT film (titel,jahr)>\n<!ELEMENT titel (#PCDATA)>\n<!ELEMENT jahr (#PCDATA)>'
const headingDTD =
  '<!ELEMENT heading (#PCDATA)>\n<!ATTLIST heading level (1|2|3|4|5) #REQUIRED>'

mission(
  113,
  'Die alte Festplatte',
  2,
  'Ida hat hinter dem Fundbüro das Archiv aufgesperrt. Auf ihrer Platte liegen dreißig Jahre Filmprogramm. Mein Leser schafft nicht einmal die Personalliste. Bau mir eine kleine Testdatei aus den Tabellen.',
  'Der Leser erkennt die Abteilung und beide Namen. Jetzt wissen wir, dass er funktioniert. Ausgerechnet beim ersten Filmtitel im Katalog hält er wieder an.',
  xml(
    'Schreibe die Abteilung als XML. Die Wurzel company enthält ein department. Setze dessen id als Attribut und den Namen ins Kind name.',
    'Departments\nid  name\n7   Archiv',
    '<company>\n  <department id="7"><name>Archiv</name></department>\n</company>',
    'Ein XML-Dokument hat eine Wurzel. Ein Starttag öffnet ein Element, ein Endtag schließt es. Attribute stehen im Starttag und haben Werte in Anführungszeichen.',
    '<haus><raum nr="3"><name>Kino</name></raum></haus>',
    'Welche Tabelle liefert die Nummer? Setze id in das Starttag von department und schließe company zuletzt.',
  ),
  xml(
    'Ergänze hinter name für jede Person der Abteilung 7 ein Kind employee mit Attribut id und Kind name. Sortiere nach id. Lass die anderen Personen weg.',
    'Employees\nid  name  fk_department\n11  Ida   7\n12  Ari   9\n13  Nika  7',
    '<company>\n  <department id="7">\n    <name>Archiv</name>\n    <employee id="11"><name>Ida</name></employee>\n    <employee id="13"><name>Nika</name></employee>\n  </department>\n</company>',
    'Ein Fremdschlüssel ordnet Zeilen einem Elternteil zu. In XML kann die Verschachtelung diese Zuordnung ausdrücken.',
    '<chor><stimme>Alt</stimme><stimme>Bass</stimme></chor>',
    'Wer gehört wirklich ins Archiv? Vergleiche fk_department mit der id des Elternteils.',
    {
      start:
        '<company>\n  <department id="7">\n    <name>Archiv</name>\n    \n  </department>\n</company>',
    },
  ),
)

mission(
  114,
  'Licht & Schatten',
  1,
  'Ida will den Eröffnungsfilm von damals noch einmal zeigen. Der Leser bricht mitten im Titel ab. Bitte rette auch den zweiten Film, sonst fehlt die Hälfte des Abends.',
  'Beide Filme stehen wieder auf dem Bildschirm. Beim Einlesen der Jahreszahlen meldet Ida einen neuen Fehler. Die Datei lässt sich öffnen, doch der Import lehnt sie ab.',
  xml(
    'Repariere den ersten Eintrag. Behalte Nummer, Titel und Struktur bei.',
    'Film 7 · Licht & Schatten\nElemente film und titel, Attribut nr',
    '<film nr="7"><titel>Licht &amp; Schatten</titel></film>',
    'XML unterscheidet Groß- und Kleinschreibung. Schließe das zuletzt geöffnete Element zuerst. Ein & im Text schreibt man als &amp;.',
    '<ort code="A">Graz &amp; Wien</ort>',
    'Welches Element ist innen noch offen? Prüfe die Anführungszeichen, das kaufmännische Und und die Reihenfolge der Endtags.',
    { start: '<film nr=7>\n  <titel>Licht & Schatten</film>\n</Titel>' },
  ),
  xml(
    'Fasse beide Filme in der Wurzel katalog zusammen. Behalte die Reihenfolge bei und schließe alle Tags.',
    '7 · Licht & Schatten\n8 · Nachtzug',
    '<katalog>\n  <film nr="7"><titel>Licht &amp; Schatten</titel></film>\n  <film nr="8"><titel>Nachtzug</titel></film>\n</katalog>',
    'Zwei vollständige Elemente nebeneinander brauchen eine gemeinsame Wurzel. Auch ein leeres Element braucht einen Abschluss, etwa <pause/>.',
    '<plan><tag>Mo</tag><tag>Di</tag></plan>',
    'Wie viele Elemente stehen außen? Umschließe die beiden Geschwister und prüfe das letzte Endtag.',
    {
      start:
        '<film nr="7"><titel>Licht &amp; Schatten</titel></film>\n<film nr="8"><titel>Nachtzug</titel>',
    },
  ),
)

mission(
  115,
  'Offen und doch gesperrt',
  2,
  'Der Import verlangt eine bestimmte Reihenfolge. Ida fragt, ob wir die Platte noch einmal auslesen müssen. Teste zuerst die Regeln am einzelnen Film.',
  'Das Jahr steht jetzt hinter dem Titel. Der Import nimmt die Karte an. Ida braucht eine solche Regel für den ganzen Katalog.',
  choice(
    'Wie beurteilst du den Eintrag anhand der DTD?',
    'Wohlgeformt, aber ungültig. Das Jahr steht zu früh.',
    [
      'Nicht wohlgeformt. Ein Jahr darf keine Zahl sein.',
      'Gültig. Alle verlangten Elemente sind vorhanden.',
    ],
    'Wohlgeformt bedeutet, dass die XML-Syntax stimmt. Gültigkeit verlangt zusätzlich die Regeln eines Schemas wie einer DTD. Ein Komma legt die Reihenfolge fest.',
    'Bei (ort,zeit) kommt ort zuerst.',
    'Welches Kind verlangt die DTD zuerst? Vergleiche die Reihenfolge mit der Filmkarte.',
    '<film><jahr>1996</jahr><titel>Nachtzug</titel></film>\n' + filmDTD,
  ),
  xml(
    'Bring die Karte in die Reihenfolge der DTD. Titel und Jahr bleiben unverändert.',
    'Filmkarte · Nachtzug · 1996',
    '<film><titel>Nachtzug</titel><jahr>1996</jahr></film>',
    'Die DTD nennt für jedes Element den erlaubten Inhalt. (#PCDATA) steht für Text. Auch eine Jahreszahl kann so gespeichert sein.',
    '<!ELEMENT preis (#PCDATA)>\n<preis>9</preis>',
    'Was muss vor jahr stehen? Verschiebe das ganze Element mit seinem Inhalt.',
    {
      start: '<film><jahr>1996</jahr><titel>Nachtzug</titel></film>',
      dtd: filmDTD,
    },
  ),
)

mission(
  116,
  'Die Karteikarten',
  1,
  'Manche Filme haben kein Jahr, manche drei Schlagwörter. Wenn die Regeln zu streng sind, verschwinden diese Filme aus dem Programm. Schreib Ida die DTD.',
  'Die alten Karten passen hinein. Sogar der Film mit drei Schlagwörtern ist da. Beim Drucken sehen aber alle Überschriften gleich groß aus.',
  dtd(
    'Schreibe die vollständige DTD. katalog enthält mindestens einen film. Jeder film hat genau einen titel mit Text.',
    '<katalog><film><titel>Nachtzug</titel></film></katalog>',
    '<!ELEMENT katalog (film+)>\n<!ELEMENT film (titel)>\n<!ELEMENT titel (#PCDATA)>',
    'Eine ELEMENT-Deklaration beschreibt genau einen Elementtyp. Ein Plus erlaubt eine oder mehrere Wiederholungen. Deklariere auch die Textfelder.',
    '<!ELEMENT zug (wagen+)>\n<!ELEMENT wagen (#PCDATA)>',
    'Was darf im Katalog nie fehlen? Setze das Plus an das wiederholbare Kind und gib titel eine eigene Regel.',
  ),
  dtd(
    'Schreibe die DTD für eine einzelne Karte. In film kommt zuerst ein titel, dann höchstens ein jahr und zuletzt beliebig viele tag, auch keines. Alle drei enthalten Text.',
    '<film><titel>Nachtzug</titel><tag>Reise</tag><tag>Nacht</tag></film>',
    '<!ELEMENT film (titel,jahr?,tag*)>\n<!ELEMENT titel (#PCDATA)>\n<!ELEMENT jahr (#PCDATA)>\n<!ELEMENT tag (#PCDATA)>',
    'Ohne Zusatz gilt genau einmal. Das Fragezeichen erlaubt null oder eins, der Stern null bis beliebig viele. Die Zeichen stehen direkt hinter dem Namen oder der Gruppe.',
    '<!ELEMENT reise (ziel,datum?,gast*)>',
    'Welches Feld fehlt im Beispiel? Deklariere auch das optionale Jahr und trenne die Kinder durch Kommas.',
  ),
)

mission(
  117,
  'Fünf Schriftgrößen',
  0,
  'Für die Vitrine brauche ich fünf Überschriftenebenen. Die Druckerei hat beim letzten Mal eine sechste erfunden. Kannst du das im Export verhindern?',
  'Die Druckerei nimmt nur noch fünf Stufen an. In der Vorschau fehlen zwei Regienamen. Dafür war im alten Format nur ein Feld vorgesehen.',
  dtd(
    'Definiere heading mit Text und dem Pflichtattribut level. Zulässig sind genau die Stufen 1 bis 5.',
    '<heading level="2">Rückblick</heading>',
    headingDTD,
    'ATTLIST nennt zuerst das Element, dann das Attribut. Senkrechte Striche trennen die erlaubten Werte. #REQUIRED verlangt bei jedem Auftreten einen Wert.',
    '<!ELEMENT platz (#PCDATA)>\n<!ATTLIST platz art (frei|fest) #REQUIRED>',
    'Was gehört ins Starttag? Deklariere heading und füge eine eigene ATTLIST mit allen fünf Werten hinzu.',
  ),
  xml(
    'Repariere die Überschrift nach der DTD. Juna will die zweite Ebene.',
    'Überschrift · Rückblick\nEbene · 2',
    '<heading level="2">Rückblick</heading>',
    'Eine Wertliste schränkt den Inhalt eines Attributs ein. Ein erlaubter Wert kann für den konkreten Druckauftrag trotzdem falsch sein.',
    '<platz art="fest">A1</platz>',
    'Welche Stufe bestellt Juna? Trage die Ziffer als Wert des Attributs ein.',
    { start: '<heading level="6">Rückblick</heading>', dtd: headingDTD },
  ),
)

mission(
  118,
  'Zwei Namen im Vorspann',
  1,
  'Zwei Leute haben gemeinsam Regie geführt. Beide sollen im Programm stehen. Ida will außerdem die Laufzeit vor dem Druck auf Eingabefehler prüfen.',
  'Beide Namen stehen im Vorspann. Für die Laufzeit legt Ida einen XSD-Entwurf zur Seite. Aus dem Regal holt sie den beschädigten Export der Premiere.',
  choice(
    'Wie speicherst du einen festen Sprachcode und mehrere Regienamen mit jeweils eigenem Vor- und Nachnamen?',
    'Sprache als Attribut, jede Regie als eigenes Kind mit Unterelementen.',
    [
      'Mehrere gleichnamige regie-Attribute im selben Starttag.',
      'Jeden Namen als neues Attribut im Attribut sprache.',
    ],
    'Ein einfaches Merkmal kann ein Attribut sein. Kinder können wiederholt werden und selbst weitere Elemente enthalten.',
    '<buch lang="de"><autor>Lu</autor><autor>Kim</autor></buch>',
    'Was kann mehrfach vorkommen? Ein Attributname darf pro Starttag nur einmal stehen.',
  ),
  choice(
    'Die Laufzeit muss eine positive ganze Zahl sein. Welche Regel erkennt auch „lang“ als Fehler?',
    'Ein XML Schema (XSD) mit dem Typ xs:positiveInteger.',
    [
      'Eine DTD mit (#PCDATA) für dauer.',
      'Ein Element mit dem Namen zahl und einem passenden Endtag.',
    ],
    'XSD bietet Datentypen und Wertebereiche. Eine DTD prüft bei reinem Text keine Zahlenbereiche.',
    '<xs:element name="preis" type="xs:decimal"/>',
    'Wer unterscheidet Text von Zahlen? Suche nach einem Datentyp für positive ganze Zahlen.',
  ),
)

mission(
  119,
  'Die Premierenrolle',
  2,
  'Die Datei der Premiere liegt nur noch auf dieser einen Platte. Ida will eine Kopie für den Projektor. Bitte rette die beiden Einträge, bevor ich die Datei kopiere.',
  'Die reparierte Datei heißt premiere.xml. Nika legt sie zum Kopieren bereit. Ida findet im letzten Karton die Regeln für das Abendprogramm.',
  xml(
    'Übung 1 · Repariere die Datei ohne Vorlage einer Lösung. Behalte die Schreibweise der Starttags, beide Nummern und die Reihenfolge bei.',
    'Wurzel rolle · je ein clip mit Attribut nr und Kind titel\n1 · Salz & Meer\n2 · Heimweg',
    '<rolle>\n  <clip nr="1"><titel>Salz &amp; Meer</titel></clip>\n  <clip nr="2"><titel>Heimweg</titel></clip>\n</rolle>',
    'Prüfe beim Lesen von links nach rechts immer zuerst die offene Stelle. Nach der Korrektur kannst du erneut testen.',
    '<album><bild nr="3">Berg &amp; Tal</bild></album>',
    'Welches Endtag muss innen stehen? Prüfe auch das zweite Starttag und die Schreibweise von rolle.',
    {
      start:
        '<rolle>\n  <clip nr="1"><titel>Salz & Meer</clip></titel>\n  <clip nr=2><titel>Heimweg</Titel></clip>\n</Rolle>',
    },
  ),
  xml(
    'Schreibe das Etikett für die Kopie als XML. In kopie stehen datei und danach genau zwei clip mit Text. Gib jedem clip seine nr als Attribut.',
    'datei · premiere.xml\n1 · Salz & Meer\n2 · Heimweg',
    '<kopie>\n  <datei>premiere.xml</datei>\n  <clip nr="1">Salz &amp; Meer</clip>\n  <clip nr="2">Heimweg</clip>\n</kopie>',
    'Dieselben Daten können in verschiedenen Strukturen stehen. Halte dich für den Austausch an das vereinbarte Format.',
    '<box><buch nr="2">Reise</buch></box>',
    'Welche Angabe gehört zur ganzen Kopie? Schreibe den Dateinamen einmal und die beiden Titel direkt in die clip-Elemente.',
  ),
)

mission(
  120,
  'Zwei Fassungen',
  0,
  'Im Abendprogramm wechseln sich Filme und Gespräche ab. Beim Einlass brauche ich außerdem für jeden Saal eine eindeutige Freigabe. Ida hat nur Beispiele hinterlassen.',
  'Der Einlass erkennt beide Säle und alle Programmpunkte. Ari findet zwischen den Karten eine Rechnung für das damalige Filmteam.',
  dtd(
    'Übung 2 · Schreibe die ganze DTD. abend enthält mindestens einen Beitrag. Jeder Beitrag ist entweder film oder gespraech, jeweils mit Text. Jede Mischung und Reihenfolge ist erlaubt.',
    '<abend><film>Heimweg</film><gespraech>Ida</gespraech></abend>',
    '<!ELEMENT abend (film|gespraech)+>\n<!ELEMENT film (#PCDATA)>\n<!ELEMENT gespraech (#PCDATA)>',
    'Der senkrechte Strich steht für eine Auswahl. Ein Zeichen hinter der Klammer gilt für die ganze Gruppe.',
    '<!ELEMENT weg (bus|bahn)*>',
    'Kann ein Gespräch auch zuerst stehen? Wiederhole die Auswahl als Gruppe.',
  ),
  dtd(
    'Übung 3 · Schreibe die DTD für plan mit einem oder mehreren saal. Jeder saal enthält Text und braucht das Attribut status. Erlaube nur offen und zu.',
    '<plan><saal status="offen">Deck</saal></plan>',
    '<!ELEMENT plan (saal+)>\n<!ELEMENT saal (#PCDATA)>\n<!ATTLIST saal status (offen|zu) #REQUIRED>',
    'Prüfe zuerst die Struktur und dann für jedes Attribut die erlaubten Werte und die Pflicht zur Angabe.',
    '<!ATTLIST zug art (Eilzug|Regionalzug) #REQUIRED>',
    'Wo wird der Status eingetragen? Die ATTLIST gehört zu saal. Auch der geschlossene Saal muss möglich sein.',
  ),
)

const billDTD =
  '<!ELEMENT rechnung (datum,position+)>\n<!ATTLIST rechnung nr (41|42) #REQUIRED>\n<!ELEMENT datum (#PCDATA)>\n<!ELEMENT position (artikel,menge,preis)>\n<!ELEMENT artikel (#PCDATA)>\n<!ELEMENT menge (#PCDATA)>\n<!ELEMENT preis (#PCDATA)>'
mission(
  121,
  'Die letzte Rechnung',
  3,
  'Der Beleg von der Raststätte gehört zur Premiere. Ich muss die damaligen Ausgaben belegen. Auf der Rückseite stehen schon die Preise von heute. Verwechsle die beiden bitte nicht.',
  'Der Beleg ist abgelegt. Im Archiv leuchtet der Katalog, und auf dem Empfangsbildschirm steht wieder das Programm von 1996. Auf deinem Handy blinkt eine Nachricht von Sam.',
  xml(
    'Toprast · Schreibe Rechnung 41 aus den Tabellen als XML. Verwende nr als Attribut. Nach datum folgt je eine position mit artikel, menge und preis von damals. Übernimm die Reihenfolge und zwei Nachkommastellen.',
    'Rechnung (nr, datum)\n41   1996-05-04\nPosition (fk_rechnung, artikel, menge, preis)\n41   Tee    2   1.20\n42   Saft   1   2.00\n41   Brot   1   3.40',
    '<rechnung nr="41">\n  <datum>1996-05-04</datum>\n  <position><artikel>Tee</artikel><menge>2</menge><preis>1.20</preis></position>\n  <position><artikel>Brot</artikel><menge>1</menge><preis>3.40</preis></position>\n</rechnung>',
    'Eine Rechnung hat einen Kopf und mehrere Positionen. Ordne jede Zeile über den Fremdschlüssel zu. Für historische Belege gilt der Preis der Position.',
    '<bon id="9"><zeile><ware>Obst</ware><betrag>4.00</betrag></zeile></bon>',
    'Welche Zeilen zeigen auf 41? Gruppiere die drei Felder jeder passenden Zeile in genau einer position.',
    { dtd: billDTD },
  ),
  xml(
    'Prüfe den zweiten Beleg gegen dieselbe DTD und berichtige auch den Preis. Gib die vollständige Rechnung ab.',
    'Rechnung 42 · 1996-05-05\nSaft · 1 Stück · damals 2.00 · heute 3.50',
    '<rechnung nr="42">\n  <datum>1996-05-05</datum>\n  <position><artikel>Saft</artikel><menge>1</menge><preis>2.00</preis></position>\n</rechnung>',
    'Eine gültige Struktur garantiert keine sachlich richtigen Werte. Vergleiche nach dem Test jedes Feld mit dem Beleg.',
    '<preis>4.90</preis> kann gültig sein, obwohl auf dem Bon 4.50 steht.',
    'In welcher Reihenfolge erwartet die DTD die Felder? Vergleiche anschließend den Betrag mit der alten Position.',
    {
      start:
        '<rechnung nr="42">\n  <datum>1996-05-05</datum>\n  <position><artikel>Saft</artikel><preis>3.50</preis><menge>1</menge></position>\n</rechnung>',
      dtd: billDTD,
    },
  ),
)
