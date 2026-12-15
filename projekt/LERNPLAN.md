# Lernplan für Oracle SQL

Quelle ist die gedruckte Grokbot-Checkliste Datenmanagement BWI WS2026 vom 16.11.2026, Seiten 2–11 und 19–28. Die IDs folgen der Reihenfolge im TP2-Block. Die Fälle sind eigene Vorschläge. Der Block dient der Lernplanung. Die genaue Prüfungsabgrenzung ist laut Vorlage offen.

Die Kürzel verweisen auf Folien (F), Übungen (Ü), Demos und Daten (D) sowie Plattformen (P). Die Kursdateien sind in der Vorlage verzeichnet und separat erforderlich. Die Links unten stammen aus der PDF.

## 1. SELECT und integrierte Funktionen

Am Empfang fehlt die Gästeliste. Suche eine Bestätigung und prüfe Datum und Raum.

- [ ] **SQL-01** Ich kann SELECT … FROM … WHERE mit AND/OR/NOT, IN, BETWEEN, LIKE (%, _) und IS NULL schreiben. 〔F7 P4 P5〕
- [ ] **SQL-02** Ich kann Maier/Mayer ohne OR finden, z. B. nachname LIKE 'Ma_er' oder IN ('Maier','Mayer'). 〔F7 Ü6〕
- [ ] **SQL-03** Ich kann DISTINCT, Spaltenaliase (AS Jahresgehalt) und Tabellenaliase einsetzen. 〔F7〕
- [ ] **SQL-04** Ich kann rechnen und verketten: gehalt \* 14 AS jahresgehalt, vorname \|\| ' ' \|\| nachname. 〔F7 F8〕
- [ ] **SQL-05** Ich kann das Alter berechnen: TRUNC(MONTHS_BETWEEN(SYSDATE, geburtsdatum) / 12). 〔F8 P13〕
- [ ] **SQL-06** Ich kann Datumswerte formatieren und vergleichen: TO_CHAR, TO_DATE, ADD_MONTHS, LAST_DAY; Formate DD MM YYYY HH24 MI IW Q. 〔F8 P13〕
- [ ] **SQL-07** Ich kann Geburtstage in einem Zeitraum unabhängig vom Jahr finden: TO_CHAR(gebdat,'MMDD') BETWEEN '0228' AND '0306'. 〔F8〕
- [ ] **SQL-08** Ich kann UPPER, LOWER, SUBSTR, LENGTH, CONCAT verwenden und Ausdrücke mit FROM dual testen. 〔F8 P1〕
- [ ] **SQL-09** Ich vermeide typische Fallen: = NULL, MySQL-Funktionen wie YEAR(), Alias mit Leerzeichen ohne Anführungszeichen, LIKE mit \* statt %. 〔F7 F8〕
- [ ] **SQL-10** Übung_01_01_Select (Flughafen) lösen, ohne die Lösung anzusehen. 〔Ü5 D11 P1〕
- [ ] **SQL-11** Übung_07_2_Select_Flughafen lösen, ohne die Lösung anzusehen. 〔Ü6 D11 P1〕
- [ ] **SQL-12** Übung_07_2_Select_Toprast lösen, ohne die Lösung anzusehen. 〔Ü7 P1〕

## 2. ORDER BY, GROUP BY, HAVING

Die Raumplanung meldet zu wenig Plätze. Zähle gültige Anmeldungen pro Termin und melde überfüllte Räume.

- [ ] **SQL-13** Ich kann nach mehreren Spalten gemischt sortieren: ORDER BY gehalt DESC, nachname, vorname. 〔F9〕
- [ ] **SQL-14** Ich kann COUNT(\*), COUNT(spalte), COUNT(DISTINCT spalte), SUM, AVG, MIN, MAX einsetzen und erklären, warum COUNT(spalte) NULL nicht zählt. 〔F9 P13〕
- [ ] **SQL-15** Ich kann GROUP BY so schreiben, dass jede Nicht-Aggregat-Spalte im SELECT auch im GROUP BY steht (sonst ORA-00979). 〔F9 P13〕
- [ ] **SQL-16** Ich wähle WHERE (filtert Zeilen vor dem Gruppieren) und HAVING (filtert Gruppen danach) richtig. 〔F9 P15〕
- [ ] **SQL-17** Ich kann Häufigkeiten ausgeben, z. B. Nachnamen mit Anzahl, nur mehrfache: HAVING COUNT(\*) > 1 ORDER BY COUNT(\*) DESC. 〔F9 Ü7〕
- [ ] **SQL-18** Ich kann Summen pro Gruppe über Joins bilden (Gesamtsumme je Rechnung, Gepäckgewicht je Flug). 〔F9 Ü10〕
- [ ] **SQL-19** Übung_07_2_Select_Toprast, Aufgaben 9–10, ohne Lösung lösen. 〔Ü7 P1〕
- [ ] **SQL-20** Übung_07_2_Select_Flughafen, Aufgabe 4, ohne Lösung lösen. 〔Ü6 P1〕

