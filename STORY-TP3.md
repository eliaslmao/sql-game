# Entwurf · Akt III „Festivalwoche“

Status: Entwurf zum Absegnen. Noch nichts davon ist im Spiel außer der Probekette „Funkstille“. Die Lernziele stehen im [TP3-Lernplan](LERNPLAN-TP3.md).

## Worum es geht

Nach der Premiere ist die Halle über Nacht bekannt. Juna findet im Keller das Archiv ihres Vaters: Filmrollen, Karteikarten und eine alte Festplatte mit einem Katalog im XML-Format. Sie will eine Festivalwoche mit allen seinen Filmen zeigen, zusammen mit Studio 12 und dem Markt.

Dafür reicht die alte Gästeliste nicht mehr. Das Team braucht saubere Tabellen, ein neues Buchungssystem, den Archivkatalog, eine App und Technik, die einen Ansturm aushält. Jedes Kapitel löst eines dieser Probleme. Mit der Eröffnung des Festivals endet das Spiel.

**Durchgespielt** ist das Spiel erst nach Kapitel 19. Die Premiere in Kapitel 10 bleibt der Abschluss von TP2, mit eigenem Abspann. Danach heißt es „Fortsetzung folgt“, und Akt III öffnet sich.

## Figuren

| Figur                           | Ort                  | Rolle in Akt III                                                 |
| ------------------------------- | -------------------- | ---------------------------------------------------------------- |
| Juna                            | Studio 11, Empfang   | Will das Festival für ihren Vater. Hält alles zusammen.          |
| Nika                            | Studio 11, Technik   | Server, Netz, Spiegelung. Erinnert sich an die Funkstille.       |
| Milo                            | Studio 11            | Plant mit Tarek das Programm.                                    |
| Ari                             | Markt, Kasse         | Preise, Belege, Festivalstand.                                   |
| Ida                             | Archiv (neu)         | Kennt das Plattenarchiv. Hütet den XML-Katalog.                  |
| **Tarek** (neu, schon im Spiel) | Studio 12, Regie     | Zeichnet das neue Buchungssystem am Whiteboard.                  |
| **Hanne** (neu, schon im Spiel) | Markt, Obststand     | Preistafel, Kühlraum, Festivalverpflegung.                       |
| **Sam** (neu)                   | Zuhause, Mitbewohner | Baut die Festival-App und braucht JSON. Wünscht sich ein Ticket. |
| Herr Kern                       | Handy                | Lehrer am Telefon, wie bisher.                                   |

## Kapitel

### XI · Die doppelte Kasse — Normalformen (TP3-56 bis TP3-64)

Auf Hannes Preistafel steht derselbe Film zweimal mit verschiedenen Preisen. Ari hat die Festivalliste als eine große Tabelle geführt: Gast, Film, Saal, Saalgröße, Preis, alles in jeder Zeile. Beim Umbuchen hat jemand nur einen Teil der Zeilen geändert.

- Du löst die drei Anomalien selbst aus: einen Preis ändern, die letzte Buchung eines Films löschen, einen Film ohne Buchung eintragen.
- Du bestimmst FDs aus den Daten und findest Schlüssel. Dann zerlegst du bis zur 3NF und prüfst mit einem JOIN zurück, dass keine Zeile verloren geht.
- **Botengang „Zwei Preise“:** Ari gibt dir die alte Preisliste. Du druckst die neue Filmtabelle und bringst sie Hanne an die Tafel. Hanne schickt dich mit einer Kiste Äpfel zum Festivalstand.

**Gebaut (14.12.2026)** als Fälle 87–95. Abweichungen vom Entwurf: Der Botengang heißt „Die neue Tafel“, weil Fall 87 schon „Zwei Preise“ heißt. Er öffnet nach Fall 91 und führt von Hanne zu Aris Kasse, zum Drucker und zurück. Die Einfügeanomalie ist eine Auswahlfrage, weil die Übungstabelle ohne Schlüssel ein Einfügen mit leerem Gast nicht verhindert. Den Verbund prüfst du mit `MINUS` an einer verlustbehafteten Zerlegung.

### XII · Das Whiteboard — ERM nach Chen (TP3-39 bis TP3-48)

