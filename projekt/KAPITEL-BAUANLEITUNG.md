# Bauanleitung für die Kapitel von Akt III

Diese Anleitung beschreibt, wie ein Kapitel von Akt III „Festivalwoche“ gebaut wird. Sie gilt für jeden Agenten, der am Projekt arbeitet (Claude Code oder Codex). Lies vorher [AGENTS.md](../AGENTS.md), den [TP3-Lernplan](LERNPLAN-TP3.md) und den [Story-Entwurf](STORY-TP3.md).

## Stand

- Gebaut: XI „Die doppelte Kasse“ (Fälle 87–95), XII „Das Whiteboard“ (96–105), XIII „Vom Bild zur Tabelle“ (106–112), XIV „Der Katalog“ (113–121, Codex), XV „Sams App“ (122–126, Claude), XVI „Pfade durch den Katalog“ (127–135, Codex), XVII „Wenn das Netz reißt“ (136–142, Claude), XVIII „Messwerte“ (143–150, Claude-Subagent) und XIX „Die Eröffnung“ (151–153, Claude). Zusammengeführt am 14. und 15.12.2026.
- Abgeschlossen am 15.12.2026. Alle Hauptfälle, Botengänge und der Abspann von Akt III sind vertont. 246 Zusatztexte (Nebenaufgaben, Bitten, Lerntipps und Büro-Gegenstände) laufen als Text. Elias möchte sie später nachholen. Die Liste steht in [VORLESEN.md](VORLESEN.md), der Ablauf im [Auftrag](CODEX-AUFTRAG-VERTONUNG.md).
- Fall `PREMIERE + 1 + i` übt den Punkt `tp3Goals[i]` aus [story.js](story.js). Ein Fall pro Checklistenpunkt, die Nummern laufen fortlaufend weiter.

## Parallele Arbeit (ab 14.12.2026)

Codex, Claude und ein Claude-Subagent bauen gleichzeitig. Claude führt die Kapitel der Reihe nach zusammen, weil die Fallnummern lückenlos sein müssen.

| Kapitel | Fälle | TP3 | Wer | Ordner | Stand |
|---|---|---|---|---|---|
| XIV · Der Katalog (XML, DTD) | 113–121 | 01–09 | Codex | `SQL Game` | fertig |
| XV · Sams App (JSON) | 122–126 | 10–14 | Claude | `SQL Game - Kapitel XV` | fertig |
| XVI · Pfade durch den Katalog (XPath, XQuery) | 127–135 | 15–23 | Codex | `SQL Game` | fertig, zusammengeführt |
| XVII · Wenn das Netz reißt (NoSQL, CAP, BASE) | 136–142 | 24–30 | Claude | `SQL Game - Kapitel XV` | fertig, zusammengeführt |
| XVIII · Messwerte (MongoDB, InfluxDB, TIG) | 143–150 | 31–38 | Claude-Subagent | `SQL Game - Kapitel XVIII` | fertig, zusammengeführt |
| XIX · Eröffnung (Generalprobe) | 151–153 | 65–67 | Claude, Prüfung Codex | `SQL Game - Kapitel XIX` | fertig, zusammengeführt |

