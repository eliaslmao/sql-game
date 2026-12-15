Neuer Auftrag: Bitte baue Kapitel XIV „Der Katalog“ (XML und DTD, TP3-01 bis TP3-09) als spielbares Kapitel mit den Fällen 113–121.

Lies zuerst KAPITEL-BAUANLEITUNG.md im Projektordner und halte dich genau daran. Danach AGENTS.md, LERNPLAN-TP3.md (Abschnitt 11) und STORY-TP3.md (Kapitel XIV). Das beste Vorbild ist Kapitel XIII: act9.js, rdm.js und rdm.test.js.

Wichtig:
- Claude baut gleichzeitig Kapitel XV „Sams App“ (JSON, Fälle 122–126) im Ordner „SQL Game - Kapitel XV“ daneben. Diesen Ordner bitte nicht anfassen. Claude führt danach beide Kapitel zusammen.
- Arbeite nur an Kapitel XIV und nur in diesem Ordner. In story.js: bounds endet mit 121, tp3Goals bekommt 1 bis 9 angehängt.
- Neue Aufgabenart nach dem Muster von rdm.js: XML auf Wohlgeformtheit prüfen und gegen eine DTD validieren, mit einer konkreten deutschen Fehlermeldung zum ersten Fehler. Es gibt keine XML-Bibliothek in node_modules. Schreib den Prüfer selbst und kennzeichne, dass er Oracle/den Kurs nur simuliert.
- Botengang „Der Stick“ wie in STORY-TP3.md: Ida im Archiv hinter dem Fundbüro, Nika im Technikraum.
- sequel() in game.js zeigt danach auf Kapitel XV „Sams App“.
- Keine ElevenLabs-Aufnahmen erzeugen. Neue Sätze bleiben Text.
- Nichts committen.
- Fehlen Kursdateien (z. B. toprast_rechnungen_100.xml), baue eine eigene Variante und kennzeichne sie.

Fertig ist das Kapitel, wenn npm test komplett grün ist und npm run browser sowie npm run firefox mit „121/121 browser ok“ und Exit-Code 0 enden. Berichte dann kurz auf Deutsch: neue Fälle und Dateien, Testergebnisse, eigene Varianten und was Elias gegen die Kursfolien prüfen sollte.
