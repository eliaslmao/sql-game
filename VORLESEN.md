# Vorlesen in Nachtschicht

Das Spiel enthält 361 deutschsprachige ElevenLabs-Aufnahmen. Davon gehören 172 zu den Einleitungen und Abschlüssen der 86 Fälle, 149 zu den einzelnen Aufgaben und 40 zu Training und Nebenaufträgen. Die Stimmen wurden mit Flash v2.5 erzeugt. Juna spricht mit Bella, Milo mit Chris, Nika mit Matilda und Ari mit George. Bei den Übungen von Elias übernimmt Ari die Ansage.

Der Lautsprecher liest auf Wunsch die angezeigte Passage vor. Ein zweiter Klick stoppt sie. Beim Schließen oder Wechseln der Ansicht und bei einem Tabwechsel endet die Wiedergabe. Musik und Regen werden währenddessen abgesenkt. Die Prüfung liest nur die sichtbare Aufgabe vor. Hinweise, Musterlösungen, Menüs und eigene Eingaben werden nicht vertont.

## Dialogbox

Gespräche mit Figuren laufen in einer Box am unteren Rand des Büros: Auftrag (`line`), Übergabe (`aftermath`), Plaudern und die Hilferufe der Kolleginnen und Kollegen. Der Text erscheint im Takt der Aufnahme. Passt er nicht in die Box, endet die Seite an einem Satzende, die Stimme hält dort an, und ▼ zeigt, dass es weitergeht. Leertaste, Enter, E oder ein Klick setzen fort. Ein Druck während des Tippens zeigt die Seite sofort ganz, die Stimme spricht den Satz aber zu Ende. Esc beendet das Gespräch. Ohne Stimme (stumm oder ohne Aufnahme) tippt die Box mit 42 Zeichen pro Sekunde.

Für den Gleichlauf misst `node voice-timing.mjs` mit ffmpeg die Sprechpausen jeder Aufnahme und schreibt sie nach `voice-timing.js`. Das Spiel legt die Satzgrenzen des Textes in diese Pausen und verteilt die Buchstaben eines Satzes gleichmäßig über seine Sprechzeit. Nach einer neuen Aufnahme muss das Skript erneut laufen. `dialogue.test.js` prüft, dass jede Satzgrenze aller 172 Gesprächsaufnahmen in eine Pause fällt.

## Speicherung und Kosten

Die Dateien in `voices/` werden beim Build nach `dist/voices/` kopiert. Es gibt keinen API-Aufruf beim Spielen. Wiederholungen und neue Builds verbrauchen keine weiteren Credits. Der Schlüssel ist nicht Teil des Spiels.

Die Summe des [ElevenLabs-Antwortfelds character-cost](https://elevenlabs.io/docs/api-reference/introduction/) betrug bei der Aufnahme 4.109. Der Kontostand wurde nicht abgefragt. Für eine neue Kalkulation zählt `node voice-budget.mjs` die Texte nach Umfang. Diese allgemeine Schätzung schließt auch ungesprochene Inhalte ein.

## Pflege

Die Dateinamen bestehen aus Fallnummer und `line`, `aftermath` oder `task` mit nullbasiertem Schrittindex. Die Zuordnung für Nebenaufträge steht in `side-voices.js`. Ändert sich ein gesprochener Text, muss seine Aufnahme aktualisiert werden. Die Browserprüfung `node progress.mjs` prüft Start und Stopp der Wiedergabe mit einem frischen lokalen Spielstand.