## 3. Joins

Gleiche Gäste, Anmeldungen und Räume ab. Wer hat eine Bestätigung, aber keinen Platz?

- [ ] **SQL-21** Ich kann einen Inner Join in allen drei Kurs-Schreibweisen: WHERE a.id = b.fk, JOIN … ON …, JOIN … USING (spalte). 〔F10 F11 P13〕
- [ ] **SQL-22** Ich kann über eine Zwischentabelle joinen (Rechnung → rechn_prod → Produkt) und über vier oder mehr Tabellen. 〔F10 Ü10〕
- [ ] **SQL-23** Ich kann LEFT/RIGHT/FULL OUTER JOIN wählen, wenn «alle (!)» verlangt ist, und die Oracle-Schreibweise (+) lesen. 〔F10 P11 P13〕
- [ ] **SQL-24** Ich kann einen LEFT JOIN über 3 Tabellen schreiben. 〔F10 Ü10 P1〕
- [ ] **SQL-25** Ich kann «ohne Partner» finden: LEFT JOIN … WHERE b.id IS NULL (z. B. Abteilungen ohne Mitarbeiter). 〔F10 F12 P13〕
- [ ] **SQL-26** Ich kann einen Self Join mit zwei Aliasen schreiben (Vorgesetzter, Pilot/Copilot). 〔F10 P13〕
- [ ] **SQL-27** Ich kann Non-Equi-Joins und Datumsbedingungen im Join nutzen (Anschlussflüge 1–12 h: b.abflug BETWEEN a.ankunft + 1/24 AND a.ankunft + 12/24). 〔F10〕
- [ ] **SQL-28** Ich erkläre, warum ein Join ohne Bedingung ein kartesisches Produkt liefert, und setze Bedingungen auf die rechte Seite eines LEFT JOIN nicht in die WHERE-Klausel (sonst wird er zum Inner Join). 〔F10〕
- [ ] **SQL-29** Übung_08_1_Select_Joins lösen, ohne die Lösung anzusehen. 〔Ü8 F12 P1〕
- [ ] **SQL-30** Übung_08_2_Join_Flughafen lösen, ohne die Lösung anzusehen. 〔Ü9 D11 P1〕
- [ ] **SQL-31** Übung_08_2_Join_Toprast lösen, ohne die Lösung anzusehen. 〔Ü10 P1〕
- [ ] **SQL-32** Joins bei Visual JOIN ansehen und optional SQL Murder Mystery spielen. 〔P11 P10〕

## 4. Subselects und Mengenoperationen

Führe beide Terminlisten zusammen und kläre, wer nach der Verlegung noch keine Einladung erhalten hat.

- [ ] **SQL-33** Ich kann Subselects in der SELECT-Liste (ein Wert), im FROM (Inline-View) und im WHERE einsetzen. 〔F13 P13〕
- [ ] **SQL-34** Ich wähle den Operator passend zur Ergebnisgröße: = oder > bei genau einem Wert, IN/ANY/ALL bei mehreren. 〔F13 P15〕
- [ ] **SQL-35** Ich kann EXISTS/NOT EXISTS schreiben und einen korrelierten Subselect erklären, z. B. Gehalt über dem Durchschnitt der eigenen Abteilung. 〔F13 P13〕
- [ ] **SQL-36** Ich kann «die älteste Person» oder «die Rechnung mit der größten Summe» per Subselect mit MIN/MAX lösen. 〔F13 Ü12〕
- [ ] **SQL-37** Ich kann UNION, UNION ALL, INTERSECT und MINUS einsetzen (in Oracle MINUS, nicht EXCEPT). 〔F14 P13〕
- [ ] **SQL-38** Ich kann dieselbe Frage auf drei Wegen lösen: NOT IN, NOT EXISTS, MINUS (oder LEFT JOIN … IS NULL). 〔F13 F14〕
- [ ] **SQL-39** Ich kann Zählungen als Spalten (skalare Subselects) und als Zeilen (UNION) ausgeben. 〔F13 Ü11〕
- [ ] **SQL-40** Ich kenne die Fallen: =(SELECT …) bei mehreren Zeilen ergibt ORA-01427; NOT IN mit einem NULL im Subselect liefert keine Zeile. 〔F13〕
- [ ] **SQL-41** Übung_09_1_Select_Subselects_CQ_Views lösen, ohne die Lösung anzusehen. 〔Ü11 P1〕
- [ ] **SQL-42** Übung_09_2_Subselect_CQ_Toprast lösen, ohne die Lösung anzusehen. 〔Ü12 P1〕
- [ ] **SQL-43** Übung_09_2_Subselects_CQ_Flughafen lösen, ohne die Lösung anzusehen, inkl. Aufgabe 4 (Flug kopieren, Passagier umbuchen). 〔Ü13 P1〕

