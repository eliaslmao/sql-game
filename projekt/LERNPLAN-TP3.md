# Lernplan für TP3

Quelle ist die gedruckte Grokbot-Checkliste Datenmanagement BWI WS2026 vom 16.11.2026, Seiten 11–18. Die IDs folgen der Reihenfolge im TP3-Block. TP3 ist am **18.01.2027** schriftlich und zählt 30 %. Laut Kickoff kann der gesamte Stoff in jeder Teilprüfung vorkommen. Deshalb stehen ERM, Tabellenüberführung und Normalformen hier noch einmal, teils mit Priorität „sehr hoch“.

Der Build liest diesen Plan zusammen mit [LERNPLAN.md](LERNPLAN.md). Die Kapitel 11–19 entstehen nach dem [Story-Entwurf](STORY-TP3.md). Erst wenn TP2 und TP3 vollständig gelöst sind, ist das Spiel durchgespielt.

Die Kürzel verweisen wie im SQL-Plan auf Folien (F), Übungen (Ü), Datendateien (D) und Plattformen (P). Die Kursdateien liegen nicht im Projekt. Spielaufgaben zu Ü17–Ü33 sind deshalb selbst entworfene Ersatzübungen und werden im Spiel als „Eigene Kursvariante“ gekennzeichnet.

**Prüfung im Spiel**

- **auto**: Das Spiel prüft das Ergebnis selbst.
- **teils**: Das Spiel prüft Teilschritte, den Rest vergleichst du mit einer Checkliste.
- **Papier**: Aufgabe auf Papier, danach Selbstvergleich mit einer Checkliste.

## 11. XML und DTD · hoch · P11, 07.12.

Kapitel 14 „Der Katalog“: Ida bringt den Export des alten Filmarchivs. Er öffnet sich nicht, weil Tags falsch verschachtelt sind.

