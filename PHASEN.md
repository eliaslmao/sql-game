# Nachtschicht · Entwicklungsstand

Nach jedem Schritt die Belege und den nächsten offenen Schritt aktualisieren. Beim Fortsetzen zuerst AGENTS.md, LERNPLAN.md und diese Datei lesen. Nur tatsächlich geprüfte Schritte abhaken.

- [x] 1 · Konzept. Alle drei Vorlagen gesichtet. Begehbares Büro aus der Vogelperspektive mit olivfarbenen Fliesen, violetten Konturen, cremefarbenen Schreibtischen, rosa Kappe, separatem Technikraum und hellen Ticketfenstern. 86 Ziele in 10 Kapiteln.
- [x] 2 · Spielkern. Lokale Datenbank, wiederholbare Szenarien, Oracle-Lernmodus, Bewertung mit zweiten Daten, erster spielbarer Fall mit Büro, Hilfe und Speicherstand.
- [x] 3 · Kampagne. Alle 86 Ziele mit Handlung, Erklärungen, Beispielen, Übungen, Referenzen, Wiederholung und Konsequenzen. Schreibtisch, Schichtjournal und Fortschritt verbinden.
- [x] 4 · Freizeit. Freiwillige Geschichten, Geschicklichkeit, Erkundung, Rätsel, Belohnungen und Veränderungen im Büro. Spielzeit pro Kapitel planen.
- [x] 5 · Abschluss. 45-Minuten-Prüfung, gezielte Nachbereitung, Finale und Weiterspielen.
- [x] 6 · Abnahme. Richtige, alternative und falsche Lösungen prüfen, beide Datenvarianten, Oracle-Abgleich, Browserdurchlauf, Speichern und Wiederholen, Bildschirmgrößen, Startanleitung, verbleibende Grenzen dokumentieren.

## Zeitmodell

Schätzung für Einsteiger mit allen freiwilligen Inhalten, keine gemessene Spieldauer. 24 Stunden Unterrichtspraxis (rund 16 Minuten je Lernziel plus Prüfung und Nachbereitung) und 12 Stunden für Geschichte, Erkundung und Nebenaktivitäten ergeben rund 36 Stunden. Keine Wartezeiten erzwingen.

## Stand der Abnahme

Am 12.12.2026 abgeschlossen. Der Einstieg ist [dist/index.html](dist/index.html). [README.md](README.md) enthält Steuerung, Minutenbudget je Kapitel, Testbefehle und die fachlichen Grenzen.

| Prüfung | Beobachtung |
|---|---|
| npm test | 98 von 98 Tests erfolgreich. 86 Fälle mit 149 Einzelschritten, sechs Testgruppen für Rätsel und sechs für Dialekt, Sitzungsmodell und Vollständigkeit. |
| campaign.test.js und variants.js | Referenzantworten, Varianten und abgelehnte Fehlversuche. Bei Aufgaben mit festem Format sind manche Varianten reine Schreibvarianten. Bei Auswahlaufgaben wird die passende gegen eine falsche Option geprüft. |
| smoke.mjs | Im Browser den ersten Auftrag übernommen, SQL-Fehler und falsches Ergebnis behandelt, Entwurf nach Neustart geprüft, drei Fälle gelöst und einen Fall ohne doppelte XP wiederholt. |
| journey.mjs | Alle 86 Fälle vom leeren Profil bis zum Abspann mit Referenzlösungen durchgespielt. Probe erst mit einer von acht Aufgaben abgegeben, danach mit allen acht bestanden. Nach Neuladen 86 Haken. |
| breaks.test.js und extras.mjs | 120 Stufen mit Lösungsfolgen geprüft. Im Browser die erste Stufe jeder Spielart, zehn vollständige Suchwege, Hinweisfolge, Prüfung mit verkürzter Restzeit und Mobilansicht geprüft. |
| Sichtprüfung | Büro und Schreibtisch bei 1280 × 800, Terminalansicht und Abspann bei 1366 × 768, Lernplan und Büro bei 390 × 844. Die eingebetteten Schriften werden beim Bau geprüft. |
| Fachlicher Abgleich | Oracle-19c-Referenz und reproduzierbare Testfälle zu Datum, NULL, MINUS und Mengenvergleichen. Lokale Engine mit Übersetzung und gekennzeichneten Modellen. Kein Ausführungstest auf einem Oracle-Server. |

## Weiterentwicklung

Bei Änderungen zuerst die betroffenen IDs aus LERNPLAN.md lesen. Danach npm test und npm run browser ausführen. Die Spielstände der Tests liegen in temporären Profilen. Das Projekt verwendet eigene Übungen für Kursdateien, die in der Checkliste nur namentlich erwähnt werden. Bei späterer Bereitstellung können die Originalaufgaben zusätzlich abgeglichen werden. Die Zeitwerte sind Schätzungen für Einsteiger, keine Ergebnisse eines 36-stündigen Nutzertests.

## Erweiterung · Stadt und Schichtpass

