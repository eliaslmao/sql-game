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

Am 12.12.2026 abgeschlossen. Der Einstieg ist [Nachtschicht starten.html](<../Nachtschicht starten.html>). [README.md](README.md) enthält Steuerung, Minutenbudget je Kapitel, Testbefehle und die fachlichen Grenzen.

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

## Erweiterung · Einstellungen, Fundbüro-Theke und neue Möblierung (14.12.2026)

- [x] Zahnrad statt ☰. Die Einstellungen zeigen Ton & Musik direkt, darunter Vollbild, Falljournal, SQL-Lexikon, Karte und Spielhilfe. Pause und Fundbüro erreicht man nur noch im Raum.
- [x] SQL-Lexikon: Pfeil ← oben links und „Zurück“ führen zur Artikelübersicht.
- [x] Kleinere Schilder und Namen. Der Interaktionshinweis ist eine kleine E-Taste mit Namen statt eines großen Schilds.
- [x] Fundbüro-Theke als eigene Oberfläche: Messingschild, Kofferanhänger für die zehn Spuren, Suchauftrag als Karteikarte mit Fortschritt und Stempel.
- [x] Studio 11 neu möbliert: Doppeltisch quer zum Fenster (kein Blendlicht), Empfang gegenüber dem Eingang, Lounge mit Teppich, Sofa, Beistelltisch, Automat und Wasserspender, Server und Aktenschrank als Reihe, Nikas Tisch an der Wand.
- [x] Zuhause neu möbliert: Schreibtisch quer zum Fenster an der linken Wand, Bett mit Kopfende an der rechten Wand und Blick zur Tür, Kleiderschrank an der Wand.

## Erweiterung · Möbel an die Wände, Mixer, Icons und Vorlesen (14.12.2026)

- [x] Studio 11: Sofa um 180° gedreht an der unteren Wand, Lampe daneben per Klick oder E schaltbar (Zustand bleibt gespeichert), Automat seitlich an der linken Wand, Wasserspender und Papierkorb unter der Pinnwand, Empfang gedreht (Juna schaut zum Ausgang), Kaffeetheke an der Außenwand.
- [x] Einstellungen: nur Regler, Lautsprecher-Symbol zum Stummschalten, „Zurücksetzen“ und der Schalter „Vorgeschichte automatisch vorlesen“. „Nur Regen“ entfällt. Die Regler sind im Stil der übrigen Oberfläche gestaltet.
- [x] Vollbild: Chromium-Browser geben Esc per Keyboard Lock ans Spiel. Esc schließt Fenster, Gedrückthalten oder „Vollbild verlassen“ beendet das Vollbild.
- [x] Münze und Wissenspunkt als Pixel-Icons (Münze ohne schwarzen Rand, WP-Edelstein in dunklerem Blau).
- [x] Gesprächsauswahl untereinander, W/S oder Pfeiltasten wählen, Leertaste oder Enter bestätigt.
- [x] Missionsfenster: „Die Geschichte bisher“ steht offen da, mit einem Vorlese-Knopf, Sprecherbildern und Hervorhebung der gerade gelesenen Zeile.
- [x] Regen drinnen: „Rain and Thunder Loop“ von DoKashiteru (CC-BY 3.0, Nennung in README, Spielhilfe und dist/rain-CREDITS.txt). Draußen bleibt der CC0-Feldregen. Beim Raumwechsel blenden beide ineinander. Die YouTube-Videos wurden wegen Urheberrecht nicht verwendet.

## Erweiterung · Botengänge und Plan für TP3 (14.12.2026)