## 5. DDL und Constraints

Entwirf für das nächste Event ein Schema, das doppelte Anmeldungen verhindert.

- [ ] **SQL-44** Ich kann aus einem RDM ein CREATE TABLE-Skript mit Oracle-Datentypen (VARCHAR2, NUMBER/INTEGER, DATE, CHAR(1)) schreiben, exakt mit den Namen aus dem RDM. 〔F2 P13〕
- [ ] **SQL-45** Ich kann PRIMARY KEY, NOT NULL, UNIQUE, CHECK und FOREIGN KEY … REFERENCES setzen, inline und outline. 〔F3 P13〕
- [ ] **SQL-46** Ich weiß, dass zusammengesetzte PK/UNIQUE nur outline gehen und NOT NULL nur inline, und kann Constraints benennen sowie per ALTER TABLE ADD oder DISABLE ändern. 〔F2 F3〕
- [ ] **SQL-47** Ich kann für jeden Fremdschlüssel begründen, ob ON DELETE CASCADE, ON DELETE SET NULL oder nichts passt. 〔F3 P13〕
- [ ] **SQL-48** Ich kann Tabellen in der richtigen Reihenfolge anlegen und löschen oder DROP TABLE … CASCADE CONSTRAINTS verwenden. 〔F2 D4〕
- [ ] **SQL-49** Ich kann einen CHECK für erlaubte Werte schreiben, z. B. CHECK (geschlecht IN ('m','w')). 〔F3 P13〕
- [ ] **SQL-50** Ich beachte die Kurskonvention: FK-Spalten heißen wie der referenzierte PK mit Präfix fk_; Oracle kennt kein ON UPDATE CASCADE und keinen SELECT in CHECK. 〔F3〕
- [ ] **SQL-51** Übung SQL-DDL - CD-Sammlung ohne Lösung lösen, danach mit den SQL-Skripten und Folien vergleichen. 〔Ü1 D1 P1〕
- [ ] **SQL-52** Übung - DDL - Toprast ohne Lösung lösen, danach mit Lösungsvorschlag und toprast_oracle_\*.sql vergleichen. 〔Ü2 D5 P1〕

## 6. INSERT, UPDATE, DELETE

Übernimm die alten Buchungen und buche die betroffenen Gäste um. Erhalte die Rechnungen.

- [ ] **SQL-53** Ich kann alle drei INSERT-Formen schreiben: INSERT INTO t VALUES (…), mit Spaltenliste und INSERT INTO t (…) SELECT …. 〔F6 P13〕
- [ ] **SQL-54** Ich kann Datumswerte mit TO_DATE('13.12.2005','DD.MM.YYYY') bzw. SYSDATE einfügen. 〔F6 P13〕
- [ ] **SQL-55** Ich kann mehrere Zeilen in Oracle per INSERT ALL INTO … INTO … SELECT \* FROM dual; einfügen. 〔F6〕
- [ ] **SQL-56** Ich kann Daten in FK-Reihenfolge einspielen (erst Eltern-, dann Kindtabelle) und erkläre den Fehler, wenn nicht. 〔F6 Ü4〕
- [ ] **SQL-57** Ich kann UPDATE … SET spalte = (SELECT …) WHERE … schreiben; der Subselect muss genau einen Wert liefern. 〔F6 P13〕
- [ ] **SQL-58** Ich kann DELETE … WHERE fk IN (SELECT …) schreiben und weiß, dass DELETE FROM t; alles löscht. 〔F6 P13〕
- [ ] **SQL-59** Ich kann personenbezogene Daten löschen, ohne Rechnungen zu verlieren (FK auf NULL setzen bzw. ON DELETE SET NULL). 〔Ü4〕
- [ ] **SQL-60** Ich kann einen Datensatz kopieren und Werte ändern, z. B. neuer Flug 1,5 h später: abflugzeit + 1.5/24. 〔Ü13 F6〕
- [ ] **SQL-61** Übung_IUD_FH ohne Lösung lösen (CREATE + INSERT), danach mit Übung_IUD_FH_Lösung vergleichen. 〔Ü3 D8 P1〕
- [ ] **SQL-62** Toprast_Rechnungsdaten_bearbeiten: alle 3 Rechnungen plus Aufgaben 2 und 3 ohne Lösung lösen. 〔Ü4 P1〕

