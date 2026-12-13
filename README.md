# Nachtschicht · Studio 11

Öffne [index.html](index.html) oder [shell.html](shell.html) in einem aktuellen Desktop-Browser. Beide Startdateien öffnen dieselbe [Spielversion](dist/index.html). Lass den Ordner dist an seinem Platz. Das Spiel läuft offline, die externen Lernlinks benötigen Internet. Für die SQL-Eingabe empfiehlt sich eine Tastatur.

## Die Karte mit dem Knick

Vor jedem Hauptfall erlebst du eine kurze Szene. Klicke ins Gespräch oder drücke die Leertaste, bis dir jemand den Auftrag gibt. Nach der Übergabe erfährst du, was sich verändert hat und wer dich als Nächstes braucht. Unter **☰ → Falljournal → Schichtbuch lesen** kannst du abgeschlossene Fälle nachlesen und die bisherigen Gespräche anhören. Das vollständige [Storybook](STORYBOOK.md) enthält Spoiler zu allen zehn Kapiteln.

## Ton und Regen

Nach dem ersten Klick oder Tastendruck hörst du den Regen und ruhige Hintergrundmusik. Auf dem Kinoplatz klingt der Regen deutlicher als hinter den Fenstern. Beim Arbeiten im SQL-Editor wird die Musik leiser. Wenn du im Betriebssystem reduzierte Bewegung eingestellt hast, bleibt das Regenbild ruhig.

Öffne **☰ → Ton & Musik** oder im SQL-Editor **Ton**. Du kannst Musik, Regen und Effekte getrennt regeln, „Nur Regen“ wählen oder alles stummschalten. Der Browser speichert diese Einstellungen unabhängig vom Spielstand. Beim Wechsel in einen anderen Tab pausiert der Spielton.

**Ruhig** spielt langsame Akkorde bei 64 BPM. **Lo-Fi** ergänzt dazu Bass und einen lockeren Beat bei 76 bis 84 BPM. Beide Varianten laufen offline und wechseln nach jeweils etwa zwei bis zweieinhalb Minuten zum nächsten von drei Stücken. Schritte wechseln zwischen linkem und rechtem Fuß und variieren bei jedem Auftritt.

Unter „Spotify separat öffnen“ findest du zwei externe Playlists. Die Links benötigen Internet und setzen die Spielmusik auf null. Starte die Wiedergabe in Spotify und kehre ins Spiel zurück. Regen und Schritte bleiben erhalten. Zum Zurückwechseln pausiere Spotify und wähle wieder einen Spielmusikstil.