- [x] Botengänge als eigenes System: chains.js mit Orten, Gegenständen und Schritten (Gespräch, Abfrage, Drucken, Übergabe), courier.js für Dialoge, Werkbank, Tasche und Zielanzeige. Der Fortschritt liegt im Spielstand unter `errands`.
- [x] Probekette „Funkstille“ nach Fall 1: Serverausfall, Ausdruck am neuen Drucker im Technikraum, Übergabe an Tarek (neu, Studio 12), Abfrage für Hanne am Obststand, drei Äpfel zurück zu Tarek. Danach hängt die Liste in Studio 12 an der Wand und Tarek erinnert sich.
- [x] Grünes ✉ für Botengänge auf Figuren, Türen, Kinoplatz und Stadtplan, eigener Eintrag in der Legende. Getragene Gegenstände sind an der Spielfigur zu sehen. Server-LEDs blinken rot, solange die Server ausgefallen sind.
- [x] Tests: chains.test.js (Logik, richtige Lösung, gleichwertige Variante, typischer Fehler) und courier.mjs (ganze Kette im Browser). hud.mjs misst jetzt auch Tasche und Zielanzeige.
- [x] LERNPLAN-TP3.md mit allen 67 TP3-Punkten, Prüfart im Spiel (49 auto, 14 teils, 4 Papier) und Bau-Reihenfolge. STORY-TP3.md als Entwurf für Akt III „Festivalwoche“ mit den Kapiteln 11–19.
- [ ] In „Funkstille“ sprechen Hanne nach der Abfrage und Tarek bei der Rückkehr. Die übrigen Texte der Kette sind offen.
- [x] Akt III bauen, nach Freigabe des Entwurfs: Kapitel XI ist gebaut (siehe unten).
- [x] Kapitel XII–XIX sind gebaut.
- [ ] Danach je ein Botengang für die TP2-Kapitel.

## Akt III · Kapitel XI „Die doppelte Kasse“ (14.12.2026)

- [x] Fälle 87–95 (act7.js) zu TP3-56 bis TP3-64: Anomalien auslösen, vier Integritätsarten, FDs an Daten prüfen und widerlegen, Hülle und Schlüsselkandidaten, 1NF bis 3NF mit echter Zerlegung (`CREATE TABLE`, `INSERT … SELECT`, Schema- und Inhaltsvergleich), Verbundtreue mit `MINUS`, BCNF, σ/π/⋈ nach SQL, Hannes Lieferliste als Ersatz für Übung_03, Helferdienstplan als Ersatz für das Krankenhaus-Beispiel.
- [x] Neue Aufgabenart für Hülle und Schlüssel (normal.js): Mengen wie `{gast, film}`, Rückmeldung zu fehlenden oder überflüssigen Attributen, zu Superschlüsseln und fehlenden weiteren Schlüsseln. In der Werkbank stehen Relation und FDs in einem eigenen Block.
- [x] Neue Übungstabellen festival, film, saal, lieferung und dienst mit zwei Datenständen, Nebenmissionen und Quizfragen für jedes Thema, Lexikonartikel mit TP3-Kennung und den Quellen P19–P39 (plan.mjs liest beide Lernpläne).
- [x] Botengang „Die neue Tafel“ nach Fall 91: Hanne → Abfrage an Aris Kasse → Drucker → Hanne. Danach hängt am Obststand eine neue Preistafel.
- [x] Spielende: Abspann nach Fall 86 mit Ausblick auf Akt III, nach Fall 95 „Fortsetzung folgt“. Das Schild in Studio 11 zeigt ab Fall 87 „FESTIVAL“.
- [x] Tests: normal.test.js, Varianten für alle neuen Schritte in campaign.test.js, chains.test.js für die neue Kette, journey.mjs spielt alle 95 Fälle.
- [ ] Ari spricht den Auftrag in Fall 87. Die übrigen Haupttexte von Kapitel XI sind offen.
- [ ] Begründungen, die in der Prüfung frei geschrieben werden (TP3-60, 63, 64), prüft das Spiel nur als Auswahlfragen.

## Akt III · Kapitel XII „Das Whiteboard“ (14.12.2026)

