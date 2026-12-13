import { missions } from './campaign.js'
export const stations = ['Studio 11', 'Markt', 'Zuhause', 'Studio 12']
export const colors = ['#fdb680', '#8de5ac', '#fd94a3', '#bab6ff']
// Each row fixes the story location and the local practice board for this case.
const themes = `0 Gäste filtern
0 LIKE und Platzhalter
3 DISTINCT und Aliase
2 Rechnen und Verketten
2 Alter berechnen
3 Datumsformate
0 Geburtstage
2 Textfunktionen
0 NULL und Aliase
3 Flugziele
3 Flugzeiten
1 Preise und Steuern
0 ORDER BY
0 COUNT und NULL
1 GROUP BY
1 WHERE und HAVING
0 Häufigkeiten
1 Summen mit JOIN
1 Verkaufsmengen
3 Gepäckgewichte
3 INNER JOIN
1 Tabellenketten
0 OUTER JOIN
1 Kunden ohne Belege
0 Fehlende Partner
2 SELF JOIN
3 Anschlussflüge
3 JOIN-Bedingungen
0 Personen pro Bereich
3 Flüge ohne Gepäck
1 Umsatz pro Rechnung
2 JOIN-Bilder
2 Unterabfragen
0 Vergleiche mit Mengen
0 Korrelierte Abfragen
2 Extremwerte
3 Mengenoperationen
3 Listen vergleichen
1 Zählungen kombinieren
3 NOT EXISTS und NULL
0 Abfragen mit EXISTS
1 Größte Summe
3 Ersatzflüge
2 CREATE TABLE
0 Schlüssel und Regeln
3 Mehrteilige Schlüssel
1 Löschregeln
1 Tabellen entfernen
0 CHECK
2 Fremdschlüssel
2 CD-Sammlung
1 Kassenschema
0 INSERT
0 Datum einfügen
1 INSERT ALL
1 Reihenfolge beim Einfügen
1 UPDATE mit Unterabfrage
1 DELETE mit Unterabfrage
0 Referenzen beim Löschen
3 Flüge kopieren
2 Hochschuldaten
1 Bestände ändern
1 CREATE VIEW
3 Views kombinieren
3 Live-Daten
2 Änderbare Views
0 Pflichtfelder in Views
1 Preise über Views
0 Personaldaten
3 CREATE INDEX
2 Automatische Indizes
0 Suchschlüssel
2 Kosten von Indizes
0 Funktionsindizes
3 Indexauswahl
1 ACID
1 SAVEPOINT
2 Lesefehler
2 Isolation
3 Sperren
0 FOR UPDATE
1 ROLLBACK
3 Parallele Sitzungen
2 Merkzettel
3 Generalprobe
0 Premiere`.split('\n')
export function theme(id) {
  const line = themes[id - 1]
  return { site: +line[0], name: line.slice(2) }
}
// Braces hold alternatives for two separate customer requests.
const bank = `1|buchung|{Am Schalter fehlt ein Ausdruck. Zeige gast und raum für Buchung 418.|Juna sucht die Gästeliste fürs Deck. Zeige nr und gast für alle Buchungen mit raum 'Deck'.}|SELECT {gast,raum FROM buchung WHERE nr=418|nr,gast FROM buchung WHERE raum='Deck'}
2|buchung|{Die Liste ist verschmiert. Zeige nr und gast für Namen, die mit M beginnen. Verwende LIKE.|Auf dem Abriss steht nur noch „ayer“. Zeige gast und raum für alle Namen, die auf ayer enden. Nutze LIKE.}|SELECT {nr,gast FROM buchung WHERE gast LIKE 'M%'|gast,raum FROM buchung WHERE gast LIKE '%ayer'}
3|buchung|{Für den Aushang wird jeder Raum nur einmal gebraucht. Nenne die Spalte plan.|Die Regie braucht jeden gebuchten Termin genau einmal. Nenne die Spalte plan.}|SELECT DISTINCT {raum|termin} AS plan FROM buchung
4|team|Drucke vorname und nachname mit {Leerzeichen|Bindestrich} dazwischen als eine Spalte, danach das Gehalt für {2|3} Monate.|SELECT vorname||'{ |-}'||nachname,gehalt*{2|3} FROM team
5|team|Zeige vorname und Alter in vollen Jahren am heutigen Spieltag für {Abteilung 1|alle ohne zugeordnete Führungskraft}.|SELECT vorname,TRUNC(MONTHS_BETWEEN(SYSDATE,gebdat)/12) FROM team WHERE {abt=1|fk_chef IS NULL}
6|buchung|Zeige nr und Beginn im Format {DD.MM.YYYY|HH24:MI} für Termin {11|12}.|SELECT nr,TO_CHAR(beginn,'{DD.MM.YYYY|HH24:MI}') FROM buchung WHERE termin={11|12}
7|team|Die Geburtstagskarte geht an alle mit Geburtstag im {März|ersten Quartal}. Zeige vorname unabhängig vom Geburtsjahr.|SELECT vorname FROM team WHERE TO_CHAR(gebdat,'MMDD') BETWEEN '{0301|0101}' AND '{0331|0331}'
8|team|Erzeuge aus dem Nachnamen die ersten {2|3} Zeichen in {Großbuchstaben|Kleinbuchstaben}, danach seine volle Länge.|SELECT {UPPER|LOWER}(SUBSTR(nachname,1,{2|3})),LENGTH(nachname) FROM team
9|buchung|Zeige die Gastnamen für Buchungen {ohne Platz|mit zugewiesenem Platz und ohne Storno} unter dem Alias "Meine Gäste".|SELECT gast AS "Meine Gäste" FROM buchung WHERE {platz|platz IS NOT NULL AND storno} IS NULL
10|flug|{Der Shuttle fährt nach AMS. Liste id und start aller Flüge dorthin.|Die Crew wartet in VIE. Liste id und ziel aller von dort startenden Flüge.}|SELECT id,{start FROM flug WHERE ziel='AMS'|ziel FROM flug WHERE start='VIE'}
11|flug|Für die Tafel am Abflughafen {AMS|VIE} brauchen wir id und Abflugzeit als HH24:MI.|SELECT id,TO_CHAR(abflug,'HH24:MI') FROM flug WHERE start='{AMS|VIE}'
12|produkt|{Für das Angebot sinkt jeder Preis um 10 Prozent. Zeige name und reduzierten Nettopreis auf zwei Stellen gerundet.|Für die Preistafel braucht der Markt name und Bruttopreis inklusive des jeweiligen Steuersatzes mwst. Runde auf zwei Stellen.}|SELECT name,ROUND(preis*{0.9|(1+mwst/100.0)},2) FROM produkt
13|team|Sortiere nach Gehalt {aufsteigend|absteigend}, bei Gleichstand nach id aufsteigend. Zeige id und gehalt.|SELECT id,gehalt FROM team ORDER BY gehalt {ASC|DESC},id
14|buchung|Für {Termin 11|alle aktiven Buchungen (storno leer)} brauchen wir die Anzahl der Buchungen und die Anzahl vergebener Plätze.|SELECT COUNT(*),COUNT(platz) FROM buchung WHERE {termin=11|storno IS NULL}
15|produkt|Berechne pro Steuersatz mwst den {mittleren|höchsten} Preis. Gib mwst und den Wert aus.|SELECT mwst,{AVG|MAX}(preis) FROM produkt GROUP BY mwst
16|buchung|Zeige raum und Anzahl der aktiven Buchungen (storno leer) pro Raum. Nur Räume mit mindestens {1|2} solchen Buchungen zählen.|SELECT raum,COUNT(*) FROM buchung WHERE storno IS NULL GROUP BY raum HAVING COUNT(*)>={1|2}
17|team|Welche Nachnamen treten mindestens {1|2} Mal auf? Zeige nachname und Anzahl, sortiert nach nachname aufsteigend.|SELECT nachname,COUNT(*) FROM team GROUP BY nachname HAVING COUNT(*)>={1|2} ORDER BY nachname
18|posten produkt|Zeige pro verkauftem Artikel dessen Namen und den Gesamtumsatz für alle Belege ab Nummer {10|11}.|SELECT name,SUM(menge*preis) FROM posten JOIN produkt ON fk_produkt=id WHERE fk_rechnung>={10|11} GROUP BY name
19|posten|Zeige pro Bon die Bonnummer und {die Stückzahl insgesamt|die größte Menge eines einzelnen Postens}.|SELECT fk_rechnung,{SUM|MAX}(menge) FROM posten GROUP BY fk_rechnung
20|koffer|Zeige für jeden Flug mit zugeordneten Koffern die Flugnummer und {das höchste Gewicht|die Anzahl der Koffer}. Ignoriere fehlende Flugnummern.|SELECT fk_flug,{MAX(kg)|COUNT(*)} FROM koffer WHERE fk_flug IS NOT NULL GROUP BY fk_flug
21|team bereich|Liste {vorname|nachname} und Bereichstitel aller zugeordneten Personen. Nutze JOIN.|SELECT {vorname|nachname},titel FROM team JOIN bereich USING(abt)
22|kunde rechnung posten|Liste Kundenname, Bonnummer und {Artikel-ID|Menge} für jeden Posten mit bekanntem Kunden.|SELECT k.name,r.nr,p.{fk_produkt|menge} FROM kunde k JOIN rechnung r ON k.id=r.fk_kunde JOIN posten p ON r.nr=p.fk_rechnung
23|team bereich|Zeige jeden Bereichstitel und dazu {vorname|nachname}. Bereiche ohne Personal bleiben sichtbar.|SELECT titel,{vorname|nachname} FROM bereich LEFT JOIN team USING(abt)
24|kunde rechnung posten|Zeige alle Kunden, auch ohne Beleg, mit Name, Bonnummer und {Artikel-ID|Menge} der Posten, soweit vorhanden.|SELECT k.name,r.nr,p.{fk_produkt|menge} FROM kunde k LEFT JOIN rechnung r ON k.id=r.fk_kunde LEFT JOIN posten p ON r.nr=p.fk_rechnung
25|kunde rechnung|Welche Kunden haben keine Rechnung? Zeige nur {name|id} mit einem LEFT JOIN.|SELECT {name|id} FROM kunde LEFT JOIN rechnung ON id=fk_kunde WHERE nr IS NULL
26|team|Liste den Vornamen der Mitarbeitenden und {Nachnamen|ID} ihrer Führungskraft. Nur echte Zuordnungen.|SELECT a.vorname,b.{nachname|id} FROM team a JOIN team b ON a.fk_chef=b.id
27|flug|Suche Anschlussflüge mit passendem Flughafen und einer Wartezeit von 1 bis {4|12} Stunden. Zeige beide Flug-IDs.|SELECT a.id,b.id FROM flug a JOIN flug b ON a.ziel=b.start AND b.abflug BETWEEN a.ankunft+1/24 AND a.ankunft+{4|12}/24
28|flug koffer|Zeige alle Flug-IDs, dazu Koffernummern ab {12|20} kg. Auch Flüge ohne passenden Koffer sollen sichtbar sein.|SELECT id,nr FROM flug LEFT JOIN koffer ON id=fk_flug AND kg>={12|20}
29|bereich team|Gib abt und Anzahl der Personen mit mindestens {3000|3500} Gehalt aus. Behalte auch Bereiche ohne Treffer.|SELECT b.abt,COUNT(t.id) FROM bereich b LEFT JOIN team t ON t.abt=b.abt AND gehalt>={3000|3500} GROUP BY b.abt
30|flug koffer|Zeige pro Flug die ID und das {höchste|niedrigste} Koffergewicht. Ohne Gepäck soll 0 stehen.|SELECT id,NVL({MAX|MIN}(kg),0) FROM flug LEFT JOIN koffer ON id=fk_flug GROUP BY id
31|posten produkt|Berechne den Nettoumsatz pro Bon für Artikel mit {10|20} Prozent Steuer. Zeige nur passende Bonnummern und ihre Summen.|SELECT fk_rechnung,SUM(menge*preis) FROM posten JOIN produkt ON fk_produkt=id WHERE mwst={10|20} GROUP BY fk_rechnung
32|kunde rechnung|Gib name und nr für {alle Kunden auch ohne Rechnung|nur Kunden mit Rechnung} aus. Nutze einen JOIN.|SELECT name,nr FROM kunde {LEFT JOIN|JOIN} rechnung ON id=fk_kunde
33|team|Zeige vorname und als zweite Spalte das {höchste|niedrigste} Gehalt des ganzen Teams per Unterabfrage.|SELECT vorname,(SELECT {MAX|MIN}(gehalt) FROM team) FROM team
34|produkt|Zeige die Namen aller Artikel mit Preis {über|unter} dem durchschnittlichen Preis. Nutze eine Unterabfrage.|SELECT name FROM produkt WHERE preis{>|<}(SELECT AVG(preis) FROM produkt)
35|team|Liste vorname für Personen, die {mehr|weniger} als der Durchschnitt der eigenen Abteilung verdienen. Nutze eine korrelierte Unterabfrage.|SELECT a.vorname FROM team a WHERE a.gehalt{>|<}(SELECT AVG(b.gehalt) FROM team b WHERE b.abt=a.abt)
36|team|Wer ist am {jüngsten|ältesten}? Gib mit einer Unterabfrage id und vorname für alle Treffer aus.|SELECT id,vorname FROM team WHERE gebdat=(SELECT {MAX|MIN}(gebdat) FROM team)
37|buchung|Zeige Namen von Gästen aus Termin 11 {oder 12 ohne Duplikate|die auch bei Termin 12 gebucht sind}. Nutze {UNION|INTERSECT}.|SELECT gast FROM buchung WHERE termin=11 {UNION|INTERSECT} SELECT gast FROM buchung WHERE termin=12
38|buchung|Zeige mit MINUS alle Gäste mit Buchung bei Termin {11|12}, aber ohne Buchung bei Termin {12|11}.|SELECT gast FROM buchung WHERE termin={11|12} MINUS SELECT gast FROM buchung WHERE termin={12|11}
39|buchung|Zähle per Unterabfragen in einer Zeile zuerst alle Buchungen für Termin {11|12}, dann alle Buchungen ohne Platz.|SELECT (SELECT COUNT(*) FROM buchung WHERE termin={11|12}),(SELECT COUNT(*) FROM buchung WHERE platz IS NULL) FROM dual
40|flug koffer|Gib {id|ziel} je Flug ohne Koffer mit NOT EXISTS aus.|SELECT {id|ziel} FROM flug f WHERE NOT EXISTS (SELECT 1 FROM koffer k WHERE k.fk_flug=f.id)
41|team bereich|Zeige mit EXISTS den Titel jedes Bereichs, in dem jemand mindestens {3200|4000} verdient.|SELECT titel FROM bereich b WHERE EXISTS (SELECT 1 FROM team t WHERE t.abt=b.abt AND t.gehalt>={3200|4000})
42|posten|Welche Bons haben die {größte|kleinste} Gesamtstückzahl? Liste alle passenden Bonnummern per Unterabfrage.|SELECT fk_rechnung FROM posten GROUP BY fk_rechnung HAVING SUM(menge)=(SELECT {MAX|MIN}(s) FROM (SELECT SUM(menge) s FROM posten GROUP BY fk_rechnung))
43|flug|Zeige alle IDs der {frühesten|spätesten} Ankunft in VIE. Ermittle die Zeit per Unterabfrage.|SELECT id FROM flug WHERE ziel='VIE' AND ankunft=(SELECT {MIN|MAX}(ankunft) FROM flug WHERE ziel='VIE')
44|dual|Lege event an mit id NUMBER, titel VARCHAR2({40|75}) und startzeit DATE in dieser Reihenfolge.|CREATE TABLE event(id NUMBER,titel VARCHAR2({40|75}),startzeit DATE)
45|buchung|Lege band an. id NUMBER ist Primärschlüssel, code VARCHAR2({8|16}) ist Pflicht und eindeutig, fk_nr NUMBER verweist auf buchung(nr).|CREATE TABLE band(id NUMBER PRIMARY KEY,code VARCHAR2({8|16}) NOT NULL UNIQUE,fk_nr NUMBER REFERENCES buchung(nr))
46|dual|Erzeuge sitz mit reihe CHAR({2|3}) und nr NUMBER. Der kombinierte Primärschlüssel heißt pk_sitz. Beide Felder sind Pflicht.|CREATE TABLE sitz(reihe CHAR({2|3}) NOT NULL,nr NUMBER NOT NULL,CONSTRAINT pk_sitz PRIMARY KEY(reihe,nr))
47|kunde|Erzeuge bon mit nr NUMBER als Primärschlüssel und fk_id NUMBER als Verweis auf kunde(id). Beim Löschen des Kunden soll {der Bon verschwinden|der Verweis leer werden}.|CREATE TABLE bon(nr NUMBER PRIMARY KEY,fk_id NUMBER REFERENCES kunde(id) ON DELETE {CASCADE|SET NULL})
49|dual|Erzeuge zugang mit der Pflichtspalte art CHAR(1). Erlaube per CHECK genau {A und B|R und S}.|CREATE TABLE zugang(art CHAR(1) NOT NULL CHECK(art IN ('{A|R}','{B|S}')))
50|team|Erzeuge dienst mit nr NUMBER als Primärschlüssel und fk_id NUMBER als {optionalen|verpflichtenden} Verweis auf team(id).|CREATE TABLE dienst(nr NUMBER PRIMARY KEY,fk_id NUMBER {NULL|NOT NULL} REFERENCES team(id))
51|dual|Lege cd mit id NUMBER als Primärschlüssel und titel VARCHAR2({30|50}) als Pflichtfeld an. Lege danach track mit fk_id NUMBER als Verweis auf cd(id) und nr NUMBER an. Beide zusammen sind der Primärschlüssel.|CREATE TABLE cd(id NUMBER PRIMARY KEY,titel VARCHAR2({30|50}) NOT NULL); CREATE TABLE track(fk_id NUMBER REFERENCES cd(id),nr NUMBER,PRIMARY KEY(fk_id,nr))
52|kunde produkt|Erzeuge bon mit nr NUMBER als Primärschlüssel und fk_id NUMBER als Verweis auf kunde(id). Erzeuge zeile mit fk_nr NUMBER als Verweis auf bon(nr) und fk_id NUMBER als Verweis auf produkt(id). Beim Löschen eines Bons sollen seine Zeilen {verschwinden|den Verweis auf NULL setzen}.|CREATE TABLE bon(nr NUMBER PRIMARY KEY,fk_id NUMBER REFERENCES kunde(id)); CREATE TABLE zeile(fk_nr NUMBER REFERENCES bon(nr) ON DELETE {CASCADE|SET NULL},fk_id NUMBER REFERENCES produkt(id))
53|kunde team|Lege per INSERT mit Spaltenliste den Kunden {8|9} namens {Lounge|Bühne} an.|INSERT INTO kunde(id,name) VALUES ({8|9},'{Lounge|Bühne}')
54|buchung|Lege Buchung {450|451} für Kim Mai, Termin 13, Studio am 07.03.2026 um {18|21} Uhr ohne Storno und Platz an. Nutze TO_DATE.|INSERT INTO buchung VALUES ({450|451},'Kim Mai',13,'Studio',TO_DATE('07.03.2026 {18|21}:00','DD.MM.YYYY HH24:MI'),NULL,NULL)
55|kunde|Lege mit INSERT ALL die Kunden {6|8} (Tor) und {7|9} (Dach) an.|INSERT ALL INTO kunde VALUES ({6|8},'Tor') INTO kunde VALUES ({7|9},'Dach') SELECT * FROM dual
56|kunde rechnung|Erfasse den Kunden {7|9} namens Loge und seine Rechnung {17|19}.|INSERT INTO kunde VALUES ({7|9},'Loge'); INSERT INTO rechnung VALUES ({17|19},{7|9})
57|produkt|Übertrage per Unterabfrage den Preis von Artikel {1|3} auf Artikel 2.|UPDATE produkt SET preis=(SELECT preis FROM produkt WHERE id={1|3}) WHERE id=2
58|kunde rechnung posten|Entferne per Unterabfrage alle Posten der Rechnungen {von Kunde 1|ohne Kunden}. Die Rechnungen bleiben bestehen.|DELETE FROM posten WHERE fk_rechnung IN (SELECT nr FROM rechnung WHERE fk_kunde {=1|IS NULL})
59|kunde rechnung|Lösche Kunde {2|3}. Rechnungen bleiben mit leerem Kundenverweis erhalten.|DELETE FROM kunde WHERE id={2|3}
60|flug|Kopiere Flug {31|32} als Flug 89. Verschiebe Abflug und Ankunft jeweils um {2|3} Stunden nach hinten.|INSERT INTO flug SELECT 89,start,ziel,abflug+{2|3}/24,ankunft+{2|3}/24,pilot,copilot FROM flug WHERE id={31|32}
61|dual|Lege studi mit matrikel NUMBER als Primärschlüssel und name VARCHAR2(30) als Pflichtfeld an. Füge {12|18} mit Namen {Mia|Tim} ein.|CREATE TABLE studi(matrikel NUMBER PRIMARY KEY,name VARCHAR2(30) NOT NULL); INSERT INTO studi VALUES ({12|18},'{Mia|Tim}')
62|kunde rechnung posten|Erhöhe die Menge für Produkt 1 auf Bon {10|12} um {2|3}. Entferne anschließend den Posten von Produkt 2 auf diesem Bon.|UPDATE posten SET menge=menge+{2|3} WHERE fk_rechnung={10|12} AND fk_produkt=1; DELETE FROM posten WHERE fk_rechnung={10|12} AND fk_produkt=2
63|posten produkt|Lege die View beleg mit fk_rechnung, name und menge mal preis als netto für Posten auf Bon {10|12} an.|CREATE VIEW beleg AS SELECT fk_rechnung,name,menge*preis AS netto FROM posten JOIN produkt ON fk_produkt=id WHERE fk_rechnung={10|12}
64|buchung|Lösche die View alt. Erstelle monitor aus der vorhandenen View aktiv (alle aktiven Buchungen) mit nr und gast für Termin {11|12}.|DROP VIEW alt; CREATE VIEW monitor AS SELECT nr,gast FROM aktiv WHERE termin={11|12}
65|buchung|Storniere Buchung {417|420} mit dem Kennzeichen J. Die bestehende Sicht auf aktive Buchungen soll sie verlieren.|UPDATE buchung SET storno='J' WHERE nr={417|420}
68|produkt|Über die View karte (id, name, preis) soll der Preis für Artikel {2|3} um 2 steigen. Nutze UPDATE auf der View.|UPDATE karte SET preis=preis+2 WHERE id={2|3}
69|team|Erstelle personal_view mit id, vorname und nachname. Ändere dann in team den Nachnamen von ID {1|2} auf Bauer.|CREATE VIEW personal_view AS SELECT id,vorname,nachname FROM team; UPDATE team SET nachname='Bauer' WHERE id={1|2}
70|buchung|Entferne ix_alt und erzeuge ix_einlass auf buchung mit den Spalten {gast,raum|raum,termin} in dieser Reihenfolge.|DROP INDEX ix_alt; CREATE INDEX ix_einlass ON buchung({gast,raum|raum,termin})
72|team|Erstelle ix_personal auf team für die Kombination {nachname,vorname|abt,gehalt}, in genau dieser Reihenfolge.|CREATE INDEX ix_personal ON team({nachname,vorname|abt,gehalt})
74|team|Erzeuge ix_name auf team für Suchen mit UPPER({vorname|nachname}).|CREATE INDEX ix_name ON team(UPPER({vorname|nachname}))
75|koffer|Erzeuge ix_ladung auf koffer für die Spalten {kg,fk_flug|fk_flug,nr} in genau dieser Reihenfolge.|CREATE INDEX ix_ladung ON koffer({kg,fk_flug|fk_flug,nr})
77|konto|Die Transaktion läuft. Erhöhe Konto 2 um {4|7}, speichere die Marke sp1, setze den Saldo versehentlich auf 0, rolle zur Marke zurück und bestätige.|UPDATE konto SET saldo=saldo+{4|7} WHERE id=2; SAVEPOINT sp1; UPDATE konto SET saldo=0 WHERE id=2; ROLLBACK TO SAVEPOINT sp1; COMMIT
85|buchung|Die Abendkasse sucht alle aktiven Gäste für Termin {11|12}. Liste gast und nr, aufsteigend nach nr.|SELECT gast,nr FROM buchung WHERE storno IS NULL AND termin={11|12} ORDER BY nr
86|buchung|Zeige nr und gast für aktive Buchungen {mit|ohne} Platz. Sortiere aufsteigend nach nr.|SELECT nr,gast FROM buchung WHERE storno IS NULL AND platz IS {NOT NULL|NULL} ORDER BY nr`
const quiz = `48|Welche Tabelle entfernst du zuerst, wenn zeile auf bon verweist und die Schlüssel bestehen bleiben?|zeile|bon|Die Reihenfolge ist egal
48|Welche Oracle-Klausel entfernt beim DROP auch verweisende Fremdschlüssel?|CASCADE CONSTRAINTS|ON DELETE CASCADE|SET NULL
66|Die Sicht zählt Gäste pro Raum. Kannst du den Zähler direkt überschreiben?|Nein, es ist ein Aggregat|Ja, mit UPDATE|Ja, wenn der Zähler positiv ist
66|Welche einfache Sicht erlaubt typischerweise eine Änderung der Spalte preis?|SELECT preis FROM produkt|SELECT DISTINCT preis FROM produkt|SELECT MAX(preis) FROM produkt
67|Eine Sicht blendet ein Pflichtfeld ohne Standardwert aus. Welche Aktion scheitert typischerweise?|INSERT ohne das Feld|SELECT auf sichtbare Spalten|Sortieren der Sicht
67|Eine einfache Sicht zeigt id und preis aus produkt. Was verändert ein erlaubtes UPDATE auf preis?|Die Basiszeile|Nur die Definition der Sicht|Nur eine temporäre Kopie
71|Die Kundennummer ist bereits Primärschlüssel. Brauchst du für die Eindeutigkeit noch einen identischen Index?|Nein, Oracle nutzt einen geeigneten Index|Ja, immer zwei|Nur bei gerader Kundennummer
71|Welche Regel wird typischerweise mit einem Index für eindeutige Werte unterstützt?|UNIQUE|CHECK|DEFAULT
73|Die Kasse schreibt ständig neue Zeilen. Was kostet jeder zusätzliche Index?|Pflegezeit und Speicher|Nur mehr Lesezeit|Keine Ressourcen
73|Wann ist ein zusätzlicher Index eher überflüssig?|Winzige Tabelle, fast alle Zeilen benötigt|Große Tabelle, gezielte seltene Suche|Eindeutige Suche in Millionen Zeilen
76|Eine bestätigte Zahlung bleibt nach einem Neustart erhalten. Welcher ACID-Begriff passt?|Durability|Isolation|Atomicity
76|Parallel laufende Vorgänge sollen sich nicht unzulässig beeinflussen. Welche Eigenschaft ist gemeint?|Isolation|Durability|Consistency
78|Eine Zeile liefert beim zweiten Lesen einen anderen Wert nach einem fremden Commit. Wie heißt das?|Non-Repeatable Read|Dirty Read|Deadlock
78|Eine erneute Bereichssuche liefert nach fremdem INSERT und Commit eine zusätzliche Zeile. Welcher Effekt ist das?|Phantom Read|Dirty Read|Lost Update
79|Welcher Oracle-Standardmodus liefert pro Anweisung eine konsistente Sicht?|READ COMMITTED|READ UNCOMMITTED|REPEATABLE READ
79|Welche Isolation liefert in Oracle eine konsistente Sicht für eine ganze Transaktion ab ihrem Beginn?|SERIALIZABLE|READ UNCOMMITTED|READ COMMITTED
80|A und B halten jeweils eine Zeile und warten gegenseitig auf die andere. Was liegt vor?|Deadlock|Dirty Read|Automatisches Commit
80|A hält eine Zeilensperre. Wie kann A sie mit Verwerfen der gesamten Transaktion lösen?|ROLLBACK|SELECT|SAVEPOINT
81|Welche Klausel reserviert beim Lesen bestimmte Zeilen für ein späteres UPDATE?|FOR UPDATE|GROUP BY|FOR INSERT
81|Welche Anweisung fordert eine exklusive Tabellensperre in Oracle an?|LOCK TABLE team IN EXCLUSIVE MODE|SELECT EXCLUSIVE FROM team|LOCK ROW team
82|Start bei 30. Plus 8, SAVEPOINT a, minus 3, ROLLBACK TO a und COMMIT. Was bleibt?|38|35|30
82|Start bei 100. Minus 7, SAVEPOINT b, plus 2 und vollständiges ROLLBACK. Was bleibt?|100|93|95
83|A ändert 30 auf 40 ohne Commit. B liest unter READ COMMITTED. Was sieht B?|30|40|B wartet zwingend
83|A ändert 30 auf 40 und bestätigt. B startet danach eine neue Abfrage unter READ COMMITTED. Was sieht B?|40|30|B muss erst COMMIT ausführen
84|Welcher Operator entfernt in Oracle alle Werte der zweiten Menge aus der ersten?|MINUS|INTERSECT|UNION
84|Wie testest du eine Datumsumwandlung ohne Fachtabelle in Oracle?|SELECT TO_DATE('2026','YYYY') FROM dual|SELECT DATE FROM today|SELECT TO_CHAR FROM empty`