Der Regen stammt aus [AMB Rain Loop 2 von Kresiek The Furry](https://opengameart.org/content/amb-rain-loop-2) (CC0). Das Spiel nutzt einen gefilterten Ausschnitt von 7:28 bis 9:56 mit vier Sekunden Überblendung.

Klicke auf den Lautsprecher im Gespräch, bei der Aufgabe oder bei der Übergabe. Ein zweiter Klick stoppt die Wiedergabe. Die [Aufnahmen](VORLESEN.md) liegen in `dist/voices` und funktionieren offline. Unter **Ton & Musik → Stimmen** regelst du ihre Lautstärke.

## Stadt und Fähigkeiten

Unten links öffnest du die Karte mit deinem Standort. Es gibt keine Schnellreise. Mit WASD oder den Pfeiltasten läufst du frei. Klickst du gezielt eine Figur, eine Tür oder ein Objekt an, geht deine Figur dorthin. Ein Klick auf freien Boden bleibt ohne Wirkung. E funktioniert in Reichweite. Das gelbe Ausrufezeichen zeigt die nächste Hauptmission. Blaue Sterne zeigen Nebenaufträge. Hat ein Gebäude beides, siehst du draußen das Ausrufezeichen. Die Hauptfälle verteilen sich auf Studio 11, Markt, Zuhause und Studio 12. Der Kinoplatz verbindet die Orte. Am unteren Rand siehst du das aktuelle Thema und das nächste Ziel.

### Drei Währungen

| Währung | Woher | Wofür |
|---|---|---|
| XP | Hauptfälle (100, ab Kapitel 3 110) und Nebenmissionen (20 + 2 × Kapitel) innerhalb der Zeit | Level |
| ◆ Wissenspunkte (WP) | 1 sicher pro Hauptfall, 25 % Chance pro Nebenmission, +2 für ein verblasstes Thema | Lohnende Skills |
| Münzen | 50 pro Fallteil, 30 pro Nebenmission, +10 Zeitbonus | Skills, Hinweise, Kaffee, Ortsausbau, Kleiderschrank |

Level L kostet 105 + 1,2 · L XP, auf 86 Level also rund 30 Stunden. Etwa 20 Stunden entfallen auf die Hauptgeschichte, gut 9 Stunden auf die nötigen Nebenmissionen (mindestens eine pro Level). Mit allen 321 Nebenmissionen sind es rund 45 Stunden. Wer die Musterlösung kauft, bekommt für diese Aufgabe keine WP.

### Zeit und Energie

Jede Aufgabe hat ein festes Zeitlimit: 30 Sekunden plus 2 Sekunden pro Wort der Musterlösung, multipliziert mit einem Kapitelfaktor von ×4 in Kapitel 1 bis ×1,4 in Kapitel 10. Alte Themen behalten ihren großzügigen Faktor. Mit mindestens 20 % Restzeit gibt es einen Zeitbonus. Über der Zeit löst du die Aufgabe trotzdem und bekommst Münzen, aber keine XP. Die Prüfung bleibt bei 45 Minuten ohne Skills.

Der gelbe Balken oben links im Spielfeld zeigt deine Energie. Zeige mit der Maus darauf, um zu erfahren, wie ausgeruht die Figur ist. Ein Klick erklärt, wie du wieder Energie bekommst. Energie sinkt beim Spielen um eine Minute pro Minute, beim Gehen etwas schneller. Ein neuer Auftrag kostet eine Minute, ein Gespräch eine halbe. Du startest mit 30 Minuten, Kondition I–IV erhöht das bis 90. Bei 0 nimmst du keine neuen Aufträge an und gehst langsamer, ein begonnener Auftrag lässt sich aber beenden. Zuhause füllt das Bett die Energie in 5 Minuten echter Zeit auf, auch bei geschlossenem Spiel. Wer früher aufsteht, bekommt einen Teil. In Studio 11 gibt es nach dem Skill Kaffee: 15 Münzen für 10 bis 20 Minuten, 2 bis 4 Tassen pro Schlaf.

### Skilltree

Die Raute oben rechts öffnet den gemeinsamen Skilltree. Unter **Skills** findest du die sechs Bereiche Energie, Zeit, Bewegung, Editor, Hilfe und Ertrag. Unter **Orte** kannst du Zuhause, Markt und Studio 12 ausbauen. Unter **Crew** schaltest du neue Rollen frei und wechselst die Figur. Im Baum startest du in der Mitte. Ziehe die Ansicht mit der Maus oder einem Finger. Mit Mausrad, zwei Fingern oder + und − zoomst du. Die Prozentanzeige zeigt den vollständigen Baum. Mit „Mitte“ kehrst du zum Startpunkt zurück. Ein Klick hält den Hinweis am Symbol offen. Darin führen Pfeile zur Voraussetzung und zu den folgenden Verbesserungen.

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
4. Über „Hinweis“ bekommst du eine Denkfrage, dann einen konkreteren Tipp und ein Beispiel. Nach einem eigenen Versuch kannst du zusätzlich die Musterlösung öffnen. Das Falljournal erlaubt Wiederholungen ohne erneute XP. Über „Nachschlagen“ öffnest du den zugehörigen Artikel. Im SQL-Lexikon kannst du in allen 86 Artikeln suchen. Die 18 externen Angebote sind jeweils kurz beschrieben. Beim Schließen kehrst du zu deinem Entwurf zurück.
5. Folge dem Teppich links vom Empfang ins Fundbüro oder klicke auf das Schild. An der Theke, der Pinnwand oder über „Fundbüro“ im Menü startest du eine Spurensuche. Auch außerhalb einer Suche reagieren das Sofa und beide Serverschränke auf einen Klick oder E in der Nähe. Achte auf funkelnde Stellen. Unter „Pause“ oder am Automaten findest du sechs Spiele. Jedes Kapitel öffnet zwei Stufen pro Spiel. Löse mindestens eine der beiden Stufen in einem beliebigen Spiel, um die zugehörige Filmszene beim Kaffee zu sehen. Der Abschluss der Hauptgeschichte ist unabhängig davon.

Wenn der Browser den Speicher blockiert oder ein Spielstand nicht gelesen werden kann, erscheint ein Warnhinweis. In dieser Sitzung wird dann nichts gespeichert. Der Spielstand liegt im lokalen Speicher des Browsers. Benutze denselben Browser, dasselbe Profil und denselben Dateipfad. Private Fenster, gelöschte Websitedaten, Verschieben der Datei und ein Wechsel zwischen Datei und HTTP können den Fortschritt unzugänglich machen. Öffne nur eine Spielinstanz gleichzeitig.

## Lernumfang

[Der Lernplan](LERNPLAN.md) bildet die 86 SQL-Punkte aus dem TP2-Block ab. Der Verlauf wird getrennt pro Spieler im Browser geführt. Die leeren Kästchen in der Quelldatei sind eine Vorlage. Ein Haken im Spiel bedeutet, dass die zugeordnete Spielmission bestanden wurde. Die Originalübungsblätter, Demos, Datenbankarchive und Lösungen der Hochschule lagen nicht vor. Flughafen, Toprast, CD-Sammlung, FH und Transaktionsdemos sind eigenständige Übungsvarianten. Die Quellenkürzel verweisen auf die Vorlage.

| Kapitel | Ziele | Schritte | Lernzeit in Minuten |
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
| **Gesamt** | **86** | **149** | **1.440** |

Die Kalkulation für Einsteiger umfasst Lesen, Versuche, Korrekturen und Wiederholungen. Dazu kommen pro Kapitel ungefähr 60 Minuten für zwölf optionale Rätsel und 12 Minuten für Geschichte, Suche und Filmszene. Das ergibt geschätzte 24 + 12 Stunden. Besonders bei Rätseln und SQL-Vorkenntnissen variiert die Dauer. Ausschließlich die Prüfung in Fall 85 hat ein Zeitlimit. Sie läuft auch bei geschlossenem Fenster weiter. Zum Bestehen müssen alle acht Aufgaben gelöst sein. Nach einer Abgabe gibt es eine Auswertung, Wiederholungen sind möglich.

## Datenbank und Grenzen

Die App führt SQL lokal in einem Web Worker mit sql.js (SQLite in WebAssembly) aus. Sie sendet keine Abfragen an einen fremden Server. Sie prüft Ergebnisspalten, Zeilen samt Duplikaten und bei Bedarf Reihenfolge, Tabelleninhalt, Schlüssel, Testeinträge oder View- und Indexstruktur. Aufgaben, die gezielt eine bestimmte Schreibweise üben, prüfen auch die verwendeten Sprachmittel. Zwei feste Datenstände sind kein mathematischer Beweis der Gleichwertigkeit aller Abfragen.

Der Oracle-Lernmodus unterstützt ausgewählte Konstrukte für die Aufgaben, darunter dual, SYSDATE (06.03.2026 18 Uhr), TO_DATE, TO_CHAR, MONTHS_BETWEEN, ADD_MONTHS, LAST_DAY, MINUS, einfache ANY/ALL-Vergleiche sowie INSERT ALL mit dual. Intern stellt die App Datumswerte als Tage dar. Verwende die im Spiel gezeigten Formatmasken. Typprüfung, Leerstrings, implizite Konvertierung, Großschreibung, NULL-Sortierung, Gruppierungsfehler, skalare Unterabfragen und implizite Commits können von Oracle abweichen. Die Regeländerung in Fall 46 ist eine Syntaxprobe. Ein Trigger bildet die Preisänderung durch eine View nach. Die zwei Sitzungen, Sperren und Wartezyklen sind ein vereinfachtes Modell. Der Merkzettel hat einen Stichwortcheck und eine Selbstkontrolle.

Die Referenz für echte Oracle-Ausführung ist im Lernplan als P14 verlinkt. Für den fachlichen Abgleich siehe [Datumsberechnung](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/MONTHS_BETWEEN.html), [Views](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-VIEW.html) und [gleichzeitige Zugriffe](https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html). Ein Testlauf auf einem echten Oracle-Server fand hier nicht statt.

## Entwicklung

Mit Node.js 24 im Projektordner ausführen.

- `npm ci` installiert die im Lockfile festgehaltenen Pakete.
- `npm run build` erzeugt die HTML-Datei und kopiert die Sprachaufnahmen und Lizenztexte nach dist.
- `npm start` baut die Seite und stellt sie unter http://127.0.0.1:4186/ bereit.
- `npm test` prüft Kampagne, Dialektbeispiele und alle Rätselstufen.
- `npm run test:audio` prüft die Tonausgabe, die Regler, das Speichern und die Regenanimation in Chrome und Playwright-Firefox.
- `npm run browser` baut neu und spielt in separaten temporären Chrome-Profilen. Die Testskripte verwenden die auf diesem Windows-PC vorhandene Chrome-Installation.

[PHASEN.md](PHASEN.md) dokumentiert den Stand. campaign.js bündelt die Lerninhalte, engine.js prüft die SQL-Eingaben, office.js zeichnet die Pixelwelt, game.js verwaltet die Schicht. breaks.js und hunt.js enthalten die optionalen Aktivitäten. Die Spielfiguren und Räume werden aus Formen und selbst entworfenen Pixelrastern gezeichnet.


### Startdateien prüfen

Die Build-Vorlage heißt game.template. Nur diese Vorlage enthält Platzhalter. Die Startseiten im Hauptordner führen zur fertigen Spielversion unter dist/index.html. So landen lokale Dateiaufrufe beim selben Spielstand im jeweiligen Browserprofil.

- npm run browser prüft in Chrome alle drei Einstiegspunkte, beschädigte und blockierte Speicherung sowie den vollständigen Spielablauf.
- npm run firefox prüft die Einstiegspunkte und die gesamte Kampagne in Playwright-Firefox. Der Testbrowser wird bei Bedarf mit npx playwright install firefox eingerichtet.