- [ ] **TP3-01** Ich kann aus Tabellen (Employees/Departments, Toprast-Rechnung) ein wohlgeformtes, datenzentriertes XML-Dokument schreiben. 〔F18 Ü17〕 auto → Fall 113
- [ ] **TP3-02** Ich kenne die Regeln für wohlgeformtes XML: ein Wurzelelement, alle Tags geschlossen und korrekt verschachtelt, Groß-/Kleinschreibung, Attributwerte in Anführungszeichen, `&` als `&amp;`. 〔F18 P19〕 auto → Fall 114
- [ ] **TP3-03** Ich kann „wohlgeformt“ von „gültig“ (valid gegen DTD/XSD) unterscheiden. 〔F18〕 auto → Fall 115
- [ ] **TP3-04** Ich kann eine DTD schreiben: ELEMENT mit (#PCDATA) und den Häufigkeiten ?, * und +. 〔F18 Ü18 P19〕 auto → Fall 116
- [ ] **TP3-05** Ich kann ein Pflichtattribut mit Wertliste definieren, z. B. `ATTLIST heading level (1|2|3|4|5) #REQUIRED`. 〔Ü19 P19〕 auto → Fall 117
- [ ] **TP3-06** Ich kann begründen, wann ich ein Attribut und wann ein Kindelement verwende, und kenne XSD als mächtigere Alternative zur DTD. 〔F18 P19〕 auto (Auswahlfragen) → Fall 118
- [ ] **TP3-07** Übung 1 – XML ohne Lösung lösen und Fehler in einem XML-Dokument finden. 〔Ü17 P20〕 auto → Fall 119
- [ ] **TP3-08** Übung 2 und 3 – DTD ohne Lösung lösen. 〔Ü18 Ü19 P20〕 auto → Fall 120
- [ ] **TP3-09** Übung_XML_Toprast ohne Lösung lösen (Vorlage toprast_rechnungen_100.xml). 〔Ü20 D13〕 auto → Fall 121

**Im Spiel gebaut (14.12.2026)** sind die Fälle 113–121 mit 18 Schritten. Ü17–Ü20, die Beispiele zu Employees/Departments und die beiden Toprast-Rechnungen sind eigene Varianten. F18, die Übungsblätter, D12 und D13 lagen nicht vor. Der lokale Prüfer simuliert den Kurs ohne Oracle und liest XML und DTD getrennt. Er unterstützt ELEMENT, (#PCDATA), Sequenz, Auswahl, ?, *, + und ATTLIST mit Wertliste und #REQUIRED. XSD wird als Verständnisfrage behandelt. Nach Fall 119 öffnet der Botengang „Der Stick“. Wiederholung über die Nebenmissionen und die Fälle 119–121, Einführung und Beispiele im jeweiligen Lexikonartikel. Noch offen ist der Abgleich der Namen, der DTD-Schreibweise und der Belegstruktur mit den Kursunterlagen.

## 12. JSON · mittel · P11, 07.12.

Kapitel 15 „Sams App“: Sam, dein Mitbewohner, baut die Festival-App und braucht die Daten als JSON.

**Im Spiel gebaut (14.12.2026):** Fälle 122–126. Du schreibst JSON in einen eigenen Editor. „Ausführen“ prüft die Schreibweise wie JSONLint und zeigt jeden Wert mit Pfad und Typ. Typische Fehler (einfache Anführungszeichen, Komma am Ende, Schlüssel ohne Anführungszeichen, True statt true, fehlendes Komma) bekommen eine eigene Meldung mit Zeile. Die Abgabe vergleicht die Struktur mit Sams Daten: Die Reihenfolge der Schlüssel ist egal, die von Listen nur, wenn der Auftrag sie verlangt. Die Übung (Fall 126) ist eine eigene Variante, weil Ü21 nicht vorlag. JSONLint wird durch die Prüfung im Spiel ersetzt und ist in der Lernübersicht verlinkt.

- [ ] **TP3-10** Ich kann ein gültiges JSON-Objekt aus Tabellen schreiben: Objekt `{}`, Array `[]`, Schlüssel in doppelten Anführungszeichen. 〔F19 P21〕 auto → Fall 122
- [ ] **TP3-11** Ich kenne die Datentypen string, number, boolean, null, object und array und setze null für fehlende Werte. 〔F19〕 auto → Fall 123
- [ ] **TP3-12** Ich kann zwischen verschachtelter Darstellung (Mitarbeiter in Abteilung) und referenzierender Darstellung (dep_id) wählen und das begründen. 〔F19 Ü21〕 teils → Fall 124
- [ ] **TP3-13** Ich kann Vor- und Nachteile von JSON und XML nennen und typische Fehler finden (einfache Anführungszeichen, Komma am Ende). 〔F19 P21〕 auto → Fall 125
- [ ] **TP3-14** Übung 1 – JSON ohne Lösung lösen und mit JSONLint prüfen. 〔Ü21 P22〕 auto → Fall 126 · eigene Variante, Botengang „Ein Ticket für Sam“

**Im Spiel:** `JSON.parse` prüft die Syntax. Danach vergleicht das Spiel die Struktur mit den Tabellendaten. So zählt auch eine andere Reihenfolge der Schlüssel als richtig.

## 13. XPath, XQuery und XML in Oracle · hoch · P12, 14.12.

Kapitel 16 „Pfade durch den Katalog“: Im Archiv-XML suchst du Filme, zählst Vorstellungen und baust aus der Gästeliste ein XML für die Presse.

- [ ] **TP3-15** Ich kann XPath-Pfade schreiben: `/company`, `//department`, `//department/name`, `//department/name/text()`. 〔F20 P19 P23〕 auto → Fall 127
- [ ] **TP3-16** Ich kann Prädikate und Attribute nutzen: `//employee[salary > 4000]`, `//employee[@ssn='5']`. 〔F20 P23〕 auto → Fall 128
- [ ] **TP3-17** Ich kann zum Elternknoten navigieren (`..`) und `sum()` sowie `count()` einsetzen, etwa für den Gesamtumsatz einer Filiale. 〔F20 Ü23〕 auto → Fall 129
- [ ] **TP3-18** Ich kann eine XQuery-FLWOR-Abfrage schreiben: for, let, where, order by, return. 〔F20 P25 P19〕 auto → Fall 130
- [ ] **TP3-19** Ich kann erklären, wie Oracle XML speichert (XMLTYPE) und aus Tabellen XML erzeugt (XMLELEMENT, XMLAGG). 〔F21〕 teils → Fall 131
- [ ] **TP3-20** Die zehn XPath-Ausdrücke aus Übung 4 (company.xml) ohne Lösung lösen. 〔Ü22 D12 P23〕 auto → Fall 132
- [ ] **TP3-21** Übung 4 – XPath Toprast ohne Lösung lösen. 〔Ü23 D13 P24〕 auto → Fall 133
- [ ] **TP3-22** Übung 5 – XQuery Department Headcount ohne Lösung lösen. 〔Ü24 P25〕 auto → Fall 134
- [ ] **TP3-23** Übung 6 – XQuery Toprast Filialenumsatz ohne Lösung lösen. 〔Ü25 P25〕 auto → Fall 135

**Im Spiel gebaut (14.12.2026)** sind die Fälle 127–135 mit 28 Schritten. Die Einführung und ein unabhängiges Beispiel stehen jeweils im Lexikon. Nach der Anwendung im Hauptfall folgen zwei Quizfragen und die Wiederholung an einer zweiten Datei. Die Fälle 132–135 greifen Pfade, Filter, Elternknoten, Aggregation und FLWOR auf. Ü22–Ü25 sind eigene Kursvarianten. F20, F21, D12 und D13 lagen nicht vor.

Die lokale Simulation verwendet den XML-Prüfer aus Kapitel XIV. Sie unterstützt Pfade, Prädikate, Positionen, Attribute, `..`, `text()`, `count()`, `sum()` und eine FLWOR-Schleife mit optionalem `let`, `where` und `order by`. Der Vergleich berücksichtigt Typ, Wert, Wiederholungen und Reihenfolge auf beiden Dateien. Fall 131 behandelt XMLTYPE, XMLELEMENT und XMLAGG als Auswahlfragen mit Druckprobe. Nach Fall 131 öffnet der SQL-Botengang „Pressemappe“. Offen bleiben die Originalübungen, die freie Erklärung der Oracle-Funktionen und die Ausführung in Oracle.

## 14. NoSQL-Grundlagen: CAP, BASE, MapReduce · mittel · P12, 14.12.

Kapitel 17 „Wenn das Netz reißt“: Der Kartenansturm legt die Server lahm. Nika will die Daten spiegeln, so wie nach der Funkstille versprochen.

- [ ] **TP3-24** Ich kann vertikale und horizontale Skalierung erklären und warum relationale DBMS schwer horizontal skalieren. 〔F22〕 auto (Entscheidungsfragen) → Fall 136
- [ ] **TP3-25** Ich kann ACID und BASE (Basically Available, Soft state, Eventual consistency) gegenüberstellen. 〔F22〕 auto → Fall 137
- [ ] **TP3-26** Ich kann das CAP-Theorem erklären (bei Netzpartition nur zwei von drei) und Beispiele zuordnen. 〔F22 P27〕 auto → Fall 138
- [ ] **TP3-27** Ich kann Replikation (Master-Slave, Master-Master) und Sharding erklären. 〔F23〕 auto → Fall 139
- [ ] **TP3-28** Ich kann die NoSQL-Kategorien mit Beispiel und Einsatzgebiet nennen: Key-Value (Redis), Dokument (MongoDB), Wide Column, Graph (Neo4j). 〔F23〕 auto → Fall 140
- [ ] **TP3-29** Ich kann MapReduce an einem Wortzähl-Beispiel von Hand durchspielen: Map, Gruppieren, Reduce. 〔F24 P32〕 auto (Sortierspiel) → Fall 141
- [ ] **TP3-30** Die Folien zu NoSQL Basics, NoSQL Database Systems und MapReduce durcharbeiten und eine Vergleichstabelle selbst schreiben. 〔F22 F23 F24〕 teils → Fall 142 · eigene Vergleichstabelle

**Im Spiel gebaut (14.12.2026):** Fälle 136–142. Skalierung, ACID/BASE, CAP, Replikation/Sharding und die NoSQL-Kategorien sind Entscheidungs- und Zuordnungsaufgaben. Nach der Leitungsstörung findest du doppelt verkaufte Plätze mit GROUP BY und HAVING. MapReduce spielst du an drei Feedbackkarten durch: Map und Gruppieren als Zuordnung, Reduce als echte SQL-Abfrage. Die Folien F22–F24 lagen nicht vor; die Fragen folgen diesem Lernplan, die Vergleichstabelle (Fall 142) ist eine eigene Übung. Botengang „Zweiter Schrank“ wiederholt MINUS.

**Im Spiel:** Entscheidungen mit Folgen. Bei einer Leitungsstörung zwischen Studio 11 und Studio 12 entscheidest du, ob drüben weiter verkauft wird (verfügbar) oder gewartet wird (konsistent). Danach siehst du, was passiert. MapReduce wird ein Sortierspiel mit Feedbackkarten der Gäste.

## 15. MongoDB, InfluxDB und TIG-Stack · mittel · P13, 11.01.

Kapitel 18 „Messwerte“: Das Feedback der Gäste landet in einer Dokumentendatenbank. Im Kühlraum am Markt messen Sensoren die Temperatur. Im Technikraum hängt danach ein neuer Monitor mit Kurven.

**Im Spiel gebaut (14.12.2026):** Fälle 143–150. Beide Konsolen sind **Simulationen** im Browser und so gekennzeichnet. Die MongoDB-Shell liest die Befehle mit einem eigenen Parser (Schlüssel ohne Anführungszeichen, einfache oder doppelte Anführungszeichen) und kennt insertOne, insertMany, find mit Projektion, sort und limit, findOne, updateOne und updateMany mit $set, deleteOne, deleteMany und countDocuments sowie die Operatoren $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin, $exists, $and und $or. Die InfluxDB-Konsole kennt CREATE DATABASE, USE, SHOW, INSERT im Line Protocol und SELECT mit WHERE, Funktionen, GROUP BY Tag, ORDER BY time DESC und LIMIT. Die Abgabe vergleicht das Ergebnis oder die Daten am Ende, auf zwei Datenständen, sodass gleichwertige Befehle zählen. Telegraf und Grafana laufen nicht, ihre Rollen übst du an Zuordnungen und Entscheidungen. Mongo Playground ersetzt das Spiel durch die eigene Konsole (Fall 149) und verlinkt ihn in der Lernübersicht. Die Übung (Fall 150) ist eine eigene Variante, weil Ü26 und D14 nicht vorlagen.

- [ ] **TP3-31** Ich kann in MongoDB CRUD schreiben: insertOne/insertMany, find mit Projektion, updateOne mit $set, updateMany, deleteOne, countDocuments. 〔F25 P29 P30〕 auto → Fall 143
- [ ] **TP3-32** Ich kann die Filteroperatoren $gt, $lt, $in, $and und $or sowie sort() und limit() einsetzen. 〔F25 P30 P31〕 auto → Fall 144
- [ ] **TP3-33** Ich kann eine relationale Struktur in Dokumente übersetzen (einbetten oder referenzieren). 〔F25〕 teils → Fall 145 · Botengang „Der Sensor“ öffnet danach
- [ ] **TP3-34** Ich kann in InfluxDB `create database`, `use` und `show measurements` ausführen und Daten im Line Protocol einfügen. 〔F26 D14 P33〕 auto → Fall 146
- [ ] **TP3-35** Ich kann Measurement, Tags (indizierte Strings), Fields (Werte) und Timestamp unterscheiden und mit InfluxQL abfragen. 〔F26 P33〕 auto → Fall 147
- [ ] **TP3-36** Ich kann die Rollen im TIG-Stack erklären: Telegraf sammelt, InfluxDB speichert, Grafana visualisiert. 〔F27 Ü26〕 auto → Fall 148
- [ ] **TP3-37** CRUD-Beispiele aus dem MongoDB Cheat Sheet im Mongo Playground nachbauen. 〔F25 P30〕 auto (im Spiel statt Playground) → Fall 149
- [ ] **TP3-38** Übung InfluxDB, Telegraf, Grafana ohne Lösung lösen und die Befehle aus InfluxDB_Commands.txt selbst tippen. 〔Ü26 D14〕 teils → Fall 150 · eigene Variante

**Im Spiel:** Eine kleine MongoDB-Konsole und eine InfluxQL-Konsole, beide nachgebaut im Browser. Sie können genau die Befehle dieser Liste und kennzeichnen sich als Simulation. Telegraf und Grafana selbst laufen nicht im Spiel. Ihre Rollen übst du an Entscheidungen und am Monitor im Technikraum.

## 16. ERM nach Chen · sehr hoch · Papieraufgabe

Kapitel 12 „Das Whiteboard“: Tarek plant das Buchungssystem fürs Festival am Whiteboard in Studio 12. Die Aufgabe kommt aus dem Drucker. Gezeichnet wird auf Papier.

**Im Spiel gebaut (14.12.2026):** Fälle 96–105. Zuordnungen wählst du Zeile für Zeile aus, Skizzen zeichnet das Spiel nach Chen. Die drei Übungen zeichnest du auf Papier mit festem Zeitlimit (20, 30 und 25 Minuten); danach trägst du Buchstaben und Platzierungen ein und vergleichst mit Tareks Lösungsvorschlag. Toprast, Pizzaservice und Musikverein sind eigene Varianten, weil Ü29 bis Ü31 nicht vorlagen. Zu prüfen gegen F31: Leserichtung der Buchstaben und Symbol der Generalisierung.

- [ ] **TP3-39** Ich kann aus einer Textangabe Entitätsmengen, Beziehungsmengen und Attribute herauslesen und ein ERM nach Chen zeichnen. 〔F31 P35〕 teils (Markieren im Text auto, Zeichnen auf Papier) → Fall 96
- [ ] **TP3-40** Ich verwende die Kursnotation: Rechteck = Entitätsmenge, Raute = Beziehungsmenge, Oval = Attribut, Schlüssel unterstrichen. 〔F31 F32〕 auto → Fall 97
- [ ] **TP3-41** Ich setze Kardinalitäten im Kursformat 1, c, m, cm und lese jede Seite korrekt, nicht als Min-Max oder Krähenfuß. 〔F31〕 auto → Fall 98
- [ ] **TP3-42** Ich halte die Regeln ein: nie zwei Rechtecke oder zwei Rauten direkt verbunden, Attribute nur an Entität oder Beziehung. 〔F31〕 auto (Fehler in Tareks Diagramm finden) → Fall 99
- [ ] **TP3-43** Ich modelliere Beziehungsattribute, rekursive und ternäre Beziehungen. 〔F31〕 teils → Fall 100
- [ ] **TP3-44** Ich kann Generalisierung/Spezialisierung einsetzen (disjunkt/überlappend, vollständig/unvollständig). 〔F31 Ü31〕 teils → Fall 101
- [ ] **TP3-45** Ich bilde historische Daten ab: Preis und Steuersatz zum Rechnungszeitpunkt, ausgeschiedene Mitarbeiter bleiben auf der Rechnung. 〔Ü29〕 teils → Fall 102
- [ ] **TP3-46** Übung ERM – Toprast ohne Lösung zeichnen und mit dem Lösungsvorschlag vergleichen. 〔Ü29 P36〕 Papier → Fall 103
- [ ] **TP3-47** Übung ERM – Pizzaservice mit 30-Minuten-Timer auf Papier zeichnen. 〔Ü30〕 Papier (Timer im Spiel) → Fall 104
- [ ] **TP3-48** Übung_ERM_Musikverein zeichnen und dabei Generalisierung üben. 〔Ü31〕 Papier → Fall 105

**Im Spiel:** Drei Aufgabenarten. Im Text markierst du Entitäten, Beziehungen und Attribute. In einem fertigen Diagramm findest du Regelfehler und wählst Kardinalitäten. Bei der Papieraufgabe läuft ein Timer, danach hakst du eine Checkliste ab. Einen frei zeichnenden ERM-Editor mit Bewertung baue ich vorerst nicht: Gleichwertige Modelle sehen zu verschieden aus, um sie fair automatisch zu bewerten.

## 17. ERM in Tabellen überführen (RDM) · hoch · Grundlage für DDL

Kapitel 13 „Vom Bild zur Tabelle“: Aus Tareks fertigem Modell werden echte Tabellen in der SQL-Werkbank.

**Im Spiel gebaut (14.12.2026):** Fälle 106–112. Die Regeln übst du zuerst mit einer Auswahlfrage, dann mit `CREATE TABLE`; das Spiel vergleicht Spalten, Typen, Schlüssel und Fremdschlüssel und probiert Einfügungen aus. Danach schreibst du Schemas in Textform: Primärschlüssel zwischen Unterstrichen (`_titel_`), Fremdschlüssel mit `#`. Fremdschlüssel dürfen anders heißen, solange der Name der Zieltabelle darin steht (`#saal`, `#fk_saal`, `#laeuft_in_saal`). Die Raststätte ist eine eigene Variante, weil Ü32 nicht vorlag. Zu prüfen gegen F33: Nummerierung der Regeln (Regel 2 fehlt in der Vorlage) und die Seite, auf der bei einfach-komplex der Fremdschlüssel landet.

- [ ] **TP3-49** Regel 1: Jede Entitätsmenge wird eine Tabelle mit Primärschlüssel, notfalls mit neuer ID. 〔F33〕 auto → Fall 106
- [ ] **TP3-50** Regel 3: Eine komplex-komplexe Beziehung wird eine Zwischentabelle. Ihr Primärschlüssel ist die Kombination der Fremdschlüssel. 〔F33〕 auto → Fall 107
- [ ] **TP3-51** Regel 4: Bei einfach-komplex kommt der Fremdschlüssel in die Tabelle auf der m/mc-Seite, mit den Beziehungsattributen. 〔F33〕 auto → Fall 108
- [ ] **TP3-52** Regel 5: Bei einfach-einfach kommt der Fremdschlüssel in die Tabelle mit c. 〔F33〕 auto → Fall 109
- [ ] **TP3-53** Regel 6: Bei Generalisierung bekommt jede Entitätsmenge eine Tabelle. Der PK der Obertabelle ist auch PK der Untertabellen. 〔F33〕 auto → Fall 110
- [ ] **TP3-54** Ich schreibe das Schema in Textform, z. B. `Angestellter (SVN, Vorname, …, #arbeitet_in_Abteilung)` mit unterstrichenem PK und # für FK. 〔F33 F34〕 auto → Fall 111
- [ ] **TP3-55** Übung RDM Toprast ohne Lösung in Textform lösen und mit den Lösungsfolien vergleichen. 〔Ü32〕 auto → Fall 112 · eigene Variante, Botengang „Der erste Festivalpass“

**Im Spiel:** Die Brücke zu TP2. Du schreibst CREATE TABLE mit `fk_`-Präfix, und die vorhandene Engine prüft Tabellen, Schlüssel und Verweise am erreichten Datenbankzustand. Die Textform prüft ein eigener Parser.

## 18. Anomalien, funktionale Abhängigkeiten, Normalformen · sehr hoch

Kapitel 11 „Die doppelte Kasse“: Auf Hannes Preistafel steht derselbe Film mit zwei Preisen. Schuld ist eine große Festival-Tabelle, in der alles mehrfach steht.

**Im Spiel gebaut (14.12.2026):** Fälle 87–95. Hüllen und Schlüsselkandidaten schreibst du als Mengen wie `{gast, film}`; das Spiel rechnet sie gegen die FDs nach. Begründungen, die in der Prüfung auf Papier stehen, prüft das Spiel als Auswahlfragen. Die Zerlegung baust du mit `CREATE TABLE` und `INSERT … SELECT` und das Spiel vergleicht Schema und Inhalt.

- [ ] **TP3-56** Ich kann Einfüge-, Änderungs- und Löschanomalie je an einem Beispiel erklären. 〔F35〕 auto (im Spiel selbst auslösen) → Fall 87
- [ ] **TP3-57** Ich kann Entity-, semantische, referentielle und Ablaufintegrität unterscheiden. 〔F35〕 auto → Fall 88
- [ ] **TP3-58** Ich kann funktionale Abhängigkeiten aus Beispieldaten bestimmen und mit einem Gegenbeispiel widerlegen. 〔F36 F37〕 auto → Fall 89
- [ ] **TP3-59** Ich kann aus einer Menge von FDs alle Schlüsselkandidaten bestimmen. 〔F36 F37〕 auto → Fall 90
- [ ] **TP3-60** Ich kann 1NF, 2NF und 3NF prüfen und eine Relation schrittweise bis zur 3NF zerlegen, jeden Schritt begründen, mit neuen PKs und FKs. 〔F36 F37 P37〕 teils (Zerlegung auto, Begründung mit Checkliste) → Fall 91, Botengang „Die neue Tafel“
- [ ] **TP3-61** Ich kann Verbundtreue und Abhängigkeitstreue erklären und weiß, was BCNF zusätzlich fordert. 〔F36 P38〕 auto → Fall 92
- [ ] **TP3-62** Ich kann einfache Ausdrücke der Relationenalgebra lesen (σ Selektion, π Projektion). 〔F36 P39〕 auto → Fall 93
- [ ] **TP3-63** Übung_03 ohne Lösung lösen (FDs, Schlüssel, Zerlegung), jeden Schritt argumentieren, danach mit dem Lösungsvorschlag vergleichen. 〔Ü33〕 teils → Fall 94 · eigene Ersatzübung mit Hannes Lieferliste
- [ ] **TP3-64** Das dokumentierte Krankenhaus-Beispiel Schritt für Schritt selbst nachrechnen, bevor du die Lösungsfolien ansiehst. 〔F37〕 teils → Fall 95 · eigenes Ersatzbeispiel mit dem Helferdienstplan statt Krankenhaus

**Im Spiel:** Ein eigener Rechner für Hüllen und Schlüsselkandidaten prüft FDs und Schlüssel. Die Zerlegung baust du mit `CREATE TABLE … AS SELECT DISTINCT`. Ein JOIN zurück zeigt, ob sie verbundtreu ist: Kommen genau die alten Zeilen heraus, ist nichts verloren gegangen.

## 20. Kurz vor der TP3 · 18.01.2027

Kapitel 19 „Eröffnung“: das Festival eröffnet. Danach ist das Spiel durchgespielt.

- [ ] **TP3-65** Spickzettel aus dem Kopf schreiben: Chen-Notation 1/c/m/cm, DTD, FLWOR, Mongo/Influx, CAP/BASE, Oracle-SQL-Kurzsyntax. 〔F17 F31 F20〕 teils → Fall 151 · Merkzettel mit Themenprüfung
- [ ] **TP3-66** Ein ERM in 30 Minuten auf Papier zeichnen (Pizzaservice oder Toprast) und groß und kontrastreich fotografieren üben. 〔Ü30 Ü29〕 Papier → Fall 152 · Toprast mit 30-Minuten-Uhr
- [ ] **TP3-67** Generalprobe: je eine SQL-, ERM-, NF- und XML-Aufgabe unter Zeitdruck, ohne Lösung, danach korrigieren. 〔Ü10 Ü33 Ü17〕 teils (wie der 45-Minuten-Prüfungsmodus) → Fall 153 · eigene Generalprobe

**Im Spiel:** Der zweite Merkzettel prüft, ob jedes Thema seit der Premiere mit eigenen Worten vorkommt, und zeigt danach den Vergleich mit der Lernübersicht. Das Toprast-ERM zeichnest du mit laufender Uhr auf Papier und trägst es danach in eine Zuordnung ein. Die Generalprobe mischt eine SQL-, eine ERM-, eine Schlüssel- und eine XML-Aufgabe ohne „Kurz erklärt“ und ohne Hinweise. Danach läuft der Abspann von Akt III. Ü10, Ü17, Ü29, Ü30 und Ü33 lagen nicht vor, die Aufgaben sind eigene Varianten.

## Abdeckung

| Abschnitt                    | Punkte | auto   | teils  | Papier |
| ---------------------------- | ------ | ------ | ------ | ------ |
| 11 XML und DTD               | 9      | 9      | 0      | 0      |
| 12 JSON                      | 5      | 4      | 1      | 0      |
| 13 XPath, XQuery, Oracle-XML | 9      | 8      | 1      | 0      |
| 14 NoSQL-Grundlagen          | 7      | 6      | 1      | 0      |
| 15 MongoDB, InfluxDB, TIG    | 8      | 6      | 2      | 0      |
| 16 ERM nach Chen             | 10     | 3      | 4      | 3      |
| 17 RDM                       | 7      | 7      | 0      | 0      |
| 18 Normalformen              | 9      | 6      | 3      | 0      |
| 20 Kurz vor der TP3          | 3      | 0      | 2      | 1      |
| **Gesamt**                   | **67** | **49** | **14** | **4**  |

## Reihenfolge beim Bauen

Gebaut wird nach Prüfungswert. Jedes Paket ist sofort spielbar.

1. Kapitel 11 Normalformen und Kapitel 13 Tabellenüberführung. Sie nutzen die vorhandene SQL-Engine.
2. Kapitel 12 ERM-Aufgaben (Markieren, Fehler finden, Papieraufgabe mit Timer).
3. Kapitel 14–16 XML, DTD, XPath, XQuery und JSON.
4. Kapitel 17–18 NoSQL, MongoDB und InfluxDB.
5. Kapitel 19 Generalprobe und neues Spielende.

## Quellenindex für TP3

### Kursmaterial

- F17 Cheatsheet · F18 XML Basics v2.0 · F19 JSON Basics · F20 XML Documents and Databases v2.1 (XPath, XQuery) · F21 DM_XML_und_Datenbanken (XMLTYPE, XMLELEMENT, XMLAGG)
- F22 NoSQL Basics v1.0 · F23 NoSQL Database Systems v1.0 · F24 MapReduce v1.0 · F25 MongoDB Cheat Sheet (Light) · F26 InfluxDB Basics · F27 Anwendungsbeispiel InfluxDB, Telegraf, Grafana
- F31 02T 02 ERM nach Chen · F32 ERM_Beispiele und P2_W24_BIF · F33 02T 03 ERM Umwandeln in Tabellen · F34 Folien_P3_W24_BIF
- F35 03T 01 Integrität Anomalien · F36 03T 02 Relationenalgebra Normalformen · F37 dokumentiertes Beispiel v1.0 (Krankenhaus)
- Ü17 Übung 1 – XML · Ü18 Übung 2 – DTD · Ü19 Übung 3 – DTD · Ü20 Übung_XML_Toprast · Ü21 Übung 1 – JSON
- Ü22 Übung 4 – XPath Company · Ü23 Übung 4 – XPath Toprast · Ü24 Übung 5 – XQuery Department Headcount · Ü25 Übung 6 – XQuery Toprast Filialenumsatz · Ü26 Übung InfluxDB, Telegraf, Grafana
- Ü29 Übung ERM – Toprast · Ü30 Übung ERM – Pizzaservice · Ü31 Übung_ERM_Musikverein · Ü32 Übung RDM Toprast · Ü33 Übung_03 v2.0
- D12 company.xml · D13 toprast_rechnungen_100.xml · D14 InfluxDB_Commands.txt

### Plattformen und Referenzen

- P19 [W3Schools XML](https://www.w3schools.com/xml/xml_syntax.asp)
- P20 [XML Validation](https://www.xmlvalidation.com/)
- P21 [W3Schools JSON](https://www.w3schools.com/js/js_json_intro.asp)
- P22 [JSONLint](https://jsonlint.com/)
- P23 [XPath Tester (extendsclass)](https://extendsclass.com/xpath-tester.html)
- P24 [xpather](https://xpather.com/)
- P25 [XQuery Tester](https://www.xpathtester.com/xquery)
- P26 [BaseX](https://basex.org/)
- P27 [CAP-Theorem](https://de.wikipedia.org/wiki/CAP-Theorem)
- P28 [MongoDB University](https://learn.mongodb.com/)
- P29 [MongoDB CRUD Operations](https://www.mongodb.com/docs/manual/crud/)
- P30 [Mongo Playground](https://mongoplayground.net/)
- P31 [W3Schools MongoDB](https://www.w3schools.com/mongodb/)
- P32 [MongoDB Map-Reduce](https://www.mongodb.com/docs/manual/core/map-reduce/)
- P33 [InfluxQL (InfluxDB v1)](https://docs.influxdata.com/influxdb/v1/query_language/)
- P34 [Datenbanken verstehen](https://www.datenbanken-verstehen.de/)
- P35 [Entity-Relationship-Modell](https://www.datenbanken-verstehen.de/datenmodellierung/entity-relationship-modell/)
- P36 [diagrams.net](https://app.diagrams.net/)
- P37 [Normalisierung (datenbanken-verstehen)](https://www.datenbanken-verstehen.de/datenmodellierung/normalisierung/)
- P38 [Normalisierung (Wikipedia)](<https://de.wikipedia.org/wiki/Normalisierung_(Datenbank)>)
- P39 [RelaX](https://dbis-uibk.github.io/relax/)
