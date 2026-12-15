# Vorlesen in Nachtschicht

Das Spiel enthält 1.706 deutschsprachige ElevenLabs-Aufnahmen mit Flash v2.5. Juna spricht mit Bella, Milo mit Chris, Nika mit Matilda und Ari mit George. Daniel erzählt die Szenen. Eric spricht Herrn Kern.

| Inhalt | Aufnahmen |
| --- | ---: |
| Ursprüngliche Gespräche und Übergaben | 172 |
| Schritte der Hauptmissionen | 149 |
| Aufgaben für Rollen und Training | 40 |
| Neue SQL-Aufgaben der Nebenmissionen einschließlich Fehlersuche | 185 |
| Bitten zu 86 Themen, 13 Hilferufe und je ein Wiederholungsdialog pro Figur | 103 |
| Erzählte Einstiege und Ausblicke für alle 86 Fälle | 172 |
| Gespräche für Training und Rollenaufträge | 42 |
| Begrüßungen und Interaktionen mit Pflanzen, Sofa und Server | 14 |
| Filmszenen, gewählte Antworten und beide Ausgänge | 50 |
| Fundbüro mit je vier Stationen pro Suche | 40 |
| Einstiege und Abschlüsse der Rollengeschichten | 8 |
| Herr Kern mit 86 Einstiegen und 21 Antworten | 107 |
| Festivalwoche und Botengänge | 624 |

Die 11 Aufnahmen zu den Buchungsnummern, Datumsformaten und Fremdschlüsseln in den Fällen 1, 6, 11, 45, 52 und 54 wurden mit ausgeschriebenen Zahlen und Zeichenfolgen neu aufgenommen. Der SQL-Text im Spiel bleibt gleich.

Im Handy liest Herr Kern die neue Einstiegsfrage zum Thema und die jeweils passende Antwort vor. Die angehängten Lernnotizen, Beispiele und aufgabenspezifischen Hinweise stehen zum Nachlesen unter der Antwort. Ältere Chatverläufe bleiben erhalten. Eigene Nachrichten und Entwürfe bleiben im Browser. Die Prüfung erhält keinen Zugriff auf die Lernhilfe.

Der Lautsprecher liest auf Wunsch die angezeigte Passage vor. Ein zweiter Klick stoppt sie. Beim Schließen oder Wechseln der Ansicht und bei einem Tabwechsel endet die Wiedergabe. Musik und Regen werden währenddessen abgesenkt. Die Prüfung liest nur die sichtbare Aufgabe vor. Hinweise, Musterlösungen, Menüs und eigene Eingaben werden nicht vertont.

## Dialogbox

Gespräche mit Figuren laufen in einer Box am unteren Rand des Büros: Auftrag (`line`), Übergabe (`aftermath`), Plaudern und die Hilferufe der Kolleginnen und Kollegen. Der Text erscheint im Takt der Aufnahme. Passt er nicht in die Box, endet die Seite an einem Satzende, die Stimme hält dort an, und ▼ zeigt, dass es weitergeht. Leertaste, Enter, E oder ein Klick setzen fort. Ein Druck während des Tippens zeigt die Seite sofort ganz, die Stimme spricht den Satz aber zu Ende. Esc beendet das Gespräch. Ohne Stimme (stumm oder ohne Aufnahme) tippt die Box mit 42 Zeichen pro Sekunde.

Für den Gleichlauf misst `node voice-timing.mjs` mit ffmpeg die Sprechpausen jeder Aufnahme und schreibt sie nach `voice-timing.js`. Das Spiel legt die Satzgrenzen des Textes in diese Pausen und verteilt die Buchstaben eines Satzes gleichmäßig über seine Sprechzeit. Nach einer neuen Aufnahme muss das Skript erneut laufen. `dialogue.test.js` prüft die Satzfolge und die zeitliche Reihenfolge der 306 aufgenommenen Aufträge und Übergaben. Wo keine passende Pause messbar ist, schätzt das Spiel den Übergang anhand der Textlänge.

## Speicherung und Kosten

Die Dateien in `voices/` werden beim Build nach `dist/voices/` kopiert. Es gibt keinen API-Aufruf beim Spielen. Wiederholungen und neue Builds verbrauchen keine weiteren Credits. Der Schlüssel ist nicht Teil des Spiels.