- [x] Bühnenansicht vergrößert, Schriften höher aufgelöst, Vollbild und Menü integriert.
- [x] Kinoplatz, Zuhause und Studio 12 über Türen und Stadtplan verbunden.
- [x] Wiederholbare Aufträge, drei Figuren, persönliche Runden, neun Fähigkeiten, Lohn, automatische Einnahmen und Prestige eingebaut.
- [x] Lokalen Lehrerchat mit Eingabefeld, Beispielen, Erklärungen und Entwurfsprüfung ergänzt. Die Prüfung bleibt ohne Chat.
- [x] Abnahme mit 102 Tests. world.mjs in Firefox und Chrome mit Vollbild, Ortswechsel, Lehrer, Migration, Skillkäufen, simulierten zwei Minuten Abwesenheit und Prestige. Kampagne in Chrome bis 86/86, zehn Suchwege, sechs Spiele und Timer bestanden.

## Erweiterung · Grind-Wirtschaft (13.12.2026)

- [x] Drei Währungen: XP für Level, seltene Wissenspunkte für lohnende Skills, Münzen für alles andere. Levelkurve 105 + 1,2 · L für rund 30 Stunden.
- [x] Zeitlimit pro Aufgabe mit Kapitelfaktor, Zeitbonus, Zeitstopp und Flow. Über der Zeit gibt es Münzen, aber keine XP.
- [x] Energie von 30 bis 90 Minuten, Bett mit 5 Minuten Schlaf, Kaffee mit Espresso-Chance.
- [x] Schnellreise entfernt. Klick-Laufen mit Wegsuche, Grundtempo 80 % und Bewegungsskills.
- [x] Skilltree mit 60 Knoten in sieben Bereichen und Mindestleveln. Gekaufte Hinweise, Handy-Kontingent, Tab-Ergänzung.
- [x] Kleiderschrank, 13 Kollegen-Missionen, Verblassen nach Kalendertagen.
- [x] npm test: 217 von 217 Tests. Im Browser geprüft: erster Fall mit Zeitbonus, gekaufte Hinweise, Musterlösung, Zeitstopp, Handy-Kontingent, Kollegen-Mission, Skillkauf, Schlaf, Kaffee, Müdigkeitssperre, Kleiderschrank, Stadtplan.
- [x] Browser-Testskripte an Münzen, Energie und fehlende Schnellreise angepasst. `path-test.mjs arrive()` setzt den Ort im Spielstand, statt zu reisen. world.mjs prüft Klick-Laufen, Schlaf, Kaffee, Kleiderschrank und Handy-Kontingent, progress.mjs Belohnungen, Skillkauf, Rollen und Tab-Ergänzung, extras.mjs gekaufte Hinweise und Fundbüro-Wege zu Fuß.

## Erweiterung · Dialogbox (13.12.2026)

- [x] Gespräche in einer Box unter dem Büro statt im Fenster: Auftrag mit Auswahl, Plaudern, Übergabe vor dem Belohnungsfenster, Hilferuf bei Kollegen-Missionen.
- [x] Text tippt im Takt der ElevenLabs-Aufnahme. Gemessene Sprechpausen (voice-timing.mjs) bestimmen die Satzgrenzen. Seiten enden an Satzenden, die Stimme pausiert bis zum Weiterdrücken.
- [x] Steuerung mit Leertaste, Enter, E oder Klick. Esc beendet. Pfeiltasten wählen zwischen Antworten. Auf schmalen Bildschirmen hängt die Box unter dem Büro.
- [ ] Filmszenen im Pausenraum und Fundbüro-Hinweise noch im Fenster.

## Erweiterung · Skilltree-Tabs, Menü und Studio 11 (13.12.2026)

- [x] Skilltree-Fenster mit drei Tabs: Skills, Orte, Crew. Ortsausbau und Rollen hängen nicht mehr im Baum.
- [x] Hinweis erscheint beim Darüberfahren direkt am Skill. Ein Klick hält ihn offen. Die Infoleiste unten entfällt.
- [x] Schrift im Skilltree lesbarer: größere Bereichsnamen auf eigenem Schild, etwas Zeichenabstand bei der Pixelschrift, keine ×-Markierungen an gesperrten Knoten.
- [x] Menü nur noch mit Ton & Musik, Vollbild und den Schicht-Funktionen. Energie ohne Minutenangabe, nur als Zustand. Wissenspunkte überall mit der Raute ◆.
- [x] Studio 11 mit begehbarem Fundbüro im Westflügel. Die Kamera folgt der Figur. Pinnwand vom Fenster weg an die Wand gerückt.
- [x] Sofa und beide Serverschränke reagieren auf Klick oder E. Zwei Pflanzen weniger, dafür Wanduhr, Aktenschrank, Wasserspender, Kopierer und Papierkorb.

## Die Karte mit dem Knick · 13.12.2026

- [x] 86 Einstiege und Übergänge in STORYBOOK.md. Das Falljournal schaltet die Seiten mit den vorhandenen Gesprächen nach und nach frei.
- [x] Übungen, Fehlersuche, Rollenaufträge und Training beginnen mit einer Bitte. Die örtliche Auswahl ist über „Andere Aufgabe“ erreichbar.
- [x] Die Legende erklärt die Belohnungen und das Fundbüro. Auf dem Kinoplatz und im Stadtplan hat das gelbe Ausrufezeichen Vorrang vor dem blauen Stern.
- [x] Eigene Markthalle mit Obstständen, Kasse und Aufgaben. Der Durchgang zur Technik in Studio 11 ist frei.
