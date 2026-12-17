# Nachtschicht

Öffne im Hauptordner [Nachtschicht starten.html](<../Nachtschicht starten.html>) mit einem Doppelklick. Die Datei öffnet die [Spielversion](../dist/index.html) in deinem Standardbrowser. Lass den Ordner dist an seinem Platz. Das Spiel läuft offline, die externen Lernlinks benötigen Internet. Für die SQL-Eingabe empfiehlt sich eine Tastatur.

## Die Karte mit dem Knick

Vor jedem Hauptfall erlebst du eine kurze Szene. Klicke ins Gespräch oder drücke die Leertaste, bis dir jemand den Auftrag gibt. Nach der Übergabe erfährst du, was sich verändert hat und wer dich als Nächstes braucht. Unter **Zahnrad (Einstellungen) → Falljournal → Schichtbuch lesen** kannst du abgeschlossene Fälle nachlesen und die bisherigen Gespräche anhören. Das [Storybook](STORYBOOK.md) enthält Spoiler. Die Kampagne umfasst 19 Kapitel mit 153 Fällen. Nach der Premiere geht es mit Akt III „Festivalwoche“ weiter.

## Ton und Regen

Nach dem ersten Klick oder Tastendruck hörst du den Regen und ruhige Hintergrundmusik. Auf dem Kinoplatz klingt der Regen deutlicher als hinter den Fenstern. Beim Arbeiten im SQL-Editor wird die Musik leiser. Wenn du im Betriebssystem reduzierte Bewegung eingestellt hast, bleibt das Regenbild ruhig.

Öffne die **Einstellungen** über das Zahnrad oben rechts. Ton & Musik stehen dort direkt, oder du nutzt im SQL-Editor **Ton**. Musik, Stimmen, Regen und Effekte haben je einen Regler. Das Lautsprecher-Symbol schaltet alles stumm, **Zurücksetzen** stellt die Standardwerte wieder her. Der Schalter **Vorgeschichte bei Quests automatisch vorlesen** liest beim Öffnen eines Hauptfalls die Geschichte bisher vor, außer du hast dieselben Aufnahmen gerade im Gespräch bis zum Ende gehört. Den Musikstil wählst du im SQL-Editor unter **Ton**. Der Browser speichert diese Einstellungen unabhängig vom Spielstand. Beim Wechsel in einen anderen Tab pausiert der Spielton.

Im Gespräch stehen die Antworten untereinander. Mit W/S oder den Pfeiltasten wählst du, Leertaste oder Enter bestätigt. Im Vollbild schließt Esc nur das offene Fenster (in Chrome und Edge). Ohne offenes Fenster öffnet Esc die Einstellungen. Das Vollbild beendest du dort mit **Vollbild verlassen** oder indem du Esc gedrückt hältst. Firefox und Safari beenden das Vollbild weiterhin mit Esc.

**Ruhig** spielt langsame Akkorde bei 64 BPM. **Lo-Fi** ergänzt dazu Bass und einen lockeren Beat bei 76 bis 84 BPM. Beide Varianten laufen offline und wechseln nach jeweils etwa zwei bis zweieinhalb Minuten zum nächsten von drei Stücken. Schritte wechseln zwischen linkem und rechtem Fuß und variieren bei jedem Auftritt.

Unter „Spotify separat öffnen“ findest du zwei externe Playlists. Die Links benötigen Internet und setzen die Spielmusik auf null. Starte die Wiedergabe in Spotify und kehre ins Spiel zurück. Regen und Schritte bleiben erhalten. Zum Zurückwechseln pausiere Spotify und wähle wieder einen Spielmusikstil.