Die erste Serie hatte laut Projektprotokoll einen Verbrauch von 4.109 Credits. In der zweiten Serie wurden 437 Aufnahmen mit 54.749 eingegebenen Zeichen erstellt. Die Summe der zurückgemeldeten Werte für `character-cost` betrug 6.002. Die dritte Serie umfasst 295 Aufnahmen für 9.620 Credits laut den einzelnen API-Antworten. Darin enthalten sind 11 Ersatzaufnahmen. Der Verbrauch pro Zeichen hat sich zwischen den Konten unterschieden. `node voice-budget.mjs --pending` zählt lokal die offenen Aufnahmen.

## Pflege

Die ursprünglichen Dateinamen bestehen aus Fallnummer und `line`, `aftermath` oder `task` mit nullbasiertem Schrittindex. Die Zuordnung für Nebenaufträge steht in `side-voices.js`. Für weitere Texte außerhalb der Hauptaufträge erzeugt `voice-plan.mjs` eine Liste mit einer Kennung aus Gruppe, Nummer und Prüfsumme. Die Zuordnung berücksichtigt Figur, Bildschirmtext und gesprochenen Text. Gleiche Bitten derselben Figur werden nur einmal gespeichert. Beim Build werden nur vorhandene Dateien mit passender Zuordnung eingebunden. Für neue Aufnahmen zuerst `node voice-timing.mjs --missing` und dann `npm run build` ausführen. Nach einem Austausch unter gleichem Dateinamen den Zeitabgleich ohne `--missing` ausführen.

Ändert sich ein gesprochener Text, muss seine Aufnahme aktualisiert werden. Die Browserprüfungen `node voice-playback.mjs` und `node progress.mjs` prüfen Start und Stopp der Wiedergabe mit einem frischen lokalen Spielstand.

## Festivalwoche · Aufnahmeprotokoll vom 15.12.2026

Vor der ersten Aufnahme ergibt der vollständige Plan 845 neue Aufnahmen mit 91.601 Zeichen. Enthalten sind 134 Gespräche und Übergaben, 119 Passagen zu neun Botengängen, 134 erzählte Einstiege und Ausblicke, 189 Hauptaufgaben, 134 Nebenaufgaben, 67 Bitten, 67 Einstiege von Herrn Kern und der Abspann. Die 1.082 vorhandenen MP3-Dateien bleiben erhalten. Zu Beginn meldet ElevenLabs 9.620 von 10.000 Credits verbraucht.

Die Aufnahmen verwenden mehrsprachige Stimmen mit der Sprachvorgabe Deutsch (`de`). Tarek hat Rogers ruhigen, tiefen Ton, Ida Lilys weichen Klang. Sam spricht mit Liams Energie, Mira mit Jessicas heller Stimme und Hanne mit Sarahs reifer, ruhiger Stimme. Die Auswahl beruht auf den Stimmbeschreibungen. Es gab keine Hörprobe.

| Figur | Stimme | Datei | Zeichen |
| --- | --- | --- | ---: |
| Ari | George | [87-line](voices/87-line.mp3) | 196 |
| Milo | Chris | [130-aftermath](voices/130-aftermath.mp3) | 109 |
| Hanne | Sarah | [erledigt-funkstille-4-86777e43f337](voices/erledigt-funkstille-4-86777e43f337.mp3) | 86 |
| Tarek | Roger | [bote-funkstille-5-9142a666d625](voices/bote-funkstille-5-9142a666d625.mp3) | 77 |
| Mira | Jessica | [bote-pass-3-e821da90f031](voices/bote-pass-3-e821da90f031.mp3) | 163 |
| Ida | Lily | [erinnerung-stick-fa464e4b944c](voices/erinnerung-stick-fa464e4b944c.mp3) | 118 |
| Sam | Liam | [hallo-sam-6684d63ec4f3](voices/hallo-sam-6684d63ec4f3.mp3) | 101 |
| Erzähler | Daniel | [ausblick-133-976123e85c16](voices/ausblick-133-976123e85c16.mp3) | 93 |