In Studio 12 steht ein Whiteboard. Tarek skizziert das Buchungssystem: Filme, Säle, Vorstellungen, Gäste, Helfer. Helfer leiten Helfer. Gäste sind Presse, Crew oder Publikum.

- Im Text markierst du Entitäten, Beziehungen und Attribute.
- In Tareks Skizze findest du Regelfehler, etwa zwei direkt verbundene Rauten.
- Du setzt Kardinalitäten 1, c, m, cm und modellierst den Preis zum Buchungszeitpunkt.
- **Papieraufgabe:** Der Drucker gibt dir die Pizzaservice-Angabe aus. Der Timer läuft 30 Minuten. Danach vergleichst du mit der Checkliste.
- **Botengang „Kreide“:** Tareks Stifte sind leer. Juna hat welche im Fundbüro gesehen. Du holst sie dort ab und bringst sie nach Studio 12.

**Gebaut (14.12.2026)** als Fälle 96–105. Abweichungen vom Entwurf: Der Botengang heißt „Leere Marker“ und öffnet nach Fall 96; die Marker findest du per Abfrage in Junas Fundsachenliste. Statt nur der Pizzaservice-Angabe gibt es drei Papierübungen (Raststätte, Pizzaservice, Musikverein). Danach trägst du die wichtigsten Angaben deiner Zeichnung ein und siehst Tareks Lösungsvorschlag statt einer Checkliste. Fall 102 deutet den „falschen“ Preis aus Kapitel XI als Preis zum Buchungszeitpunkt.

### XIII · Vom Bild zur Tabelle — RDM (TP3-49 bis TP3-55)

Tareks fertiges Modell wird zur Datenbank. In der SQL-Werkbank schreibst du die Tabellen nach den Regeln 1 bis 6, mit `fk_`-Präfix. Danach steht in Studio 12 ein Buchungsterminal.

- **Botengang „Der erste Festivalpass“:** Du druckst den ersten Pass aus dem neuen System und bringst ihn Mira. Sie war am ersten Abend die Erste in der Schlange.

**Gebaut (14.12.2026)** als Fälle 106–112. Abweichungen vom Entwurf: Der Botengang öffnet nach Fall 110 und führt von Juna zum Buchungsterminal in Studio 12 (Abfrage über vier Tabellen), zum Drucker und zu Mira, die am Eingang von Studio 11 wartet. Das Terminal steht ab Fall 106 in Studio 12 und leuchtet ab Fall 110; nach dem Botengang hängt ein Foto des Passes am Whiteboard. Die letzten beiden Fälle schreibst du in Textform statt mit `CREATE TABLE`. Die Raststätte ist eine eigene Variante, weil Ü32 nicht vorlag.

### XIV · Der Katalog — XML und DTD (TP3-01 bis TP3-09)

Hinter dem Fundbüro öffnet sich eine Tür zum Archiv. Ida wartet dort mit der alten Festplatte. Der Katalog-Export öffnet sich nicht, weil ein Tag falsch verschachtelt ist und ein `&` fehlt.

- Du reparierst wohlgeformtes XML, schreibst eine DTD und prüfst gültig gegen wohlgeformt.
- **Botengang „Der Stick“:** Ida braucht einen USB-Stick. Nika hat einen im Technikraum. Danach bringst du die reparierte Datei ins Archiv.

**Gebaut (14.12.2026)** als Fälle 113–121. Hinter dem Fundbüro öffnet sich nach Fall 112 das Archiv. Beim ersten Film fehlt die Maskierung des &. Nach Fall 119 kopiert Nika die reparierte premiere.xml auf den Stick, den du zu Ida zurückbringst. Nach Fall 121 leuchten Katalog und Empfangsanzeige. Die Übungen zu Ü17–Ü20 samt Toprast sind eigene Varianten. Die Prüfung läuft als lokale Simulation ohne Oracle. Der Ausblick führt gemäß Bauanleitung zu Kapitel XV „Sams App“. Die weitere Reihenfolge wird beim Zusammenführen angepasst.

### XV · Sams App — JSON (TP3-10 bis TP3-14)

Zuhause sitzt Sam am Küchentisch. Die Festival-App stürzt ab, weil im JSON ein Komma zu viel steht und Schlüssel in einfachen Anführungszeichen stehen. Du reparierst die Datei und entscheidest, ob Vorstellungen in Filmen stecken oder auf sie verweisen.