## 7. Views

Gib dem Empfang eine aktuelle Ansicht der Einlassliste. Prüfe, welche Änderungen erlaubt sind.

- [ ] **SQL-63** Ich kann CREATE VIEW name AS SELECT … mit Joins und berechneten Spalten schreiben (Rechnungsposten mit Netto, MwSt, Steuer, Brutto). 〔F4 P13〕
- [ ] **SQL-64** Ich kann DROP VIEW und eine View in weiteren Abfragen bzw. Views verwenden. 〔F4〕
- [ ] **SQL-65** Ich kann erklären, dass eine View keine Daten speichert und Änderungen der Basistabellen sofort sichtbar sind. 〔F4〕
- [ ] **SQL-66** Ich kann aufzählen, wann eine View nicht änderbar ist: Mengenoperatoren, DISTINCT, Aggregate, GROUP BY/ORDER BY, Subselects in der SELECT-Liste, Joins (nur key-preserved Tabellen). 〔F4〕
- [ ] **SQL-67** Ich kann vorhersagen und begründen, ob ein INSERT, UPDATE oder DELETE über eine View funktioniert. 〔F4 Ü14〕
- [ ] **SQL-68** Übung_09_3_Views_Toprast ohne Lösung lösen und Änderungen über die View testen. 〔Ü14 P1〕
- [ ] **SQL-69** Übung_09_3_Views_Flughafen ohne Lösung lösen (z. B. Personal_view). 〔Ü15 P1〕

## 8. Indizes und Performance

Die Namenssuche stockt. Begründe anhand der Abfragen, welcher Index den Einlass beschleunigen könnte.

- [ ] **SQL-70** Ich kann CREATE [UNIQUE] INDEX name ON tabelle (spalte [, spalte]) und DROP INDEX name schreiben. 〔F5 P13〕
- [ ] **SQL-71** Ich weiß, dass Oracle für PRIMARY KEY und UNIQUE automatisch einen Index anlegt. 〔F5〕
- [ ] **SQL-72** Ich kann für eine gegebene Abfrage begründen, auf welche Spalten der Originaltabellen (nicht der View) ein Index gehört: WHERE-, JOIN- und ORDER-BY- Spalten. 〔F5 Ü16〕
- [ ] **SQL-73** Ich kann die Nachteile nennen: Speicherplatz, langsamere INSERT/UPDATE/DELETE, kein Nutzen bei kleinen Tabellen, Richtwert max. 4–6 Indizes pro Tabelle. 〔F5 P16〕
- [ ] **SQL-74** Ich kann erklären, warum ein Index auf nachname bei UPPER(nachname) < 'G' nicht greift, und kenne den funktionsbasierten Index. 〔F5 P16〕
- [ ] **SQL-75** Übung_10_1_Indizes ohne Lösung lösen; jeden Index begründen. 〔Ü16〕

## 9. Transaktionen, ACID und Sperren

Zwei Schalter vergeben den letzten Platz. Spiele beide Sitzungen durch und untersuche, wann die zweite warten muss.