| Paket | Aufnahmen | Zeichen | Credits |
| --- | ---: | ---: | ---: |
| Probe mit fünf Figuren und Daniel | 6 | 638 | ca. 254 |
| Gespräche in Fall 87 und 130 | 2 | 305 | ca. 122 |
| Gesamt laut Kontostand | 8 | 943 | 376 |

Das Konto meldete am Ende 9.996 von 10.000 Credits. Die Differenz von 376 ist gemessen. Die Aufteilung pro Paket ist geschätzt, weil der MCP-Server keine Einzelkosten ausgab und den Zähler verzögert aktualisierte. Für die Übergabe in Fall 87 meldete ElevenLabs 78 benötigte und 48 verbleibende Credits. Die kürzere Übergabe in Fall 130 passte noch. Die letzten vier Credits reichen für keinen weiteren Text. Es gab keinen Zukauf und keine Aboänderung.

Alle acht Dateien ließen sich als MP3 mit 44,1 kHz dekodieren und in Chrome stumm starten und stoppen. Die acht Aufnahmen dauern zusammen 59,73 Sekunden. `node voice-timing.mjs` hat 1.090 Aufnahmen vermessen. Beim Anhören besonders auf Idas Dateinamen „premiere.xml“, Sams „JSON“ und Daniels „Bon 41“ und „7,80 Euro“ achten. Die Aussprache von SQL, XPath, MongoDB, InfluxDB, CAP und BASE ist bisher nur in der Sprechfassung vorbereitet. `voice-festival.mjs` schreibt Zahlen und Kürzel für die Stimme aus und verweist bei längeren Ausdrücken auf die Aufgabenstellung. Die Anzeige bleibt unverändert.

### Fortsetzung am 15.12.2026

Alle 67 Fälle von 87 bis 153 haben gesprochene Aufträge, Übergaben, Einstiege, Ausblicke und Hauptaufgaben. Auch die neun Botengänge und der Abspann sind komplett. Die acht Proben bleiben erhalten. Die Fortsetzung verwendet dieselben Stimmen und Eleven Flash v2.5 auf Deutsch.

| Paket | Aufnahmen | Zeichen | Summe der API-Einzelwerte |
| --- | ---: | ---: | ---: |
| Konto 3 | 145 | 24.988 | 9.997 |
| Konto 4 | 212 | 24.992 | 9.996 |
| Konto 5 | 259 | 28.134 | 11.255 |
| Gesamt | 616 | 78.114 | 31.248 |

Die Kontostände ergeben nach der Aktualisierung 29.993 verbrauchte Credits. Bei Konto 5 meldet die Summe der Einzelwerte 11.255, der Kontostand 10.000. Kein Zukauf und keine Aboänderung. Die 616 neuen Aufnahmen dauern zusammen 85 Minuten und 33 Sekunden. Chrome hat alle geladen. Im Falljournal wurden Einstieg, Ausblick und Dialog von Fall 153 stumm auf Wiedergabe geprüft.

### Noch offen

| Gruppe | Fehlende Aufnahmen | Zeichen |
| --- | ---: | ---: |
| Nebenaufgaben ab Fall 110 | 88 | 4.401 |
| Bitten zu den Nebenaufgaben | 67 | 5.140 |
| Lerntipps von Herrn Kern außer Fall 139 | 66 | 3.003 |
| Wasserspender, Krimskrams-Kiste, Koffer und Regale | 25 | 2.101 |
| Gesamt | 246 | 14.645 |

`node voice-budget.mjs --pending --json` listet jede offene Kennung mit Figur, Anzeigetext und Sprechfassung in Aufnahmereihenfolge auf. Bei den Figuren stehen 0 bis 3 für Juna, Milo, Nika und Ari, 4 für Daniel und 5 für Herrn Kern. Die fünf neuen Figuren tragen ihren Namen. Die neun Botengänge umfassen 38 Stationen. Zwei davon teilen sich dasselbe Wegziel. Die drei Begrüßungen in `chains.js` gehören zu Tarek, Ida und Sam. Mira und Hanne sprechen in ihren Botengängen. Frühere Erinnerungen sind in der Tasche unter dem jeweiligen abgeschlossenen Botengang abrufbar.
