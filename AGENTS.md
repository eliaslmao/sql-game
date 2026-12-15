# SQL Game

Entwickle ein deutschsprachiges Browser-Spiel, in dem Elias den SQL-Stoff aus seinem Datenmanagement-Unterricht selbstständig anwenden lernt. Er spielt ein neues Mitglied eines Firmenteams in einem begehbaren Pixel-Art-Büro. Jede Abfrage soll eine Frage beantworten, von der für eine Figur etwas abhängt.

## Ordner

- `Nachtschicht starten.html` ist die einzige Startdatei und leitet auf `dist/index.html` weiter.
- `dist` enthält das fertige Spiel. Lass den Pfad `dist/index.html` unverändert, denn Firefox bindet den Spielstand daran.
- `projekt` enthält Quellcode, Tests, Aufnahmen und Dokumentation. Führe alle npm- und node-Befehle dort aus. Lege neue Projektdateien nur dort an.

## Lehrplan und Nachschlagewerk

Öffne vor der Arbeit an Kapiteln, Missionen, Hilfen oder Prüfungen den [Lernplan](projekt/LERNPLAN.md). Er enthält alle 86 Punkte des SQL-Blocks aus dem PDF-Ausdruck der [Grokbot-Checkliste](https://to-learn-liste-datenmanagement-bwi-5mos.pages.grok.bot/). Die 67 Punkte zu TP3 stehen im [TP3-Lernplan](projekt/LERNPLAN-TP3.md) und bilden Akt III ([Story-Entwurf](projekt/STORY-TP3.md)). Das Spiel gilt erst als durchgespielt, wenn TP2 und TP3 vollständig gelöst sind. Die sieben Wiederholungspunkte zu TP1 gehören vorerst nicht zur Kampagne.

- Halte die Reihenfolge der zehn Abschnitte ein. Vertiefe besonders die ersten vier. Greife Aufgaben mit späteren Voraussetzungen erneut auf, etwa Gruppensummen über Joins in Kapitel 3.
- Richte Syntax und Bewertung an Oracle SQL im Unterricht mit SQL Workbench aus. Übernimm die Namen aus dem jeweiligen Datenmodell und das Präfix `fk_`. Teste insbesondere Datumsarithmetik, `dual`, `MINUS`, NULL und Transaktionen gegen Oracle. Kennzeichne Simulationen und Dialektabweichungen. Verwende P14 als Referenz für Zweifelsfälle.
- Ordne jeder Mission die passenden SQL-IDs zu. Verknüpfe externe Kursübungen separat. Kennzeichne selbst entworfene Ersatzübungen, wenn die erwähnten Originaldateien fehlen.
- Zeige nach einer kurzen Einführung zuerst die Übung. Gib Musterlösungen erst nach einem eigenen Versuch frei. Im Prüfungsmodus gelten 45 Minuten ohne Unterlagen, Hinweise, KI oder Autovervollständigung. Werte anschließend aus und verlinke gezielte Wiederholungen.
- Führe für jeden Checklistenpunkt eine Zuordnung zu Einführung, eigenständiger Anwendung, späterer Wiederholung und passender Referenz. Markiere Lücken ausdrücklich. Ein Kapitel kann mehrere Lernziele verbinden.
- Mache diese Zuordnung im Spiel als Lernübersicht nutzbar. Von jedem Thema gelangt man zu passenden Missionen, einer kurzen Erklärung mit eigenem Beispiel und den zugehörigen externen Übungen. Der aktuelle Fall bleibt beim Nachschlagen erhalten.

## Eine Mission spielen

1. **Anlass erleben.** Eine Figur spricht die Spielfigur an oder im Büro passiert etwas. Der Dialog macht klar, wer welche Information braucht und was davon abhängt. Formuliere den Auftrag in Alltagssprache.
2. **Spuren prüfen.** Am Schreibtisch stehen Auftrag, Tabellenschema, Beispieldaten, SQL-Editor und Ergebnisse zur Verfügung. Lass die Spielenden echte SQL-Anweisungen auf isolierten, zurücksetzbaren Übungsdaten ausführen und ihre Ergebnisse vor der Abgabe untersuchen.
3. **Aus Fehlern lernen.** Unterscheide Syntaxfehler und fachlich falsche Ergebnisse. Erhalte den Entwurf und ermögliche sofortige neue Versuche. Biete auf Wunsch erst eine Denkfrage, dann einen Hinweis zum Schema und schließlich ein unabhängiges SQL-Beispiel an.
4. **Ergebnis verwenden.** Die Spielfigur übergibt den Fund oder trifft damit eine Entscheidung. Zeige die Wirkung im Büro und lass aus dem Ergebnis die nächste Frage entstehen. Halte den entscheidenden Fund im Falljournal fest.

## Erster spielbarer Fall – Vorschlag „Der leere Saal“

Kurz vor einer Firmenveranstaltung stehen Gäste mit gültigen Bestätigungen vor der Tür. Auf der Liste am Empfang steht niemand.

- **Am Empfang** findet Elias anhand der ersten Bestätigungsnummer die zugehörige Buchung. Die Person darf hinein. Auf ihrem Ticket steht allerdings eine andere Veranstaltungsnummer als am Empfang.
- **Im Veranstaltungsbüro** prüft Elias, welche Termine zu den beiden Nummern gehören. Nach einer Raumänderung wurde ein zweiter Termin angelegt. Die alten Buchungen blieben bestehen.
- **Zurück am Eingang** stellt Elias eine gemeinsame Gästeliste für beide Termine zusammen. Stornierungen und doppelte Anmeldungen machen den Unterschied. Die Schlange löst sich auf. Eine Kollegin erkennt dabei eine Buchung für eine Veranstaltung, die erst morgen angekündigt wird.

Lass die ersten beiden Schritte mit einfachen Filtern auf einer vorbereiteten Tabelle gelingen (SQL-01, SQL-03 und SQL-06). Der Empfang kann damit sofort den richtigen Termin öffnen. Greife die vollständige Bereinigung der Gästeliste in den Kapiteln 2 bis 4 wieder auf.

## Spielgefühl und Fortschritt

- Gestalte eigene Räume, Figuren, Dialoge und Grafiken. Gib wiederkehrenden Kolleginnen und Kollegen erkennbare Anliegen und lass sie sich an frühere Entscheidungen erinnern.
- Nutze kurze Animationen und sichtbare Veränderungen im Raum als Rückmeldung. Halte SQL und Tabellen auch bei längeren Abfragen gut lesbar. Pausiere die Bewegungssteuerung während der Texteingabe.
- Vergib Erfahrungspunkte einmal pro gelöster Mission. Zeige Level, nächstes Ziel und freigeschaltete Verantwortung. Weise pro Lernziel getrennt aus, was bereits mit Hilfe geübt und was selbstständig gelöst wurde.
- Verbinde Aufgaben über die Welt: Botengänge führen mit Ausdrucken und Gegenständen zwischen Figuren und Orten hin und her (Daten in [chains.js](projekt/chains.js)). Jeder Schritt mit SQL wird wie eine Mission geprüft.
- Speichere Fallstand, Entwurf und Lernfortschritt lokal. Ermögliche das Wiederholen einzelner Missionen ohne Verlust des bisherigen Spielstands.

## Erster Meilenstein und Prüfung

Baue zuerst ein kleines Büro mit einem durchspielbaren Fall. Der erste Fund muss die zweite Mission verändern. Der Abschluss muss im Büro sichtbar sein und einen Ausblick auf das nächste Kapitel geben.

- Prüfe fachliche Ergebnisse oder den erreichten Datenbankzustand. Akzeptiere gleichwertige SQL-Lösungen. Berücksichtige Duplikate und NULL-Werte sowie die Reihenfolge, wenn der Auftrag sie verlangt.
- Teste jede Mission mit einer korrekten Lösung, einer gleichwertigen Variante und einem plausiblen Fehlversuch. Variiere die Testdaten, damit fest eingetragene Antworten auffallen.
- Spiele den Fall im Browser vom ersten Gespräch bis zum Abschluss. Prüfe dabei Hinweise, Fehlerkorrektur, Fortsetzen nach Neuladen und die einmalige Vergabe von Erfahrungspunkten.