- [x] Fälle 96–105 (act8.js) zu TP3-39 bis TP3-48: Begriffe aus Tareks Notizen zuordnen, Kursnotation nach Chen an einer nummerierten Skizze, Kardinalitäten 1, c, m, cm (der Buchstabe neben einer Entitätsmenge zählt ihre Elemente pro Element der anderen Seite), Regelfehler finden, Beziehungsattribut, rekursive und ternäre Beziehung, Generalisierung mit disjunkt/überlappend und vollständig/unvollständig, historischer Preis mit einer Abfrage über festival und film.
- [x] Neue Aufgabenart Zuordnung (erm.js): ein Auswahlfeld pro Zeile, Bewertung mit der ersten falschen Zeile und ihrem Grund, Entwurf bleibt nach Neuladen erhalten. Chen-Skizzen werden als SVG gezeichnet (Rechteck, Raute, Oval, unterstrichener Schlüssel, Generalisierungsdreieck, Nummern).
- [x] Papierübungen Raststätte (20 Min.), Pizzaservice (30 Min.) und Musikverein (25 Min.) als eigene Kursvarianten. Das Zeitlimit ist fest, danach erscheint Tareks Lösungsvorschlag zum Vergleich mit der eigenen Zeichnung.
- [x] Botengang „Leere Marker“ nach Fall 96: Tarek → Abfrage an Junas Rechner (neue Tabelle fundsache, `LIKE 'Marker%'` und `IS NULL`) → Fundbüro-Theke → Tarek. Neue Schrittart `take` für Gegenstände, die man irgendwo abholt.
- [x] Studio 12 hat ein Whiteboard: ab Fall 89 mit Pfeilen, ab Fall 96 mit einer ERM-Skizze, nach dem Botengang in Farbe.
- [x] Hat eine Kollegin eine offene Fehlersuche, blockiert die Anfrage nicht mehr den Botengang, der bei ihr wartet. Die Anfrage wartet dann am Postfach.
- [x] Tests: erm.test.js, Varianten für alle neuen Schritte in campaign.test.js, chains.test.js für die neue Kette, journey.mjs spielt alle 105 Fälle und prüft eine falsche Zuordnung.
- [ ] Gezeichnet wird auf Papier. Das Spiel prüft nur die Angaben aus der Zeichnung, nicht die Zeichnung selbst.
- [ ] Die Leserichtung der Kardinalitäten und das Generalisierungssymbol sind gegen F31 zu prüfen. Die Kursfolien lagen nicht vor.

## Akt III · Kapitel XIII „Vom Bild zur Tabelle“ (14.12.2026)

- [x] Fälle 106–112 (act9.js) zu TP3-49 bis TP3-55: Regel 1 (eine Tabelle pro Entitätsmenge, notfalls mit neuer ID), Regel 3 (Zwischentabelle ticket mit zusammengesetztem Schlüssel), Regel 4 (fk_saal in film, Beziehungsattribut ab, rekursiver Verweis bei helfer), Regel 5 (fk_saal in saalwart mit UNIQUE), Regel 6 (presse und crew mit dem Schlüssel des Gasts). Dazu Abfragen über die neuen Tabellen.
- [x] Neue Aufgabenart Schema in Textform (rdm.js): `Film (_titel_, dauer, #saal)`. Die Abgabe vergleicht Tabellen, Primärschlüssel, Fremdschlüssel mit Ziel und weitere Attribute und nennt den ersten Fehler. Groß- und Kleinschreibung, Umlaute und Reihenfolge sind egal. Nach dem Lösen zeigt das Spiel Tareks Lösung mit unterstrichenen Schlüsseln.
- [x] Übung Raststätte als Tabellen als eigene Variante mit Preis und Steuersatz zum Rechnungszeitpunkt in der Position.
- [x] Botengang „Der erste Festivalpass“ nach Fall 110: Juna → Buchungsterminal in Studio 12 (JOIN über gast, ticket, vorstellung und film, nach beginn sortiert) → Drucker → Mira am Eingang von Studio 11.
- [x] Studio 12 hat ab Fall 106 ein Buchungsterminal, das ab Fall 110 leuchtet. Nach dem Botengang hängt ein Foto des Passes am Whiteboard.
- [x] Tests: rdm.test.js, Varianten für alle neuen Schritte in campaign.test.js, chains.test.js für die neue Kette, journey.mjs spielt alle 112 Fälle.
- [ ] Nummerierung der Regeln (1, 3, 4, 5, 6) und die Seite des Fremdschlüssels bei einfach-komplex sind gegen F33 zu prüfen. Die Kursfolien lagen nicht vor.
- [ ] Mira spricht beim Erhalt des Festivalpasses. Die übrigen Texte von Kapitel XIII sind offen.

## Akt III · Kapitel XIV „Der Katalog“ (14.12.2026)