const templates = new Map()
for (const row of bank.split('\n')) {
  const [head, answer] = row.split(
    /\|(?=SELECT |CREATE |DROP |INSERT |UPDATE |DELETE )/,
  )
  const [, id, tables, prompt] = head.match(/^(\d+)\|([^|]+)\|(.*)$/)
  templates.set(+id, { tables: tables.split(' '), prompt, answer })
}
const questions = new Map()
for (const row of quiz.split('\n')) {
  const [id, prompt, ...choices] = row.split('|')
  if (!questions.has(+id)) questions.set(+id, [])
  questions.get(+id).push({ tables: [], prompt, answer: choices[0], choices })
}
export function sideTasks(id) {
  const m = missions[id - 1],
    base = m.steps[0]
  const hints = {
    lesson: base.lesson,
    example: base.example,
    hint: 'Welche Regel aus dem Fall passt hier? ' + base.lesson,
  }
  const tasks = questions.has(id)
    ? questions.get(id).map((q) => ({ ...hints, ...q }))
    : [0, 1].map((n) => {
        const choose = (s) =>
          s.replace(/\{([^{}]*)\}/g, (_, pair) => pair.split('|')[n])
        const { tables, prompt, answer } = templates.get(id)
        const task = {
          ...hints,
          tables,
          prompt: choose(prompt),
          answer: choose(answer),
          order: /ORDER BY/i.test(answer),
          headers: [3, 9, 63].includes(id),
        }
        if (id >= 44 && id <= 77) {
          for (const k of [
            'check',
            'audit',
            'schema',
            'before',
            'nativeCase',
            'views',
            'require',
            'requireHint',
          ])
            if (base[k]) task[k] = base[k]
          if (id === 53) task.require = 'insert +into +kunde *[(]'
          if (id === 49)
            task.probes = ['A', 'B', 'R', 'S', 'Z'].map(
              (x) => "INSERT INTO zugang VALUES ('" + x + "')",
            )
          if (id === 63) task.require = 'create +view +beleg'
        }
        if (id === 1) task.require = '\\bwhere\\b'
        if (id === 2) task.require = '\\blike\\b'
        if (id === 25) task.require = 'left +(outer +)?join'
        if ([21, 32].includes(id)) task.require = '\\bjoin\\b'
        if ([33, 34, 35, 36, 39, 42, 43].includes(id))
          task.require = '\\( *select'
        if ([37, 38].includes(id))
          task.require = task.answer.match(/UNION|INTERSECT|MINUS/)[0]
        if (id === 40 || id === 41)
          task.require = id === 40 ? 'not +exists' : 'exists'
        return task
      })
  return [...tasks, ...m.steps.map((t, i) => ({ ...t, source: i }))]
}