Draußen auf dem Kinoplatz läuft [AMB Rain Loop 2 von Kresiek The Furry](https://opengameart.org/content/amb-rain-loop-2) (CC0). Das Spiel nutzt einen gefilterten Ausschnitt von 7:28 bis 9:56 mit vier Sekunden Überblendung. In allen Räumen läuft [Rain and Thunder Loop von DoKashiteru](https://opengameart.org/content/rain-and-thunder-loop), lizenziert unter [CC-BY 3.0](https://creativecommons.org/licenses/by/3.0/), als MP3 kodiert und mit 1,5 Sekunden Überblendung geloopt. Beim Wechsel zwischen drinnen und draußen blendet das Spiel die beiden Aufnahmen ineinander.

Klicke auf den Lautsprecher im Gespräch, bei der Aufgabe oder bei der Übergabe. Ein zweiter Klick stoppt die Wiedergabe. Die [Aufnahmen](VORLESEN.md) liegen in `dist/voices` und funktionieren offline. Unter **Ton & Musik → Stimmen** regelst du ihre Lautstärke.

## Stadt und Fähigkeiten

Unten links öffnest du die Karte mit deinem Standort. Es gibt keine Schnellreise. Mit WASD oder den Pfeiltasten läufst du frei. Klickst du gezielt eine Figur, eine Tür oder ein Objekt an, geht deine Figur dorthin. Ein Klick auf freien Boden bleibt ohne Wirkung. E funktioniert in Reichweite. Das gelbe Ausrufezeichen zeigt die nächste Hauptmission. Blaue Sterne zeigen Nebenaufträge. Hat ein Gebäude beides, siehst du draußen das Ausrufezeichen. Die Hauptfälle verteilen sich auf Studio 11, Markt, Zuhause und Studio 12. Der Kinoplatz verbindet die Orte. Am unteren Rand siehst du das aktuelle Thema und das nächste Ziel.

### Drei Währungen

| Währung | Woher | Wofür |
|---|---|---|
| XP | Hauptfälle (100, ab Kapitel 3 110) und Nebenmissionen (20 + 2 × Kapitel) innerhalb der Zeit | Level |
| ◆ Wissenspunkte (WP) | 1 sicher pro Hauptfall, 25 % Chance pro Nebenmission, +2 für ein verblasstes Thema | Lohnende Skills |
| Münzen | 50 pro Fallteil, 30 pro Nebenmission, +10 Zeitbonus | Skills, Hinweise, Kaffee, Ortsausbau, Kleiderschrank |

Der Aufstieg von Level L zum nächsten Level kostet 105 + 1,2 · L XP, gerundet auf fünf XP. Für die ersten 86 Level bis zur Premiere sind rund 30 Stunden eingeplant. Etwa 20 Stunden entfallen auf die Hauptgeschichte, gut 9 Stunden auf die nötigen Nebenmissionen (mindestens eine pro Level). Mit allen 321 Nebenmissionen bis zur Premiere sind es rund 45 Stunden. Wer die Musterlösung kauft, bekommt für diese Aufgabe keine WP.

### Zeit und Energie

Jede Aufgabe hat ein festes Zeitlimit: 30 Sekunden plus 2 Sekunden pro Wort der Musterlösung, multipliziert mit einem Kapitelfaktor von ×4 in Kapitel 1 bis ×1,4 in Kapitel 10. Kapitel 11 bringt neuen Stoff und beginnt deshalb wieder beim Faktor von Kapitel 4 (×2,6). Aufgaben zu Hülle und Schlüsseln haben als Grundzeit 60 Sekunden plus 15 Sekunden pro Abhängigkeit. Alte Themen behalten ihren großzügigen Faktor. Mit mindestens 20 % Restzeit gibt es einen Zeitbonus. Über der Zeit löst du die Aufgabe trotzdem und bekommst Münzen, aber keine XP. Die Prüfung bleibt bei 45 Minuten ohne Skills.

Der gelbe Balken oben links im Spielfeld zeigt deine Energie. Zeige mit der Maus darauf, um zu erfahren, wie ausgeruht die Figur ist. Ein Klick erklärt, wie du wieder Energie bekommst. Energie sinkt beim Spielen um eine Minute pro Minute, beim Gehen etwas schneller. Ein neuer Auftrag kostet eine Minute, ein Gespräch eine halbe. Du startest mit 30 Minuten, Kondition I–IV erhöht das bis 90. Bei 0 nimmst du keine neuen Aufträge an und gehst langsamer, ein begonnener Auftrag lässt sich aber beenden. Zuhause füllt das Bett die Energie in 5 Minuten echter Zeit auf, auch bei geschlossenem Spiel. Wer früher aufsteht, bekommt einen Teil. In Studio 11 gibt es nach dem Skill Kaffee: 15 Münzen für 10 bis 20 Minuten, 2 bis 4 Tassen pro Schlaf.

### Skilltree

Die Raute oben rechts öffnet den gemeinsamen Skilltree. Unter **Skills** findest du die sechs Bereiche Energie, Zeit, Bewegung, Editor, Hilfe und Ertrag. Unter **Orte** kannst du Zuhause, Markt und Studio 12 ausbauen. Unter **Crew** schaltest du neue Rollen frei und wechselst die Figur. Im Baum startest du in der Mitte. Skills über deinem Level zeigen nur ihren Namen und das nötige Level. Ganz herausgezoomt siehst du den kompletten Baum. Ziehe die Ansicht mit der Maus oder einem Finger. Mit Mausrad, zwei Fingern oder + und − zoomst du. Die Prozentanzeige zeigt den vollständigen Baum. Mit „Mitte“ kehrst du zum Startpunkt zurück. Ein Klick hält den Hinweis am Symbol offen. Darin führen Pfeile zur Voraussetzung und zu den folgenden Verbesserungen.

Jeder Knoten hat ein Mindestlevel und kostet WP, Münzen oder beides. Zeige auf ein Symbol oder tippe es an, um Kosten und Wirkung zu sehen. Zum Kaufen wählst du den Knoten und dann **einsetzen**.

- **Zeit:** +20 % pro Zeitpolster (bis ×2), Flow (Uhr läuft beim Tippen langsamer), Zeitstopp und Tempo-Serie.
- **Bewegung:** Die Figur startet mit 80 % Tempo. Laufschuhe, Sprint (Shift), Ausdauer, Leichtfüßig und Siebenmeilen.
- **Editor:** Tab ergänzt das angefangene Wort, zuerst Tabellennamen, dann Spalten, zuletzt die Schlüsselwörter, die du schon in Hauptfällen benutzt hast. Ein nächstes Wort schlägt Tab nie vor.
- **Hilfe:** Hinweise sind zuerst gesperrt. Danach kostet jede Stufe Münzen: Denkfrage 10, Schema 20, Beispiel 40, Musterlösung 80 (erst nach einem eigenen Versuch). Rabatt- und Gutscheinskills machen sie günstiger. Das Handy mit Herrn Kern erlaubt 1, 3, 5 oder 8 Nachrichten pro Aufgabe. „Kurz erklärt“, Schema & Daten, SQL-Lexikon und Nachschlagen bleiben immer frei.
- **Ertrag:** höhere WP-Chance bis 100 %, Überlauf, mehr Münzen und mehr XP.
- **Energie** erhöht deine Ausdauer und schaltet Kaffee und Espresso frei.

In der Prüfung sind alle Werkzeuge ausgeschaltet.

### Wiederholen

**★ Legende** erklärt die Symbole und Belohnungen. Klicke vor Ort auf einen blauen Stern oder drücke in der Nähe E. Erst mit **Ich helfe dir** beginnt die Aufgabe. Unter **Andere Aufgabe** wählst du ein älteres Thema am selben Ort. Du kannst auch über die Karte nachsehen, welche Themen es wo gibt. Auf dem Kinoplatz führen die gestreiften Stände in die Markthalle. An der Kasse gibt es die Fälle und Übungen zum Markt, links Rollenaufträge und rechts SELECT-Training.

Jede Nebenmission, jeder Rollenauftrag und jedes SELECT-Training geht vor Ort nur einmal. Ist an einem Ort alles erledigt, verschwindet dort der blaue Stern. Am Foodtruck „Nachschlag“ auf dem Kinoplatz wiederholst du Erledigtes und frischst verblasste Themen auf, mit denselben Belohnungen.

Nach einer gelösten Aufgabe öffnet sich kein Fenster. XP, Münzen und Wissenspunkte steigen über dem Kopf der Figur auf, die Geschichte geht im Dialogfenster weiter. Beim Levelaufstieg läuft ein kurzer Lichtstreifen über das Bild, dazu spielt eine Fanfare.

Zu jedem abgeschlossenen Fall gibt es zwei neue Aufträge und die einzelnen Schritte des Falls als Übung. Bei 13 Fällen zeigt dir zusätzlich eine Kollegin oder ein Kollege eine fehlerhafte Abfrage (✉), die du reparierst. Gelöste Themen verblassen nach 1, 3, 7, 14 und 30 Kalendertagen (◌). Eine Nebenmission zu einem verblassten Thema bringt +2 WP.

Unten rechts wechselst du zwischen freigeschalteten Rollen. Fragezeichen führen zu den Voraussetzungen im Skilltree. Der Lernfortschritt und die Werkzeuge bleiben beim Wechsel erhalten. Die Hauptgeschichte hat eine feste Reihenfolge. Die Rolle bestimmt die zusätzlichen Rollenaufträge. Diese bringen Münzen und Rollenstufen.

| Rolle | Schwerpunkt | Freischaltung |
|---|---|---|
| Elias | Spalten und Filter | Von Beginn an |
| Juna | Summen und Gruppen | Level 13 · 6 WP + 150 Münzen |
| Nika | Tabellen verbinden | Level 21 · 10 WP + 300 Münzen |
| Milo | Unterabfragen | Level 33 · 14 WP + 500 Münzen |

Unter **Orte ausbauen** kaufst du pro Ort nach einer, zwei und drei gelösten Runden Verbesserungen für 100, 200 und 300 Münzen. Zuhause steht ein Kleiderschrank mit Jacken, Kopfbedeckungen und Haustieren für Münzen. Sie ändern nur das Aussehen.

Alte Spielstände werden einmalig umgerechnet: Gekaufte Skills werden erstattet (bisherige WP und Skillpreise ×2 als Münzen), WP neu aus gelösten Fällen berechnet. Rollen bleiben erhalten.

Über „Handy · Herr Kern“ in einer Aufgabe kannst du Fragen schreiben, sobald das Handy im Skilltree freigeschaltet ist. Herr Kern antwortet offline anhand vorbereiteter Erklärungen, Schlüsselwörter und einfacher Prüfungen deines Entwurfs. Bei Verständnisproblemen nutze „Wie fange ich an?“ und anschließend „Beispiel“. Der Chat ist Teil des Spiels und keine Verbindung zu einer echten Person oder einem KI-Dienst. Er zählt in der Kampagne als Hilfe und bleibt während der Prüfung geschlossen.

## Erster Abend

1. Klicke auf Juna unter dem gelben Ausrufezeichen oder klicke unten im Spielfeld auf **Mission 1 – Ein Ticket im Regen**. Mit WASD oder den Pfeiltasten gehst du durchs Büro. E spricht eine Figur in Reichweite an. Mit Esc kehrst du zurück.
2. Übernimm das Ticket. Lies „Kurz erklärt“ und öffne bei Bedarf die Tabelle unter „Schema & Daten“. Jede Zeile ist eine Buchung. Die erste Suche dreht sich um die Nummer 417.
3. Probiere deine Abfrage mit Strg + Enter aus. Erst „Abgeben“ schließt einen Schritt ab. Jeder Lauf startet auf einer neuen Übungskopie. Schicke zusammengehörige Änderungen in einem Skript mit Semikolons ab.
4. Über „Hinweis“ bekommst du eine Denkfrage, dann einen konkreteren Tipp und ein Beispiel. Nach einem eigenen Versuch kannst du zusätzlich die Musterlösung öffnen. Das Falljournal erlaubt Wiederholungen ohne erneute XP. Über „Nachschlagen“ öffnest du den zugehörigen Artikel. Im SQL-Lexikon kannst du in den Artikeln zu allen 153 Fällen suchen. Die 39 externen Angebote sind jeweils kurz beschrieben. Beim Schließen kehrst du zu deinem Entwurf zurück.
5. Folge dem Teppich links vom Empfang ins Fundbüro oder klicke auf das Schild. An der Theke startest du eine Spurensuche. An der Pinnwand in Studio 11 hängen Zettel der Crew, die mit der Geschichte wechseln. Auch außerhalb einer Suche reagieren das Sofa, der Wasserspender, beide Serverschränke, die Koffer und die Paketregale auf einen Klick oder E in der Nähe. In der Krimskrams-Kiste im Fundbüro stecken zwölf Fundstücke. Achte auf funkelnde Stellen. Am Automaten in der Lounge findest du sechs Spiele. Jedes Kapitel öffnet zwei Stufen pro Spiel. Löse mindestens eine der beiden Stufen in einem beliebigen Spiel, um die zugehörige Filmszene beim Kaffee zu sehen. Der Abschluss der Hauptgeschichte ist unabhängig davon.
6. Nach dem ersten Fall bittet Nika um Hilfe: Die Server sind ausgefallen. Der Botengang „Funkstille“ führt mit einem Ausdruck vom Drucker im Technikraum zu Tarek in Studio 12, weiter zu Hanne am Obststand im Markt und zurück. Das grüne ✉ auf Karte, Türen und Figuren zeigt den nächsten Halt. Oben links steht das aktuelle Ziel, die Tasche neben der Fußleiste zeigt, was du trägst. Die Abfragen unterwegs werden wie Missionen geprüft. Am Ende gibt es einmalig 80 Münzen und einen Wissenspunkt.
7. Nach der Premiere (Fall 86) beginnt Akt III „Festivalwoche“. Kapitel XI „Die doppelte Kasse“ (Fälle 87–95) behandelt Anomalien, Integrität, funktionale Abhängigkeiten, Schlüsselkandidaten, Normalformen bis BCNF und Relationenalgebra. Hüllen und Schlüssel schreibst du als Mengen wie `{gast, film}`, die Zerlegung baust du mit `CREATE TABLE`. Nach Fall 91 bittet Hanne um eine neue Preistafel (Botengang „Die neue Tafel“). Kapitel XII „Das Whiteboard“ (Fälle 96–105) behandelt das ERM nach Chen: Begriffe aus einer Angabe zuordnen, Kursnotation, Kardinalitäten 1, c, m und cm, Regelfehler in Tareks Skizze, Beziehungsattribute, rekursive und ternäre Beziehungen, Generalisierung und historische Daten. Zuordnungen wählst du Zeile für Zeile aus, die Abgabe nennt die erste Zeile, die noch nicht stimmt. Drei Papierübungen (eigene Varianten von Toprast, Pizzaservice und Musikverein) zeichnest du auf Papier mit festem Zeitlimit, danach zeigt das Spiel Tareks Lösungsvorschlag. Nach Fall 96 schickt Tarek dich ins Fundbüro (Botengang „Leere Marker“). Kapitel XIII „Vom Bild zur Tabelle“ (Fälle 106–112) überführt Tareks Modell in Tabellen: Regeln 1, 3, 4, 5 und 6 baust du mit `CREATE TABLE` und `fk_`-Spalten, danach schreibst du Schemas in Textform wie `Film (_titel_, dauer, #saal)` mit dem Primärschlüssel zwischen Unterstrichen und `#` vor Fremdschlüsseln. Die Abgabe vergleicht Tabellen, Schlüssel und Verweise und nennt den ersten Fehler. Die Raststätte als Tabellen ist eine eigene Variante. Nach Fall 110 druckst du am neuen Buchungsterminal in Studio 12 Miras Festivalpass (Botengang „Der erste Festivalpass“).
8. In Kapitel XIV „Der Katalog“ (Fälle 113–121) reparierst du Idas Filmarchiv. Du schreibst XML aus Tabellen, prüfst die Wohlgeformtheit und erstellst DTDs für Filmkarten und das Programm. Nach Fall 119 führt dich „Der Stick“ von Ida hinter dem Fundbüro zu Nika im Technikraum und mit der reparierten `premiere.xml` zurück. Nach Fall 121 leuchtet der Katalog.
9. In Kapitel XV „Sams App“ (Fälle 122–126) bleibt Sams Bildschirm weiß. Schreibe die Filmliste als JSON, setze `null` für einen fehlenden Saal und probiere aus, wie du Vorstellungen in einen Film einbettest oder auf ihn verweist. Nach Fall 124 holst du im Botengang „Ein Ticket für Sam“ die Eintrittskarte bei Juna ab und bringst sie Sam nach Hause.
10. In Kapitel XVI „Pfade durch den Katalog“ (Fälle 127–135) durchsuchst du Idas Filme mit XPath und zählst mit XQuery die Vorstellungen pro Saal. Finde zehn Pfade in `company.xml`, bestimme die Teamgrößen und berechne die Toprast-Umsätze. Nach Fall 131 kannst du für die „Pressemappe“ Namen und Ausweise per SQL zusammenführen. Hole den Ausdruck im Technikraum ab, lass Juna unterschreiben und bring die Mappe zu Tarek in Studio 12.
11. In Kapitel XVII „Wenn das Netz reißt“ (Fälle 136–142) fällt mitten im Vorverkauf die Leitung zu Studio 12 aus. Darf Tarek weiterverkaufen? Du prüfst, was CAP und BASE für die beiden Kassen bedeuten, und vergleichst Fragmentierung und Replikation in verteilten Datenbanken. Nach Fall 138 startet „Zweiter Schrank“. Vergleiche am Terminal Bestellung und Lieferung mit `MINUS`, lass Ari den Lieferschein unterschreiben und bring ihn zu Tarek. Anschließend zählst du mit MapReduce Wörter auf Feedbackkarten.
12. In Kapitel XVIII „Messwerte“ (Fälle 143–150) speicherst, filterst und änderst du das Gästefeedback in der MongoDB-Simulation. Nach Fall 145 bringst du im Botengang „Der Sensor“ (`sensor`) Nikas Temperaturfühler zu Hanne am Obststand. Wie warm wurde es nach Mitternacht im Kühlraum? In der InfluxDB-Simulation schreibst du Messwerte im Line Protocol und fragst sie mit InfluxQL ab. Bring Hanne den Ausdruck vom Monitor im Technikraum.
13. Kapitel XIX „Die Eröffnung“ (Fälle 151–153) ist die Abschlussprüfung von Akt III. Schreibe den zweiten Merkzettel aus dem Kopf und vergleiche deine Erklärungen nach dem Stichwortcheck selbst. Für das Toprast-Modell hast du 30 Minuten auf Papier. Trage anschließend die Kardinalitäten und die Zuordnung des Attributs „Menge“ ein und vergleiche deine Zeichnung mit Tareks Vorschlag. In der Generalprobe löst du unter Zeitdruck je eine Aufgabe zu SQL, ERM, Normalformen und XML ohne Hilfen. Nach Fall 153 öffnet Juna die Türen. Den Abspann „Akt III abgeschlossen“ kannst du über **Falljournal → Abspann Akt III** erneut ansehen.

In Akt III sind alle Hauptfälle, Botengänge und der Abspann vertont. Einige Nebenaufgaben, Bitten und Lerntipps erscheinen nur als Text.

Wenn der Browser den Speicher blockiert oder ein Spielstand nicht gelesen werden kann, erscheint ein Warnhinweis. In dieser Sitzung wird dann nichts gespeichert. Der Spielstand liegt im lokalen Speicher des Browsers. Benutze denselben Browser, dasselbe Profil und denselben Dateipfad. Private Fenster, gelöschte Websitedaten, Verschieben der Datei und ein Wechsel zwischen Datei und HTTP können den Fortschritt unzugänglich machen. Öffne nur eine Spielinstanz gleichzeitig.

## Lernumfang

[Der Lernplan](LERNPLAN.md) bildet die 86 SQL-Punkte aus dem TP2-Block ab. Der Verlauf wird getrennt pro Spieler im Browser geführt. Die leeren Kästchen in der Quelldatei sind eine Vorlage. Ein Haken im Spiel bedeutet, dass die zugeordnete Spielmission bestanden wurde. Die Originalübungsblätter, Demos, Datenbankarchive und Lösungen der Hochschule lagen nicht vor. Flughafen, Toprast, CD-Sammlung, FH und Transaktionsdemos sind eigenständige Übungsvarianten. Die Quellenkürzel verweisen auf die Vorlage. Die 67 Fälle von Akt III decken die 67 Punkte im [TP3-Lernplan](LERNPLAN-TP3.md) ab. Die Fälle 87–95 behandeln TP3-56 bis TP3-64, 96–105 behandeln TP3-39 bis TP3-48 und 106–112 behandeln TP3-49 bis TP3-55.

| Kapitel | Fälle | Lernziele | Datei |
|---|---|---|---|
| XIV · Der Katalog | 113–121 | TP3-01 bis TP3-09 | [act10.js](act10.js) |
| XV · Sams App | 122–126 | TP3-10 bis TP3-14 | [act11.js](act11.js) |
| XVI · Pfade durch den Katalog | 127–135 | TP3-15 bis TP3-23 | [act12.js](act12.js) |
| XVII · Wenn das Netz reißt | 136–142 | TP3-24 bis TP3-30 | [act13.js](act13.js) |
| XVIII · Messwerte | 143–150 | TP3-31 bis TP3-38 | [act-messwerte.js](act-messwerte.js) |
| XIX · Die Eröffnung | 151–153 | TP3-65 bis TP3-67 | [act-eroeffnung.js](act-eroeffnung.js) |

**Selbst entworfene Ersatzübungen** gibt es für Ü17–Ü26, die NoSQL-Vergleichstabelle, die MongoDB-Beispiele und die Toprast-Papieraufgabe im Finale (Ü29). Die Folien F18, F20 bis F24 und die Originaldateien `company.xml`, `toprast_rechnungen_100.xml` und `InfluxDB_Commands.txt` lagen nicht vor. Das Spiel verwendet eine eigene Personalliste, Filmkarten, zwei Toprast-Belege und Messreihen aus Hannes Kühlraum. Auch für Übung_03 und das Krankenhaus-Beispiel gibt es eigene Aufgaben. Die Originaldateien und Folien bleiben im Lernplan separat aufgeführt.

| Kapitel | Fälle | Schritte | Lernzeit in Minuten |
|---|---|---:|---:|
| Der leere Saal | 01–12 | 15 | 150 |
| Überbelegt | 13–20 | 10 | 105 |
| Fehlende Verbindungen | 21–32 | 18 | 210 |
| Die zweite Liste | 33–43 | 26 | 255 |
| Bauplan | 44–52 | 13 | 150 |
| Der Umzug | 53–62 | 12 | 135 |
| Hinter Glas | 63–69 | 9 | 90 |
| Der Engpass | 70–75 | 9 | 75 |
| Ein letzter Platz | 76–83 | 25 | 150 |
| Premiere | 84–86 | 12 | 120 |
| Die doppelte Kasse | 87–95 | 32 | 210 |
| Das Whiteboard | 96–105 | 27 | 180 |
| Vom Bild zur Tabelle | 106–112 | 20 | 105 |
| Der Katalog | 113–121 | 18 | 105 |
| Sams App | 122–126 | 14 | 75 |
| Pfade durch den Katalog | 127–135 | 28 | 165 |
| Wenn das Netz reißt | 136–142 | 16 | 90 |
| Messwerte | 143–150 | 27 | 150 |
| Die Eröffnung | 151–153 | 7 | 90 |
| **Gesamt** | **153** | **338** | **2.610** |

Die Kalkulation für Einsteiger umfasst Lesen, Versuche, Korrekturen und Wiederholungen. Dazu kommen pro Kapitel ungefähr 60 Minuten für zwölf optionale Rätsel und 12 Minuten für Geschichte, Suche und Filmszene. Die geschätzte Lernzeit beträgt damit rund 43½ Stunden, zuzüglich der optionalen Aktivitäten. Besonders bei Rätseln und SQL-Vorkenntnissen variiert die Dauer. In Akt III beeinflusst das Zeitlimit die Belohnung. Für die Prüfung in Fall 85 gelten 45 Minuten. Sie läuft auch bei geschlossenem Fenster weiter. Zum Bestehen müssen alle acht Aufgaben gelöst sein. Nach einer Abgabe gibt es eine Auswertung, Wiederholungen sind möglich.

## Datenbank und Grenzen

**JSON** übst du in einer lokalen Simulation von Sams App. `JSON.parse` prüft die Syntax. [json.js](json.js) vergleicht Werte, Typen und Verschachtelung mit Sams Daten. Die Reihenfolge der Objektschlüssel ist egal. Bei Listen zählt die Reihenfolge, wenn der Auftrag sie vorgibt.

**MongoDB und InfluxDB** sind lokale NoSQL-Simulationen. [mongo.js](mongo.js) unterstützt unter anderem `insertOne`, `find` mit Projektion, `sort` und `limit`, Änderungen mit `$set`, Löschen und Zählen. [influx.js](influx.js) simuliert eine InfluxDB-1.x-Konsole mit Datenbankwahl, Line Protocol und InfluxQL. Je nach Auftrag zählt der Datenbestand nach dem Skript oder das Ergebnis des letzten Befehls. Die Rollen im TIG-Stack übst du am Kühlraum. Telegraf sammelt Messwerte, InfluxDB speichert sie und Grafana zeigt die Kurve. Alle Aufgaben laufen ohne externe Datenbank, Telegraf oder Grafana.

**XPath und XQuery** laufen in einer lokalen Kurssimulation auf dem XML-Prüfer aus Kapitel XIV. Die Datei ist bereits geladen. Unterstützt sind einfache Pfade, `//`, `@`, `..`, Filter mit Vergleichen und Positionen, `text()`, `count()`, `sum()` und eine FLWOR-Schleife mit `for`, `let`, `where`, einem Sortierschlüssel und `return`. Jeder Wert einer Folge erscheint einzeln. Die Abgabe prüft Typ, Wert und Reihenfolge mit zwei Datenständen. Die eigenen Dateien enthalten strukturierte Daten ohne gemischten Inhalt oder Namensräume. Externe Dokumente und XML-Konstruktoren in XQuery sind nicht unterstützt. XMLTYPE, XMLELEMENT und XMLAGG übst du an Auswahlfragen ohne Oracle-Verbindung. Gleiche die Elementnamen, die erwartete Ausgabe und die SQL/XML-Schreibweise mit F20, F21 und Ü22–Ü25 ab.

**XML und DTD** prüft eine lokale Kurssimulation in [xml.js](xml.js). „Ausführen“ prüft die Syntax und gegebenenfalls die Gültigkeit gegen die vorgegebene DTD bzw. die Beispieldatei. „Abgeben“ vergleicht zusätzlich die Daten oder die erlaubten Kindfolgen und Wertlisten. Die Simulation unterstützt ELEMENT, (#PCDATA), Sequenzen, Auswahl, ?, *, + sowie ATTLIST mit Wertliste und #REQUIRED. XML und DTD werden getrennt eingegeben. DOCTYPE, externe Entitäten, gemischte DTD-Inhaltsmodelle und XSD-Validierung gehören nicht zum Prüfumfang.

Die App führt SQL lokal in einem Web Worker mit sql.js (SQLite in WebAssembly) aus. Sie sendet keine Abfragen an einen fremden Server. Sie prüft Ergebnisspalten, Zeilen samt Duplikaten und bei Bedarf Reihenfolge, Tabelleninhalt, Schlüssel, Testeinträge oder View- und Indexstruktur. Aufgaben, die gezielt eine bestimmte Schreibweise üben, prüfen auch die verwendeten Sprachmittel. Zwei feste Datenstände sind kein mathematischer Beweis der Gleichwertigkeit aller Abfragen. Hüllen und Schlüsselkandidaten rechnet das Spiel ohne SQL direkt aus den Abhängigkeiten nach (normal.js).

Der Oracle-Lernmodus unterstützt ausgewählte Konstrukte für die Aufgaben, darunter dual, SYSDATE (06.03.2026 18 Uhr), TO_DATE, TO_CHAR, MONTHS_BETWEEN, ADD_MONTHS, LAST_DAY, MINUS, einfache ANY/ALL-Vergleiche sowie INSERT ALL mit dual. Intern stellt die App Datumswerte als Tage dar. Verwende die im Spiel gezeigten Formatmasken. Typprüfung, Leerstrings, implizite Konvertierung, Großschreibung, NULL-Sortierung, Gruppierungsfehler, skalare Unterabfragen und implizite Commits können von Oracle abweichen. Die Regeländerung in Fall 46 ist eine Syntaxprobe. Ein Trigger bildet die Preisänderung durch eine View nach. Die zwei Sitzungen, Sperren und Wartezyklen sind ein vereinfachtes Modell. Beide Merkzettel haben einen Stichwortcheck und eine Selbstkontrolle.

Die Referenz für echte Oracle-Ausführung ist im Lernplan als P14 verlinkt. Für den fachlichen Abgleich siehe [Datumsberechnung](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/MONTHS_BETWEEN.html), [Views](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-VIEW.html) und [gleichzeitige Zugriffe](https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html). Ein Testlauf auf einem echten Oracle-Server fand hier nicht statt.

## Entwicklung

Mit Node.js 24 im Ordner `projekt` ausführen.

- `npm ci` installiert die im Lockfile festgehaltenen Pakete.
- `npm run build` erzeugt die HTML-Datei und kopiert die Sprachaufnahmen und Lizenztexte nach dist.
- `npm start` baut die Seite und stellt sie unter http://127.0.0.1:4186/ bereit.
- `npm test` prüft Kampagne, Dialektbeispiele, Rätselstufen und Botengänge (chains.test.js).
- `npm run test:audio` prüft die Tonausgabe, die Regler, das Speichern und die Regenanimation in Chrome und Playwright-Firefox.
- `npm run browser` baut neu und spielt in separaten temporären Chrome-Profilen. Die Testskripte verwenden die auf diesem Windows-PC vorhandene Chrome-Installation.

[PHASEN.md](PHASEN.md) dokumentiert den Stand. campaign.js bündelt die Lerninhalte, engine.js prüft die SQL-Eingaben, office.js zeichnet die Pixelwelt, game.js verwaltet die Schicht. breaks.js und hunt.js enthalten die optionalen Aktivitäten. chains.js beschreibt die Botengänge, courier.js zeigt sie im Spiel. Der Plan für TP3 steht in [LERNPLAN-TP3.md](LERNPLAN-TP3.md) und [STORY-TP3.md](STORY-TP3.md). Die Spielfiguren und Räume werden aus Formen und selbst entworfenen Pixelrastern gezeichnet.


### Startdateien prüfen

Die Build-Vorlage heißt game.template. Nur diese Vorlage enthält Platzhalter. `Nachtschicht starten.html` im Hauptordner führt zur fertigen Spielversion unter dist/index.html. So landen lokale Dateiaufrufe beim selben Spielstand im jeweiligen Browserprofil.

- npm run browser prüft in Chrome beide Einstiegspunkte, beschädigte und blockierte Speicherung sowie den vollständigen Spielablauf.
- npm run firefox prüft die Einstiegspunkte und die gesamte Kampagne in Playwright-Firefox. Der Testbrowser wird bei Bedarf mit npx playwright install firefox eingerichtet.