- [x] Neun Fälle 113–121 mit 18 Schritten zu TP3-01 bis TP3-09 in act10.js. Hinzu kommen 18 Quizfragen, Lexikonartikel, Tipps und Schichtbuchseiten.
- [x] Lokale Kurssimulation in xml.js für Wohlgeformtheit, Datenvergleich und DTD-Gültigkeit. Der Prüfer nennt den ersten Fehler und vergleicht auch die erlaubten Kindfolgen und die Wertlisten.
- [x] Eigene Übungen zu Ü17–Ü20 mit Archivpersonal, Filmkatalog und zwei Toprast-Rechnungen.
- [x] Begehbares Archiv hinter dem Fundbüro. Nach Fall 119 führt „Der Stick“ von Ida zu Nika im Technikraum und zurück. Nach Fall 121 leuchtet der Katalog und Sam meldet sich.
- [x] Prüfertests in xml.test.js, Varianten für alle Schritte, Botengang in chains.test.js und courier.mjs, Fehlversuche und gleichwertige Abgaben in journey.mjs.
- [ ] Gegen F18 und Ü17–Ü20 prüfen, welche Elementnamen, Attribute und DTD-Deklarationen der Kurs verlangt. D12 und D13 für die Struktur der Originaldaten abgleichen.

Neue Sätze bleiben Text.
## Akt III · Kapitel XV „Sams App“ (14.12.2026)

- [x] Fälle 122–126 (act11.js) zu TP3-10 bis TP3-14: eine Tabellenzeile als Objekt und die Tabelle als Liste, Datentypen mit null, true und false und Datum als Text, verschachtelt gegen referenzierend, Sams kaputte Dateien reparieren, JSON gegen XML und eine Übung mit zwei Tabellen in einem Dokument.
- [x] Neue Aufgabenart JSON (json.js): `JSON.parse` prüft die Schreibweise, typische Fehler bekommen eine eigene Meldung mit Zeile. „Ausführen“ zeigt jeden Wert mit Pfad und Typ. Die Abgabe vergleicht die Struktur, Schlüsselreihenfolge egal, Listen in beliebiger Reihenfolge, außer der Auftrag verlangt eine. Reparaturaufgaben starten mit Sams kaputter Datei im Editor.
- [x] Botengang „Ein Ticket für Sam“ nach Fall 124: Sam zu Hause → Juna (freie Plätze der Eröffnung per Abfrage) → zurück zu Sam mit dem Ticket.
- [x] Sam sitzt ab Kapitelbeginn zu Hause an einem Klapptisch mit Laptop. Nach dem Botengang zeigt der Bildschirm die App.
- [x] Tests: json.test.js, Varianten für alle neuen Schritte in campaign.test.js, chains.test.js für die neue Kette und courier.mjs für den Botengang im Browser.
- [ ] Die Übung ist eine eigene Variante, Ü21 lag nicht vor.
- [x] Alle Hauptfälle dieses Kapitels sind vertont. Einige Zusatztexte sind offen. Siehe [Aufnahmeprotokoll](VORLESEN.md).

## Akt III · Kapitel XVI „Pfade durch den Katalog“ (14.12.2026)

- [x] Fälle 127–135 in act12.js, TP3-15 bis TP3-23, 28 Schritte, 18 Quizfragen, neun Lexikonartikel, Gespräche, Tipps und Schichtbuchseiten.
- [x] xpath.js nutzt parseXML aus Kapitel XIV. Getrennte Vorschau und Bewertung auf zwei XML-Dateien. Die lokale Simulation unterstützt Elternschritte, Positionsfilter, Zählung, Summen und FLWOR.
- [x] Oracle-Druckprobe als Auswahlaufgabe. Botengang „Pressemappe“ ab Abschluss von Fall 131 mit SQL, Ausdruck, Unterschrift und Ablage in Studio 12. Nach Fall 135 leuchtet am Empfang „VORVERKAUF“.
- [x] Tests für gleichwertige Ausdrücke, Fehlversuche, zweite Dokumente und die Übergabe der Pressemappe.
- [ ] Eigene Übungen mit F20, F21, Ü22–Ü25, D12 und D13 abgleichen. SQL/XML im Unterrichtssystem ausführen.

## Akt III · Kapitel XVII „Wenn das Netz reißt“ (14.12.2026)