- **Botengang „Ein Ticket für Sam“:** Sam will zur Eröffnung. Juna gibt dir ein Ticket, wenn die App läuft. Du bringst es nach Hause. Am nächsten Abend steht Sam in der Schlange vor Studio 11.

**Gebaut (14.12.2026)** als Kapitel XV, Fälle 122–126. Abweichungen vom Entwurf: JSON kommt vor XPath, wie in der TP3-Nummerierung. Sam sitzt ab Kapitelbeginn zu Hause an einem Klapptisch mit Laptop. Der Botengang öffnet nach Fall 124: Sam fragt nach einem Platz, Juna lässt dich die freien Plätze der Eröffnung ausrechnen (Saal über Film, minus verkaufte Tickets) und gibt dir das Ticket. Fall 125 spielt am Markt an Aris Kassenlaptop. Die Übung ist eine eigene Variante.

### XVI · Pfade durch den Katalog — XPath, XQuery, Oracle-XML (TP3-15 bis TP3-23)

Im Katalog stecken dreißig Jahre Programm. Mit XPath findest du alle Filme mit Überlänge. Mit FLWOR zählst du Vorstellungen pro Saal. Mit XMLELEMENT und XMLAGG erzeugt die Oracle-Werkbank die Presseliste als XML.

- **Botengang „Pressemappe“:** Du druckst die Presseliste, Juna unterschreibt, und Tarek legt sie in Studio 12 aus.

**Gebaut (14.12.2026)** als Fälle 127–135 nach Sams App. Die lokale Simulation wertet eigene Ausdrücke auf zwei Fassungen jeder Datei aus. Die vier Kursübungen sind eigene Varianten. Für die Oracle-Druckprobe wählst du Typ und Ausdrücke aus. Nach Fall 131 erstellst du die Einlassliste selbst mit einem SQL-Join. Die unterschriebene Mappe bleibt neben dem Terminal in Studio 12. Nach Fall 135 startet am Empfang der Vorverkauf und Nika meldet den Leitungsabbruch.

### XVII · Wenn das Netz reißt — NoSQL, CAP, BASE (TP3-24 bis TP3-30)

Der Vorverkauf startet und die Server kippen. Diesmal hat Nika gespiegelt, wie nach der Funkstille versprochen. Dann reißt die Leitung zu Studio 12. Du entscheidest: Verkauft Studio 12 weiter (verfügbar) oder wartet es (konsistent)? Beide Wege haben Folgen, die du am nächsten Morgen siehst.

- MapReduce als Sortierspiel: Du zählst Wörter auf hundert Feedbackkarten, erst sortiert, dann zusammengezählt.
- **Botengang „Zweiter Schrank“:** Ein neuer Serverschrank kommt auf den Kinoplatz. Du holst Ari zum Unterschreiben vom Markt. Danach steht im Technikraum ein zweiter Schrank.

**Gebaut (14.12.2026)** als Kapitel XVII, Fälle 136–142. Abweichungen vom Entwurf: Die Entscheidung bei der Leitungsstörung ist eine Verständnisfrage mit Folge im Abschlusstext (drei Plätze doppelt verkauft), danach suchst du die Doppelverkäufe per SQL. Der zweite Schrank kommt nach Studio 12 als Spiegel: Nika schickt dich ans Terminal in Studio 12, wo du Bestellung und Lieferung mit MINUS vergleichst. Ari unterschreibt an der Kasse in Studio 11, Tarek schließt den Schrank an. Danach steht in Studio 12 links unten der Schrank „Spiegel“.

### XVIII · Messwerte — MongoDB, InfluxDB, TIG (TP3-31 bis TP3-38)

Das Feedback der Gäste landet als Dokumente in einer Datenbank. Im Kühlraum am Markt werden Hannes Äpfel zu warm. Ein Sensor schickt Temperaturen im Line Protocol, und im Technikraum hängt danach ein neuer Monitor mit Kurven.

- **Botengang „Der Sensor“:** Nika gibt dir den Sensor, du bringst ihn zu Hanne. Danach fragst du am Monitor ab, ob der Kühlraum die Nacht übersteht.