- [ ] **SQL-76** Ich kann ACID an der Überweisung K1 → K2 erklären (beide Updates oder keines). 〔F15〕
- [ ] **SQL-77** Ich kann COMMIT, ROLLBACK, SAVEPOINT sp1 und ROLLBACK TO SAVEPOINT sp1 einsetzen und das Ergebnis einer Befehlsfolge vorhersagen. 〔F16 D9〕
- [ ] **SQL-78** Ich kann Dirty Read, Lost Update, Non-Repeatable Read und Phantom Read je mit einem Beispiel erklären (Kursdefinition lernen). 〔F15〕
- [ ] **SQL-79** Ich kann die Isolationslevel-Tabelle aufzeichnen und weiß: Oracle bietet READ COMMITTED (Standard) und SERIALIZABLE. 〔F15 P17〕
- [ ] **SQL-80** Ich kann erklären, warum Sitzung 2 bei einem UPDATE auf dieselbe Zeile wartet und was ein Deadlock ist (ORA-00060). 〔F15 F16〕
- [ ] **SQL-81** Ich kenne SELECT … FOR UPDATE und LOCK TABLE … IN EXCLUSIVE MODE und weiß, wann man sie selten braucht. 〔F15〕
- [ ] **SQL-82** DEMO_01 (SAVEPOINT/ROLLBACK): Ausgabe zuerst vorhersagen, dann in Oracle ausführen. 〔D9 P1〕
- [ ] **SQL-83** DEMO_01 bis DEMO_07 aus dem Transaktions-ZIP in zwei SQL-Workbench-Fenstern parallel durchspielen. 〔D10〕

## 10. Prüfungsprobe

Übernimm eine neue Veranstaltung allein. Werte erst nach der Abgabe aus, welche Entscheidungen funktioniert haben.

- [ ] **SQL-84** Spickzettel aus dem Kopf schreiben (Oracle-Funktionen, Join-Formen, MINUS, TO_DATE, FROM dual) und mit dem Cheatsheet vergleichen. 〔F17〕
- [ ] **SQL-85** 45-Minuten-Probeprüfung ohne Unterlagen schreiben, z. B. am Sa 28.11., danach mit den Musterlösungen korrigieren. 〔F17 P1〕
- [ ] **SQL-86** Typische Fallen noch einmal durchgehen: IS NULL, Outer Join bei «alle (!)», NOT EXISTS statt NOT IN bei möglichem NULL, Sortierung inkl. DESC. 〔F7 F10 F13〕

## Quellenindex für die SQL-Kampagne

### Kursmaterial

- F1–F6 Grundlagen, DDL, Constraints, Views, Indizes und DML
- F7–F9 SELECT, Funktionen, Sortierung und Gruppierung
- F10–F12 Joins, Beispiele und Employees/Departments
- F13–F14 Subselects und Mengenoperationen
- F15–F17 Transaktionen, Sperren und Cheatsheet
- Ü1–Ü4 DDL und Datenänderungen, Ü5–Ü7 SELECT, Ü8–Ü10 Joins
- Ü11–Ü13 Subselects, Ü14–Ü15 Views, Ü16 Indizes
- D1–D4 CD-Sammlung, D5–D7 Toprast, D8 DML-Demo, D9–D10 Transaktionsdemos, D11 Datenbankschemata einschließlich Flughafen

### Plattformen und Referenzen

Prüfe bei Übungen mit anderen Dialekten die Übertragbarkeit auf Oracle anhand von P14.

- P1 [FreeSQL](https://freesql.com/)
- P2 [OneCompiler Oracle](https://onecompiler.com/oracle)
- P3 [db<>fiddle](https://dbfiddle.uk/)
- P4 [SQLBolt](https://sqlbolt.com/)
- P5 [SQLZoo](https://sqlzoo.net/)
- P6 [SQL Practice](https://www.sql-practice.com/)
- P7 [HackerRank SQL](https://www.hackerrank.com/domains/sql)
- P8 [LeetCode SQL 50](https://leetcode.com/studyplan/top-sql-50/)
- P9 [Select Star SQL](https://selectstarsql.com/)
- P10 [SQL Murder Mystery](https://mystery.knightlab.com/)
- P11 [Visual JOIN](https://joins.spathon.com/)
- P12 [PostgreSQL Exercises](https://pgexercises.com/)
- P13 [Oracle Tutorial](https://www.oracletutorial.com/)
- P14 [Oracle SQL Language Reference 19c](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/)
- P15 [W3Schools SQL](https://www.w3schools.com/sql/)
- P16 [Use The Index, Luke](https://use-the-index-luke.com/de)
- P17 [Oracle Concepts – Concurrency](https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html)
- P18 [PostgreSQL Transactions Tutorial](https://www.postgresql.org/docs/current/tutorial-transactions.html)