- Jeder Agent arbeitet nur in seinem Ordner und nur an seinem Kapitel. Die Kopien `SQL Game - Kapitel XV` und `SQL Game - Kapitel XVIII` bleiben für Codex tabu.
- Dateinamen der Fälle: act10.js (XIV), act11.js (XV), act12.js (XVI), act13.js (XVII), act-messwerte.js (XVIII), act-eroeffnung.js (XIX).
- Nach XIX vertont Codex alle neuen Sätze von Akt III mit ElevenLabs (eigener Auftrag, erst wenn Elias' Kapitel alle fertig sind).

## Regeln

- **Ein Kapitel pro Auftrag.** Danach anhalten und berichten. Die zwei Agenten arbeiten nie gleichzeitig an denselben Dateien.
- **Nichts committen**, außer Elias verlangt es ausdrücklich.
- **Keine Sprachaufnahmen erzeugen** (ElevenLabs kostet Geld). Neue Sätze bleiben Text.
- Alles für Spielende ist auf Deutsch, in kurzen, klaren Sätzen. Code-Kommentare auf Englisch.
- Fehlen Originaldateien des Kurses (Übungen, Folien, Vorlagen), baue eine **eigene Variante** und kennzeichne sie in LERNPLAN-TP3.md und README.md.
- Dialektabweichungen oder Simulationen (z. B. XML-Prüfung im Browser statt in Oracle) ausdrücklich kennzeichnen.
- Elias' Spielstand in der Vorschau (`localStorage` `nachtschicht-1`) vor einem Playtest sichern und danach wiederherstellen.

- **Tests ohne Ton:** Alle Browsertests starten Chrome mit `--mute-audio` und Firefox mit `media.volume_scale = 0`. Neue Testskripte übernehmen das. Die Stummschaltung im Spiel selbst bitte nicht in Tests setzen: Sie schaltet auch das Vorlesen ab und verändert den Ablauf der Dialoge. Elias soll beim Testen nichts hören.

## Vorbild

Kapitel XIII ist das beste Vorbild: [act9.js](act9.js) (Fälle), [rdm.js](rdm.js) (neue Aufgabenart mit eigener Bewertung) und [rdm.test.js](rdm.test.js). Kapitel XII zeigt Auswahl-, Zuordnungs- und Papieraufgaben ([act8.js](act8.js), [erm.js](erm.js)).

## Was ein Kapitel braucht

1. **Fälle** in einer neuen Datei `act10.js`, `act11.js` usw. mit `mission(id, title, actor, line, aftermath, ...steps)` und `sql(tables, prompt, answer, lesson, example, hint, options)`. Figuren: 0 Juna, 1 Milo, 2 Nika, 3 Ari. Jeder Fall zeigt zuerst die Übung, Hilfen erst auf Wunsch. Jeder Schritt bekommt eine Antwort, die das Spiel prüfen kann.
2. **Neue Aufgabenart**, falls nötig (z. B. XML auf Wohlgeformtheit prüfen und gegen eine DTD validieren). Eigene Datei wie rdm.js mit einer Bewertungsfunktion, die eine Ergebnistabelle und eine konkrete deutsche Fehlermeldung zum ersten Fehler liefert. Anbinden in [engine.js](engine.js) (Route wie `if (task.rdm) …`), [clock.js](clock.js) (Zeitlimit) und [game.js](game.js) (Platzhalter, Überschrift, Lösungsanzeige wie „Tareks Lösung“). Styles in [style.css](style.css).
3. **Einbinden:** [story.js](story.js) (`chapters`, `bounds`, `tp3Goals` ergänzen), [campaign.js](campaign.js) (`import './act10.js'`).
4. **Beispieldaten** in [seeds.js](seeds.js), falls SQL-Schritte neue Tabellen brauchen. Jede Tabelle mit zwei Varianten, damit fest eingetragene Antworten auffallen.
5. **Varianten** in [variants.js](variants.js): für jeden Schritt eine gleichwertige Lösung und einen plausiblen Fehlversuch (der Test in campaign.test.js verlangt das).
6. **Nebeninhalte pro Fall:** Thema und zwei Quizfragen in [errands.js](errands.js), ein Anlass in [requests.js](requests.js), ein Schritt-für-Schritt-Tipp in [teacher-lines.js](teacher-lines.js), eine Einführung im Lexikon in [handbook.js](handbook.js).
7. **Storybook:** In [STORYBOOK.md](STORYBOOK.md) eine Seite pro Fall (`Nr. Anfang | Ende`, CRLF-Zeilenenden). Der Build bricht ab, wenn Seiten fehlen.
8. **Botengang** aus STORY-TP3.md in [chains.js](chains.js) (`after`, Schritte talk/sql/print/give/take, Belohnung), Test in [chains.test.js](chains.test.js), Browsertest in [courier.mjs](courier.mjs). Neue Orte oder Figuren in [office.js](office.js) zeichnen (Marker ✉, `nearby`, Klick-Route) und in `interact` in game.js anbinden. Symbole in [courier.js](courier.js).
9. **Welt:** eine sichtbare Veränderung im Büro nach dem Kapitel. Den Text in `sequel()` in game.js auf das nächste Kapitel umstellen.
10. **Zähler** in [dialect.test.js](dialect.test.js) anpassen (Lernziele, Schritte).
11. **Doku:** README.md (Kapitelabsatz, Tabellenzeile, Summen, Artikelzahl), PHASEN.md (Kapitelabschnitt mit Häkchen und offenen Punkten), LERNPLAN-TP3.md (`→ Fall N` hinter jedem Punkt, „Im Spiel gebaut“-Notiz) und STORY-TP3.md („Gebaut“-Notiz mit Abweichungen).

## Prüfen

Alle Befehle im Ordner `projekt` ausführen.

```
npx prettier --write <geänderte Dateien> --no-semi --single-quote
npm test
npm run build
npm run browser
npm run firefox
```

- `npm test` muss vollständig grün sein. Die Browsersuite muss am Ende „N/N browser ok“ melden (N = letzte Fallnummer) und mit Exit-Code 0 enden.
- Danach den neuen Fall im Browser spielen: einen Fehlversuch, eine gleichwertige Lösung und den Botengang. Der Vorschauserver liefert nur `dist/index.html` aus, also nach jedem Build neu laden.

## Bericht

Kurz auf Deutsch: welche Fälle und Dateien neu sind, was getestet wurde (mit Ergebnissen), welche eigenen Varianten und Simulationen es gibt und was Elias gegen die Kursfolien prüfen sollte.
