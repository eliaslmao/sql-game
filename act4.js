import { episodes } from './episodes.js'
import { missions } from './story.js'
episodes(`
44~Ein neuer Grundriss~2~Der Testlauf hat die Produktion fast gestoppt. Ich möchte Ereignisse in einer eigenen Tabelle führen. Leg das Fundament für den zweiten Abend.~Der Rohbau steht. Ohne Regeln kann man dieselbe Nummer noch zweimal eintragen.
dual~Erstelle event mit den Spalten id NUMBER, titel VARCHAR2(60), startzeit DATE und aktiv CHAR(1) in dieser Reihenfolge. Noch keine Constraints.~CREATE TABLE event (id NUMBER,titel VARCHAR2(60),startzeit DATE,aktiv CHAR(1))~CREATE TABLE legt einen Bauplan an. NUMBER steht für Zahlen, VARCHAR2 für variablen Text, CHAR für feste Länge und DATE für Datum mit Uhrzeit. Der lokale Modus prüft die Deklaration. dual wird hier nicht gebraucht.~CREATE TABLE ort (nr NUMBER, name VARCHAR2(30))~Wie lautet die Reihenfolge im Modell? Setze alle vier Paare aus Name und Typ in eine Klammer.

45~Ein Band pro Gast~0~Gestern hat der Drucker doppelte Bänder ausgegeben. Ein Band braucht einen eindeutigen Code und eine echte Buchung.~Die Tür akzeptiert nur registrierte Bänder. Jetzt müssen wir auch die Sitze gegen Doppelbelegung absichern.
buchung~Erstelle band mit id NUMBER als Primärschlüssel, code VARCHAR2(12) verpflichtend und eindeutig, fk_nr NUMBER verpflichtend als Fremdschlüssel auf buchung(nr) und farbe CHAR(1) verpflichtend mit erlaubten Werten R und B.~CREATE TABLE band (id NUMBER PRIMARY KEY, code VARCHAR2(12) NOT NULL UNIQUE, fk_nr NUMBER NOT NULL REFERENCES buchung(nr), farbe CHAR(1) NOT NULL CHECK(farbe IN ('R','B')))~PRIMARY KEY identifiziert eine Zeile. UNIQUE verhindert doppelte Codes. NOT NULL macht eine Angabe zwingend. REFERENCES fordert einen existierenden Partner. CHECK prüft erlaubte Werte.~CREATE TABLE pass (nr NUMBER PRIMARY KEY, fk_nr NUMBER, FOREIGN KEY(fk_nr) REFERENCES buchung(nr))~Welche Felder dürfen nie fehlen? Setze NOT NULL direkt an code, fk_nr und farbe.

46~Reihe und Sitz~2~Reihe A und Reihe B haben beide eine Nummer 1. Nur die Kombination ist eindeutig. Der Aufbau braucht später eine Ausnahme für Stehplätze.~Der Sitzplan steht. Für gelöschte Gäste müssen wir jetzt festlegen, was mit den Belegen passiert.
dual~Erstelle sitz mit reihe CHAR(1) NOT NULL, nr NUMBER NOT NULL und dem benannten zusammengesetzten Primärschlüssel pk_sitz über beide Spalten.~CREATE TABLE sitz (reihe CHAR(1) NOT NULL,nr NUMBER NOT NULL,CONSTRAINT pk_sitz PRIMARY KEY(reihe,nr))~Mehrspaltige PRIMARY KEY und UNIQUE stehen als eigene Tabellenregel nach den Spalten. NOT NULL gehört direkt an die Spalte. CONSTRAINT vergibt einen Namen.~CREATE TABLE paar (a NUMBER,b NUMBER,CONSTRAINT uq_paar UNIQUE(a,b))~Welche Bedingung kennt beide Spalten? Schreibe nach einem Komma CONSTRAINT pk_sitz PRIMARY KEY mit beiden Namen.~need:constraint +pk_sitz
?ALTER TABLE sitz DROP CONSTRAINT pos|ALTER TABLE sitz ADD pos DISABLED~Welche Oracle-Anweisung schaltet die vorhandene Regel pos vorübergehend aus?~ALTER TABLE sitz DISABLE CONSTRAINT pos~ALTER TABLE verändert eine bestehende Tabelle. ADD CONSTRAINT ergänzt, DISABLE CONSTRAINT pausiert, ENABLE CONSTRAINT aktiviert die Regel. Dies ist eine Oracle-Theoriefrage.~ALTER TABLE sitz ADD CONSTRAINT pos CHECK (nr > 0)~Soll die Regel erhalten bleiben? Wähle die Variante zum Deaktivieren.

47~Das Recht zu gehen~3~Wenn ein Gast seine Daten entfernt, muss der Kassenbon erhalten bleiben. Die Armbänder dagegen dürfen mit verschwinden.~Belege bleiben lesbar. Das Archiv mit den alten Testbändern kann jetzt weg.
kunde~Erstelle bon mit nr NUMBER PRIMARY KEY und fk_id NUMBER als optionalem Verweis auf kunde(id). Beim Löschen des Kunden soll der Verweis leer werden.~CREATE TABLE bon (nr NUMBER PRIMARY KEY, fk_id NUMBER REFERENCES kunde(id) ON DELETE SET NULL)~Ohne Löschregel blockiert ein vorhandener Verweis das Löschen des Elternsatzes. CASCADE entfernt die Kinder mit. SET NULL lässt Kinder bestehen und erfordert nullable Fremdschlüssel.~CREATE TABLE kind (fk_id NUMBER REFERENCES kunde(id) ON DELETE CASCADE)~Welcher Wert kann einen entfernten Verweis ersetzen? Halte fk_id optional.
?ON DELETE SET NULL|Ohne Löschregel~Testbänder sind ohne Kunden wertlos und sollen mitgelöscht werden. Was passt?~ON DELETE CASCADE~Kaskaden sind für abhängige Details geeignet. Für aufbewahrungspflichtige Daten muss das Verhalten anders gewählt werden.~Eine Bestellung und ihre temporären Entwürfe können zusammen verschwinden.~Welches Verhalten entfernt Kinder? Wähle die Kaskade.

48~Rückbau~2~Das Testarchiv enthält noch eine Kopie. Entferne zuerst die Verweise und dann den Rest. Der echte Saal muss stehen bleiben.~Die Kopie ist weg. Wir können das Tor auf die echten Buchungen umstellen.
kunde rechnung~Entferne rechnung und kunde mit zwei DROP TABLE Anweisungen. Beginne bei der Kindtabelle.~DROP TABLE rechnung; DROP TABLE kunde~Beim Aufbau entstehen zuerst Eltern, beim Abbau verschwinden zuerst Kinder. Oracle DROP TABLE … CASCADE CONSTRAINTS entfernt auch referenzierende Regeln. Übe im lokalen Modus die explizite Reihenfolge.~DROP TABLE detail; DROP TABLE kopf~Wer speichert fk_kunde? Entferne die Tabelle mit dem Fremdschlüssel zuerst.

49~Farbcodes~0~An der Tür kursieren neue Buchstaben. R für regulär, B für Bühne und G für Gäste. Andere Bänder dürfen nicht durch.~Das Lesegerät erkennt den Unterschied. Ein Gast zeigt uns ein altes Band aus dem Plattenarchiv.
dual~Erstelle zugang mit der einzigen Spalte art CHAR(1). Erzwinge eine Angabe und erlaube nur R, B oder G.~CREATE TABLE zugang (art CHAR(1) NOT NULL CHECK (art IN ('R','B','G')))~CHECK weist falsche Bedingungen zurück. Ein unbekanntes Ergebnis kann passieren, deshalb braucht ein Pflichtfeld zusätzlich NOT NULL.~CREATE TABLE licht (status CHAR(1) CHECK(status IN ('A','B')))~Was passiert bei NULL? Kombiniere NOT NULL und CHECK.

50~Die Handschrift~2~Unsere Datenmodelle müssen lesbar bleiben. Wer den falschen Spaltennamen übernimmt, macht der nächsten Schicht das Leben schwer.~Der Aufbau erkennt den neuen Schlüssel. Jetzt fehlt nur die Musik im Foyer.
team~Erstelle dienst mit nr NUMBER PRIMARY KEY und fk_id NUMBER als Pflichtverweis auf team(id). Folge der Kurskonvention.~CREATE TABLE dienst(nr NUMBER PRIMARY KEY, fk_id NUMBER NOT NULL REFERENCES team(id))~Das Präfix fk_ steht vor dem Namen des referenzierten Schlüssels. Verwende die Namen aus dem Modell genau. Oracle kennt weder ON UPDATE CASCADE noch Unterabfragen in CHECK.~CREATE TABLE kopie (fk_nr NUMBER REFERENCES buchung(nr))~Wie heißt der Schlüssel von team? Setze fk_ davor.
?CHECK mit SELECT auf team|ON UPDATE CASCADE~Welche Regel ist in Oracle direkt so zulässig?~CHECK (nr > 0)~Eine CHECK-Regel arbeitet mit der aktuellen Zeile. Beziehungen zu anderen Tabellen werden normalerweise als Fremdschlüssel modelliert.~CHECK (menge >= 1)~Braucht die Prüfung eine fremde Tabelle? Wähle die lokale Bedingung.

51~B-Seite~1~Ich habe eine Kiste mit CDs aus dem alten Studio. Die Tracknummer beginnt auf jeder CD wieder bei eins. Hilf mir beim Katalog.~Track 1 ist eine Aufnahme der ersten Premiere. Juna erkennt die Stimme ihres Vaters. Wir nehmen sie als Eröffnung.
dual~CD-Sammlung · Baue cd(id NUMBER PK, titel VARCHAR2(80) Pflicht) und track(fk_id NUMBER Verweis auf cd mit Löschkaskade, nr NUMBER, name VARCHAR2(80) Pflicht). Primärschlüssel von track ist (fk_id,nr).~CREATE TABLE cd(id NUMBER PRIMARY KEY,titel VARCHAR2(80) NOT NULL); CREATE TABLE track(fk_id NUMBER REFERENCES cd(id) ON DELETE CASCADE,nr NUMBER,name VARCHAR2(80) NOT NULL, PRIMARY KEY(fk_id,nr))~Ein zusammengesetzter Schlüssel macht die Nummer nur innerhalb der jeweiligen CD eindeutig. Erstelle zuerst die referenzierte Tabelle und trenne die Befehle mit Semikolon.~CREATE TABLE seite (album NUMBER,seite CHAR(1),PRIMARY KEY(album,seite))~Was hängt von der CD ab? Lege cd vor track an und gib dem Fremdschlüssel die Löschregel.

52~Die neue Kasse~3~Der erste Bon der Premiere darf keine negativen Stückzahlen enthalten. Eine Ware soll auf jedem Bon nur einmal stehen.~Die Struktur steht. Wir können die echten Daten einspielen.
kunde produkt~Toprast · Erstelle bon(nr NUMBER PK, fk_id NUMBER verweist auf kunde(id) mit SET NULL) und zeile(fk_nr NUMBER verweist auf bon(nr) mit CASCADE, fk_id NUMBER verweist auf produkt(id), menge NUMBER NOT NULL positiv). PK der Zeile ist (fk_nr,fk_id).~CREATE TABLE bon(nr NUMBER PRIMARY KEY,fk_id NUMBER REFERENCES kunde(id) ON DELETE SET NULL); CREATE TABLE zeile(fk_nr NUMBER REFERENCES bon(nr) ON DELETE CASCADE,fk_id NUMBER REFERENCES produkt(id),menge NUMBER NOT NULL CHECK(menge>0),PRIMARY KEY(fk_nr,fk_id))~Bei mehreren Fremdschlüsseln kann jeder eine andere Löschregel haben. Eine Bestellposition hängt vom Bon ab. Das Produkt bleibt unabhängig davon erhalten.~CREATE TABLE menge_test (anzahl NUMBER NOT NULL CHECK(anzahl>0))~Welche zwei Eltern hat zeile? Lege zuerst bon an und verweise dann auf bon und produkt.

53~Erste Einträge~0~Für die Premiere fehlen drei Kundeneinträge. Einen Namen übernehmen wir vom Team. Übe jede Form einmal.~Unsere neue Kasse kennt die drei Namen. Ada mailt eine Reservierung mit genauer Uhrzeit.
kunde team~Füge in kunde zuerst (4,'Foyer') ohne Spaltenliste, dann (5,'Bar') mit Spaltenliste ein. Übernimm danach per SELECT den Nachnamen von team.id=1 als Name für Kunde 6.~INSERT INTO kunde VALUES (4,'Foyer'); INSERT INTO kunde (id,name) VALUES (5,'Bar'); INSERT INTO kunde(id,name) SELECT 6,nachname FROM team WHERE id=1~VALUES liefert eine feste Zeile. Ohne Spaltenliste zählt die Reihenfolge im Schema. Eine SELECT-Quelle kann dagegen mehrere Zeilen liefern.~INSERT INTO kunde(name,id) VALUES ('Archiv',8)~Welcher Wert kommt aus der Datenbank? Verwende beim dritten INSERT direkt SELECT statt VALUES.

54~Die erste Reservierung~0~Die Karte soll am siebten März um 19 Uhr gelten. Die Druckzeit müssen wir separat festhalten.~Die Uhr stimmt. Noch zwei Gäste stehen vor dem Schalter.
buchung~Füge Buchung 430 für Ada Winter, Termin 13, Studio, 07.03.2026 19:00, ohne Storno und Platz 9 ein. Verwende TO_DATE.~INSERT INTO buchung VALUES (430,'Ada Winter',13,'Studio',TO_DATE('07.03.2026 19:00','DD.MM.YYYY HH24:MI'),NULL,9)~Das Format beschreibt den Text exakt. Für die aktuelle Uhrzeit liefert SYSDATE direkt ein Datum ohne Hochkommas.~INSERT INTO protokoll(zeitpunkt) VALUES (SYSDATE)~Welche zwei Zeichen stehen für Minuten? Verwende MI und setze für ein fehlendes Storno NULL.~need:to_date

55~Die Zwillinge~3~Bar und Garderobe kommen zusammen ins System. Geht das mit einem einzigen Oracle-Befehl?~Beide Kassen melden sich. Der erste Bon verweist aber auf einen Kunden, den es noch nicht gibt.
kunde~Lege die Kunden 4 mit Name Bar und 5 mit Name Garderobe mit INSERT ALL an.~INSERT ALL INTO kunde VALUES (4,'Bar') INTO kunde VALUES (5,'Garderobe') SELECT * FROM dual~INSERT ALL hat je Zielzeile eine INTO-Klausel. Die abschließende Abfrage liefert hier genau eine Quellzeile. Lokal wird die Form in einzelne Inserts übersetzt.~INSERT ALL INTO x VALUES (7) INTO x VALUES (8) SELECT * FROM dual~Wodurch wird der Befehl abgeschlossen? Nutze SELECT * FROM dual als Quelle.~need:insert +all

56~Noch unbekannt~3~Die Abendkasse wurde vergessen. Ihr erster Bon hat die Nummer 14. Bitte halte die Reihenfolge ein.~Jetzt sehen wir die Rechnung. Leider ist auf dem Bon der falsche Artikelpreis gespeichert.
kunde rechnung~Erzeuge Kunde 4 namens Abendkasse und Rechnung 14 für genau diesen Kunden.~INSERT INTO kunde VALUES (4,'Abendkasse'); INSERT INTO rechnung VALUES (14,4)~Ein Fremdschlüssel muss beim Einfügen auf einen gültigen Elternsatz zeigen. Sonst scheitert die referenzielle Integrität.~INSERT INTO kunde VALUES (9,'Pool')~Welche Tabelle ist unabhängig? Erstelle zuerst den Kunden.

57~Der Preis des Abends~3~Heute gilt für Saft der gleiche Nettopreis wie für Brot. Ändere ausschließlich Saft.~Die Karte am Tresen ist aktualisiert. Der alte Bon für das Deck ist storniert.
produkt~Übernimm für Produkt 4 den aktuellen preis von Produkt 2 per skalarer Unterabfrage.~UPDATE produkt SET preis=(SELECT preis FROM produkt WHERE id=2) WHERE id=4~SET bestimmt den neuen Wert. Das innere WHERE begrenzt die Quelle, das äußere WHERE das Ziel. Ohne äußere Bedingung ändern sich alle Zeilen.~UPDATE produkt SET preis=preis+1 WHERE id=1~Welche ID liefert den Wert? Innen 2, außen 4.~need:select

58~Bon im Papierkorb~3~Die Abrechnung für Kunde 2 wird neu erstellt. Alle seine alten Positionen müssen weg, die Bonköpfe brauchen wir zur Kontrolle.~Die Positionen sind entfernt. Ein Gast bittet anschließend um Löschung seiner Stammdaten.
kunde rechnung posten~Lösche alle posten, deren Rechnung zu Kunde 2 gehört. Andere Positionen und Rechnungen bleiben bestehen. Nutze eine Unterabfrage.~DELETE FROM posten WHERE fk_rechnung IN (SELECT nr FROM rechnung WHERE fk_kunde=2)~DELETE entfernt ganze Zeilen. Ohne WHERE leert es die Tabelle. Teste den Filter vorab gedanklich als SELECT. IN erlaubt mehrere Rechnungsnummern.~DELETE FROM posten WHERE fk_rechnung=99~Welche Liste verbindet Kunde und Position? Wähle aus rechnung die passenden nr.~need:select

59~Spuren löschen~0~Studio 11 war ein Testkunde. Lösche den Stammsatz und bewahre die Rechnungen auf.~Die Belege bleiben ohne Namen erhalten. Nun fehlt nur noch der Ersatzflug im neuen Plan.
kunde rechnung~Entferne kunde.id=1. Die beiden Rechnungen müssen erhalten bleiben und dürfen nicht mehr auf den Kunden verweisen. Die FK-Regel ist ON DELETE SET NULL.~DELETE FROM kunde WHERE id=1~ON DELETE SET NULL löst den Verweis automatisch. Ohne diese Regel müsstest du zuerst die betroffenen Fremdschlüssel auf NULL setzen.~UPDATE rechnung SET fk_kunde=NULL WHERE fk_kunde=9~Was erledigt die Löschregel bereits? Lösche nur den Elternsatz mit id 1.

60~Spätmaschine~1~Für morgen brauchen wir den Flugplan als Vorlage. Heute testen wir noch einmal die Kopie mit einer Verschiebung um 90 Minuten.~Der Pilot bestätigt. Die Ausbildungscrew kann mitfliegen, wenn sie bis dahin registriert ist.
flug~Kopiere Flug 33 als Flug 81 mit 90 Minuten späterem Abflug und späterer Ankunft. Behalte alle anderen Werte.~INSERT INTO flug SELECT 81,start,ziel,abflug+1.5/24,ankunft+1.5/24,pilot,copilot FROM flug WHERE id=33~In einer SELECT-Liste können Konstanten und Berechnungen neben unveränderten Spalten stehen. Die Reihenfolge muss zum Ziel passen.~SELECT TO_CHAR(SYSDATE+90/1440,'HH24:MI') FROM dual~Wie viele Tage sind 90 Minuten? Addiere 1.5/24 zu beiden Uhrzeiten.

61~Ausbildungscrew~2~Zwei Studierende vom Technikum helfen uns bei der Liveübertragung. Ich brauche eine kleine Liste mit Matrikelnummern.~Die beiden testen die letzte Kasse. Sie finden drei unvollständige Rechnungen.
dual~FH · Erstelle studi(matrikel NUMBER PRIMARY KEY, name VARCHAR2(30) NOT NULL). Füge 17 mit Eva und 23 mit Leon ein.~CREATE TABLE studi(matrikel NUMBER PRIMARY KEY,name VARCHAR2(30) NOT NULL); INSERT INTO studi VALUES (17,'Eva'); INSERT INTO studi VALUES (23,'Leon')~DDL schafft den Bauplan. DML füllt die Tabelle. Trenne die drei Anweisungen mit Semikolon.~CREATE TABLE gast(id NUMBER PRIMARY KEY)~Welche Anweisung macht die Inserts möglich? Beginne mit CREATE TABLE.

62~Kassensturz~3~Die drei Bons sind fast richtig. Korrigiere sie in einer Arbeitskopie. Dann bekommt der Empfang endlich eine eigene Ansicht.~Die Bücher stimmen. Juna braucht jetzt eine Übersicht, die beim nächsten Storno sofort mitgeht.
kunde rechnung posten~Toprast · Bon 10 braucht eine weitere Einheit von Produkt 1. Entferne Produkt 3 von Bon 11 und ergänze dort zwei Stück von Produkt 2. Ordne Bon 12 Kunde 1 zu.~UPDATE posten SET menge=menge+1 WHERE fk_rechnung=10 AND fk_produkt=1; DELETE FROM posten WHERE fk_rechnung=11 AND fk_produkt=3; INSERT INTO posten VALUES (11,2,2); UPDATE rechnung SET fk_kunde=1 WHERE nr=12~Bearbeite jede Position über beide Schlüssel. Der Kunde steht im Rechnungskopf. Halte den alten Wert durch einen relativen Ausdruck veränderbar.~UPDATE posten SET menge=menge-1 WHERE fk_rechnung=13 AND fk_produkt=1~Welche Tabelle kennt den Kunden? Führe die ersten drei Schritte auf posten aus, den letzten auf rechnung.
`)
function structure(id, names, probes = []) {
  const t = missions[id - 1].steps[0]
  t.schema = names.split(' ')
  t.probes = probes
  t.check =
    "SELECT name FROM sqlite_master WHERE type='table' AND name <> 'dual' ORDER BY name"
}
structure(44, 'event')
structure(
  45,
  'band',
  ['R', 'B', 'Q'].map((x) => "INSERT INTO band VALUES(1,'X',417,'" + x + "')"),
)
structure(46, 'sitz')
structure(47, 'bon')
Object.assign(missions[47].steps[0], {
  check:
    "SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name<>'dual'",
  require: 'drop +table +rechnung.*drop +table +kunde',
})
structure(
  49,
  'zugang',
  ['R', 'B', 'G', 'A', 'X'].map(
    (x) => "INSERT INTO zugang VALUES('" + x + "')",
  ),
)
structure(50, 'dienst')
structure(51, 'cd track')
structure(
  52,
  'bon zeile',
  [0, -1, 1, 2].map(
    (n) =>
      'INSERT INTO bon VALUES (1,1); INSERT INTO zeile VALUES(1,1,' + n + ')',
  ),
)
structure(61, 'studi')
for (const [id, names] of Object.entries({
  53: 'kunde team',
  54: 'buchung',
  55: 'kunde',
  56: 'rechnung kunde',
  57: 'produkt',
  58: 'posten rechnung kunde',
  59: 'rechnung kunde',
  60: 'flug',
  61: 'studi',
  62: 'posten rechnung kunde',
})) {
  const t = missions[id - 1].steps[0]
  t.audit = names.split(' ')
  t.check = 'SELECT * FROM ' + t.audit[0]
}