**Gebaut (14.12.2026)** als Fälle 143–150. Abweichungen vom Entwurf: Der Monitor steht auf einem Ständer neben Nikas Platz statt an der Wand, weil die Wand über den Serverschränken nicht erreichbar ist. Er steht ab Fall 145 dort und zeigt Kurven nach dem Botengang oder nach dem Kapitel. Der Botengang öffnet nach Fall 145 und führt von Nika zu Hanne, zum Monitor (InfluxQL-Abfrage), zum Drucker und mit der Kurve zurück zu Hanne. Der Sensor am Kühlraum wird nur erzählt, nicht gezeichnet. Fall 145 nutzt die JSON-Aufgabe aus Kapitel XV für das eingebettete Dokument. MongoDB und InfluxDB sind Simulationen im Browser. Die Übung (Fall 150) ist eine eigene Variante.

### XIX · Eröffnung — die zweite Generalprobe (TP3-65 bis TP3-67)

Wie in Kapitel 10, aber gemischt: SQL, ERM auf Papier, Normalformen und XML unter Zeitdruck. Danach eröffnet das Festival. Sam, Mira, Hanne und Tarek stehen in der Schlange, Ida fährt das Licht herunter. Erst jetzt läuft der richtige Abspann.

**Gebaut (15.12.2026)** als Fälle 151–153. Fall 151 ist der zweite Merkzettel aus dem Kopf, Fall 152 das Toprast-ERM in dreißig Minuten auf Papier mit einer Folgefrage zu den Posten, Fall 153 die Generalprobe ohne Hilfen: SQL mit LEFT JOIN, Saal und Saalwart als ERM, Schlüssel aus FDs und eine kaputte XML-Datei gegen eine DTD. Nach dem letzten Fall läuft der Abspann „Die Eröffnung · Akt III abgeschlossen“, im Falljournal jederzeit wieder abrufbar.

## Räume, die sich verändern

- **Studio 11:** Schild „FESTIVAL“ über dem Empfang (XI), zweiter Serverschrank (XVII), Monitor mit Kurven im Technikraum (XVIII).
- **Studio 12:** Whiteboard mit Tareks Modell (XII), Buchungsterminal (XIII), Pressemappe auf dem Tisch (XVI).
- **Westflügel:** Hinter dem Fundbüro öffnet sich die Tür zum Archiv (XIV).
- **Markt:** neue Preistafel am Obststand (XI), Sensor am Kühlraum (XVIII).
- **Zuhause:** Sams Schreibtisch mit Laptop ab Kapitel XIV.

## Botengänge für die TP2-Kapitel

Damit die Welt schon vorher zusammenhängt, bekommt jedes TP2-Kapitel ein bis zwei Botengänge um vorhandene Fälle. Die Fälle bleiben, nur die Übergabe wird ein echter Weg.

| Kapitel | Botengang           | Weg                                                                     |
| ------- | ------------------- | ----------------------------------------------------------------------- |
| I       | Funkstille (gebaut) | Nika → Drucker → Tarek → Obststand → Tarek                              |
| II      | Die Absperrung      | Ausdruck der Zählung von Studio 11 zum Markt, Ari leiht eine Absperrung |
| III     | Ida sucht ihr Fach  | Funkliste drucken, ins Archiv-Regal im Westflügel legen                 |
| IV      | Leere Fächer        | Rückgabeschein an Tarek, Tarek gibt ein Funkgerät zurück an Nika        |
| V       | Bauplan aus Papier  | CREATE-Skript drucken, Milo zeichnet es ab                              |
| VI      | Umzugskarton        | Karton aus Studio 12 nach Hause tragen, dort die Hausaufgabe            |
| VII     | Hinter Glas         | Index-Liste an Nika, Kaffee von Ari als Dank                            |
| VIII    | Der Engpass         | Transaktionsprotokoll drucken, Juna bestätigt am Empfang                |
| IX      | Ein letzter Platz   | Sitzplan zu Ida ans Lichtpult                                           |
| X       | Premiere            | Miras Karte vom Empfang an die Pinnwand                                 |

## Offene Fragen an dich

1. Passt der Name „Festivalwoche“ für den neuen Akt? („Das Archiv“ ist schon der Titel von Fall 37.)
2. Sam als Mitbewohner zu Hause, oder lieber ein Freund, der dich besucht?
3. Sollen TP2-Botengänge Pflicht sein oder freiwillig wie jetzt die Funkstille?
