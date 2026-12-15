# Codex-Auftrag: Akt III vertonen und Firefox prüfen

**Stand (15.12.2026):** Alle Kapitel bis XIX sind im Hauptordner `SQL Game` zusammengeführt: 153 Fälle, 338 Schritte, sieben Botengänge aus Akt III und davor. `npm test` 426/426. Arbeite nur in diesem Ordner. Claude ändert hier währenddessen keine Spieltexte.

Bitte vertone jetzt alle neuen Texte von Akt III „Festivalwoche“ mit ElevenLabs, so wie Elias es sich vorstellt und wie du es aus den bisherigen Serien kennst.

Elias hat das ausdrücklich entschieden: Nach Kapitel XIX sollen alle neuen Kapitel eine Sprachausgabe bekommen, und dann ist das Projekt fertig. Du hast seine Plugins und weißt, wie die Aufnahmen gemacht werden.

Lies zuerst VORLESEN.md, voice-plan.mjs, voice-budget.mjs und KAPITEL-BAUANLEITUNG.md.

Umfang:
- Alle Fälle ab 87 (Kapitel XI bis XIX, Fälle 87–153): Auftrag (`line`), Übergabe (`aftermath`), Aufgabentexte, erzählte Einstiege und Ausblicke aus STORYBOOK.md, Bitten (requests.js), Herrn Kerns Einstiege und Lerntipps.
- Die Botengänge aus chains.js (alle Schritte, `radio`, `memory`, `hello`) und die neuen Figuren: Tarek, Ida, Sam, Mira und Hanne. Wähle für jede neue Figur eine passende, gut unterscheidbare deutsche Stimme und trage sie in VORLESEN.md ein.
- Der neue Abspann nach Fall 153 („Die Eröffnung · Akt III abgeschlossen“).
- `node voice-budget.mjs --pending` zeigt, was noch offen ist. Erweitere voice-plan.mjs, falls Gruppen fehlen (z. B. Botengänge oder neue Figuren), damit am Ende 0 offen gemeldet wird.

Vorgehen:
- Nimm zuerst ein kleines Probepaket auf (je eine Zeile pro neuer Figur und eine Erzählerzeile) und prüfe Aussprache von SQL-Begriffen, Zahlen und Abkürzungen (XML, JSON, XPath, MongoDB, InfluxDB, CAP, BASE). Schreibe Abkürzungen und Zahlen für die Aufnahme aus, wie bei den Fällen 1, 6, 11, 45, 52 und 54, ohne den Text im Spiel zu ändern.
- Danach den Rest in Paketen. Halte Credits und Zeichen pro Paket in VORLESEN.md fest, wie bei den bisherigen Serien.
- Danach `node voice-timing.mjs` für die neuen Dateien, damit Text und Stimme im Gleichlauf laufen.

Regeln:
- Kein API-Schlüssel ins Spiel, in Dateien oder Logs.
- Nichts committen.
- Tests ohne Ton: Alle Browsertests starten stumm (Chrome `--mute-audio`, Firefox `media.volume_scale` 0). Hör dir Proben nur an, wenn Elias das will; die Prüfung erfolgt über Dateien und Tests.

Fertig ist der Auftrag, wenn `node voice-budget.mjs --pending` 0 offene Aufnahmen meldet, `npm test` grün ist, `npm run build` läuft und `npm run browser` sowie `npm run firefox` mit „153/153 browser ok“ enden. Berichte dann kurz auf Deutsch: Zahl der Aufnahmen, verbrauchte Credits, gewählte Stimmen für die neuen Figuren und alles, was Elias sich anhören sollte.


## Ergänzungen

- `node voice-budget.mjs --pending` meldet derzeit 402 offene Aufnahmen mit 33.954 Zeichen. Darin fehlen noch die Gespräche der Fälle 87–153 (`line`, `aftermath`), ihre Hauptaufgaben, die Botengänge aus `chains.js`, die neuen Begrüßungen und der Abspann. Nimm sie zuerst in die Planung auf und nenne im Log die endgültige Zeichenzahl, bevor du aufnimmst.
- Benutze den bereits eingerichteten ElevenLabs-Zugang (MCP-Server `elevenlabs_2` oder dein Plugin). Kaufe keine Credits und ändere kein Abo. Reichen Guthaben oder Zugriff nicht, nimm in dieser Reihenfolge auf: Gespräche, Botengänge, Einstiege und Ausblicke, Aufgaben, Rest. Halte dann an und liste genau auf, was offen ist. Das Spiel muss ohne Aufnahme weiter mit Text laufen.
- Vorhandene 1.082 Aufnahmen nicht neu erzeugen und nicht löschen.
- Formeln, XML, JSON, XPath, MongoDB- und InfluxDB-Befehle nicht Zeichen für Zeichen vorlesen. Sprich den Auftrag, nicht den Code.
- Firefox: In der Kapitelkopie scheiterte der Start beim ersten Tab (SpawnTarget). Frühere Läufe von dir haben in Firefox funktioniert. Versuche es hier erneut, ohne `--dangerously-bypass-approvals-and-sandbox`. Geht es nicht, melde es als nicht geprüft.
- Ändere Spieltexte nur bei echten Fehlern und nenne jede Stelle im Bericht. Aktualisiere am Ende VORLESEN.md (Zahlen, Stimmen, Credits) und den Punkt „noch nicht vertont“ in PHASEN.md.