- [x] Fälle 136–142 (act13.js) zu TP3-24 bis TP3-30: vertikal und horizontal skalieren, ACID gegen BASE, CAP bei einer Netzpartition, Replikation und Sharding, die vier NoSQL-Kategorien, MapReduce von Hand und eine Vergleichstabelle SQL gegen NoSQL.
- [x] Echte SQL-Schritte: Doppelverkäufe nach der Partition (GROUP BY, HAVING) und Reduce als Wortzählung (GROUP BY, COUNT, ORDER BY). Neue Tabellen verkauf, feedback, bestellt und geliefert mit zwei Datenvarianten.
- [x] Botengang „Zweiter Schrank“ nach Fall 138: Nika → Terminal in Studio 12 (MINUS) → Ari unterschreibt → Tarek schließt den Spiegel an. Der Schrank steht danach in Studio 12.
- [x] Tests: Varianten über campaign.test.js, chains.test.js (Kette und Abfrage mit Variante und Fehlversuch), courier.mjs (Botengang im Browser).
- [ ] Die Kursfolien F22–F24 lagen nicht vor. Begriffe und Beispiele gegen die Folien prüfen. Die Vergleichstabelle ist eine eigene Übung.
- [x] Alle Hauptfälle dieses Kapitels sind vertont. Einige Zusatztexte sind offen. Siehe [Aufnahmeprotokoll](VORLESEN.md).
## Akt III · Kapitel XVIII „Messwerte“ (14.12.2026)

- [x] Fälle 143–150 (act-messwerte.js) zu TP3-31 bis TP3-38: MongoDB-CRUD an Junas Gästefeedback, Filteroperatoren mit sort und limit, Film mit eingebettetem Feedback (JSON-Aufgabe, Auswahlfrage und Abfrage mit Pfad), InfluxDB anlegen und im Line Protocol schreiben, Measurement, Tags, Fields und Timestamp mit InfluxQL, die Rollen im TIG-Stack, der MongoDB-Spickzettel im Spiel statt im Mongo Playground und eine Übung ohne Lösung zum Kühlraum.
- [x] Zwei neue Aufgabenarten, beide als **Simulation** im Browser gekennzeichnet: mongo.js (MongoDB-Shell auf Sammlungen im Speicher, eigener Parser ohne eval, insertOne/insertMany, find mit Filter, Projektion, sort, limit, findOne, updateOne/updateMany mit $set, $unset, $inc, deleteOne/deleteMany, countDocuments) und influx.js (InfluxDB-1.x-Konsole mit CREATE/DROP DATABASE, USE, SHOW DATABASES/MEASUREMENTS/TAG KEYS/FIELD KEYS, INSERT im Line Protocol und SELECT mit WHERE, mean/max/min/count/sum/first/last, GROUP BY Tag, ORDER BY time DESC und LIMIT). Bewertet wird das Ergebnis oder der Zustand am Ende, auf zwei Datenständen. Typische Fehler bekommen eine eigene deutsche Meldung, auch zum Unterschied zwischen Tag und Field.
- [x] Neue Beispieldaten in seeds.js: Feedback-Dokumente mit wechselnden Feldern und Temperaturen aus Hannes Kühlraum und Lager, je zwei Varianten.
- [x] Botengang „Der Sensor“ nach Fall 145: Nika gibt dir den Sensor → Hanne am Obststand → Abfrage am neuen Monitor im Technikraum (InfluxQL) → Drucker → Kurve zu Hanne.
- [x] Im Technikraum steht ab Fall 145 ein Monitor. Nach dem Botengang oder nach dem Kapitel zeigt er zwei Kurven und die rote 8-Grad-Linie.
- [x] Tests: mongo.test.js, influx.test.js, Varianten für alle neuen Schritte in campaign.test.js, chains.test.js für die neue Kette und courier.mjs für den Botengang im Browser.
- [ ] Telegraf und Grafana laufen nicht im Spiel. Ihre Rollen übst du an Zuordnungen und Entscheidungen.
- [ ] Die Konsolen können nur den Kursumfang. GROUP BY time(), Regex-Vergleiche, Aggregation und Map-Reduce in MongoDB fehlen.
- [ ] Die Übung (Fall 150) ist eine eigene Variante, Ü26 und D14 (InfluxDB_Commands.txt) lagen nicht vor.
- [x] Alle Hauptfälle dieses Kapitels sind vertont. Einige Zusatztexte sind offen. Siehe [Aufnahmeprotokoll](VORLESEN.md).

