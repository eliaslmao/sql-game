Neuer Auftrag: Bitte baue Kapitel XVI „Pfade durch den Katalog“ (XPath, XQuery und XML in Oracle, TP3-15 bis TP3-23) als spielbares Kapitel mit den Fällen 127–135.

Lies zuerst KAPITEL-BAUANLEITUNG.md im Projektordner und halte dich genau daran. Danach LERNPLAN-TP3.md (Abschnitt 13) und STORY-TP3.md (Kapitel „Pfade durch den Katalog“). Kapitel XIV „Der Katalog“ (dein XML-Prüfer) und Kapitel XV „Sams App“ (json.js, act11.js) sind fertig und zusammengeführt. Baue auf deinem XML-Prüfer auf.

Wichtig:
- Kapitel XVII „Wenn das Netz reißt“ (Fälle 136–142) ist im Ordner „SQL Game - Kapitel XV“ schon fertig, und ein Claude-Subagent baut gerade XVIII „Messwerte“ im Ordner „SQL Game - Kapitel XVIII“. Beide Ordner bitte nicht anfassen. Claude führt alles nach deinem Kapitel zusammen.
- Claude testet gleichzeitig die Zusammenführung von XIV und XV in einer Kopie. Falls du dabei einen Fehler in Kapitel XIV oder XV findest, behebe ihn ruhig hier und nenne ihn im Bericht.
- Lege die Fälle in act12.js an (act11.js ist Sams App, act13.js wird Claudes Kapitel XVII).
- Arbeite nur an Kapitel XVI und nur in diesem Ordner. In story.js: bounds endet mit 135, tp3Goals bekommt 15 bis 23 angehängt.
- XPath- und XQuery-Aufgaben sollen echte Ausdrücke auf Idas Katalog auswerten. Prüfe das Ergebnis, nicht den Text des Ausdrucks, damit gleichwertige Pfade zählen. Es gibt keine XPath-Bibliothek in node_modules. Baue einen Auswerter für genau die Teilmenge aus dem Lernplan (Pfade, //, @, Prädikate mit Vergleichen und Positionen, text(), count(), FLWOR mit for/where/order by/return) und kennzeichne ihn als Simulation. Oracle-Funktionen wie XMLTABLE oder EXTRACTVALUE dürfen als Auswahl- oder Zuordnungsaufgaben geübt werden, wenn eine echte Auswertung zu aufwendig ist.
- Der Botengang aus STORY-TP3.md für dieses Kapitel, mit mindestens einem SQL- oder XPath-Schritt, Test in chains.test.js und Browsertest in courier.mjs.
- sequel() in game.js zeigt danach auf Kapitel XVII „Wenn das Netz reißt“.
- Keine ElevenLabs-Aufnahmen erzeugen. Neue Sätze bleiben vorerst Text. Die Vertonung von Akt III kommt ganz am Schluss als eigener Auftrag.
- Tests ohne Ton: Alle Browsertests starten stumm (Chrome `--mute-audio`, Firefox `media.volume_scale` 0). Behalte das bei und übernimm es in neue Testskripte. Die Stummschaltung im Spiel selbst nicht in Tests setzen, sie verändert den Ablauf der Dialoge. Elias soll beim Testen nichts hören.
- Nichts committen.
- Fehlen Kursdateien, baue eine eigene Variante und kennzeichne sie.

Fertig ist das Kapitel, wenn npm test komplett grün ist und npm run browser sowie npm run firefox mit „135/135 browser ok“ und Exit-Code 0 enden. Falls die Sandbox den Browserstart verhindert, schreib das ausdrücklich in den Bericht. Berichte dann kurz auf Deutsch: neue Fälle und Dateien, Testergebnisse, eigene Varianten und Simulationen und was Elias gegen die Kursfolien prüfen sollte.