## Akt III · Kapitel XIX „Die Eröffnung“ (15.12.2026)

- [x] Fälle 151–153 (act-eroeffnung.js) zu TP3-65 bis TP3-67: zweiter Merkzettel aus dem Kopf (Themenprüfung, mindestens 200 Zeichen, danach Vergleich), Toprast-ERM in 30 Minuten auf Papier mit Folgefrage, Generalprobe mit SQL, ERM, Schlüsseln und XML/DTD.
- [x] Generalprobe ohne „Kurz erklärt“ und ohne Hinweise (`rehearsal: true`).
- [x] Abspann „Die Eröffnung · Akt III abgeschlossen“ nach dem letzten Fall, im Falljournal als „Abspann Akt III“ wiederholbar.
- [x] Tests: eroeffnung.test.js, journey.mjs prüft den Abspann am Ende der Tour.
- [ ] Ü10, Ü17, Ü29, Ü30 und Ü33 lagen nicht vor. Die Aufgaben sind eigene Varianten.
- [x] Alle Hauptfälle dieses Kapitels sind vertont. Einige Zusatztexte sind offen. Siehe [Aufnahmeprotokoll](VORLESEN.md).

## Vertonung der Festivalwoche und der Botengänge (15.12.2026)

- [x] Aufnahmeplan für alle 67 Fälle, neun Botengänge und den Abspann ergänzt. Alle fünf neuen Figuren und der Erzähler haben je eine Probe. Ida erinnert sich an den Stick. Zwei weitere Gespräche sind aufgenommen. Der Zeitabgleich umfasst 1.090 Dateien.
- [x] 616 weitere Aufnahmen ergänzt und synchronisiert. Die 67 Hauptfälle, die Botengänge und der Abspann sind vollständig vertont. 221 Zusatztexte bleiben offen, siehe [VORLESEN.md](VORLESEN.md).
- [x] 429 von 429 Tests, Build und Chrome mit „153/153 browser ok“ und Exit-Code 0. Die Wiedergabe aller acht neuen Dateien wurde stumm geprüft.
- [ ] Firefox blieb beim ersten Tab mit `SpawnTarget` ungeprüft.

- [x] Fortsetzung der Vertonung mit 429 bestandenen Tests, Build und 616 in Chrome geladenen MP3s geprüft. Firefox brach erneut vor dem Laden des Spiels ab.

## Feinschliff am Büro, Skilltree und an der Tasche (15.12.2026)

- [x] Studio 11: Sofa von vorn mit Lampe und Teppich hinten an der Wand, Empfang unten neben dem Eingang, „GAMES“ in Pixelschrift auf dem Spielautomaten, kleine Wegweiser an der Wand statt großer Raumschilder, der Ort steht oben in der Leiste, Pflanze daneben entfernt. Der Wasserspender antwortet und blubbert.
- [x] Fundbüro: Krimskrams-Kiste mit zwölf Fundstücken statt der Garderobe. Koffer und Paketregale antworten. Texte und Bilder in poke.js.
- [x] Skilltree: 57 Skills in sechs geordneten Ästen rund um die Mitte, keine Linien kreuzen sich. Der kleinste Zoom (34 %) zeigt den ganzen Baum, dahinter bleibt Platz zum Verschieben. Hochkant dreht sich der Baum.
- [x] Skills über dem eigenen Level zeigen nur Namen und Level. Crewkarten tragen bis dahin ein Schloss, das sich beim Erreichen einmal öffnet.
- [x] Orte zeigen ihr Level und das Münzsymbol. Die Tasche ist ein Raster mit zwölf Fächern.
- [x] Pinnwand: zwölf bis vierzehn Zettel mit Pixelbildern und Kommentaren der Crew (pinboard.js). Einige ändern sich mit der Geschichte. Die Spurensuche startet nur noch im Fundbüro.
- [ ] Die 25 neuen Texte haben noch keine Stimme, siehe [VORLESEN.md](VORLESEN.md).
