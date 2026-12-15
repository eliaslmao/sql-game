import { episodes } from './episodes.js'
import { missions } from './story.js'
episodes(`
63~Die gläserne Kasse~3~Ich rechne jede Stunde dieselben Positionen nach. Gib mir eine Ansicht mit Netto, Steuer und Brutto. Die Originaldaten sollen bleiben, wo sie sind.~Der Kassenmonitor läuft. Jetzt braucht das Foyer eine kürzere Fassung ohne Einzelpreise.
posten produkt~Lege die View beleg mit den Spalten nr (Rechnungsnummer), artikel (Produktname), netto (Menge mal Preis), mwst (Prozent), steuer und brutto an. Runde Steuer und Brutto auf zwei Stellen.~CREATE VIEW beleg AS SELECT fk_rechnung AS nr,name AS artikel,menge*preis AS netto,mwst,ROUND(menge*preis*mwst/100.0,2) AS steuer,ROUND(menge*preis*(1+mwst/100.0),2) AS brutto FROM posten JOIN produkt ON fk_produkt=id~CREATE VIEW name AS SELECT speichert die Abfrage. Berechnungen brauchen Spaltennamen. Ein Alias der SELECT-Liste kann nicht im selben SELECT für eine zweite Formel eingesetzt werden.~CREATE VIEW kosten AS SELECT id,preis*2 AS doppelt FROM produkt~Wo findest du den Steuersatz? Verbinde posten mit produkt über fk_produkt und id.~alias

64~Der kleine Bildschirm~2~Die alte Anzeige alt zeigt alle Testkarten. Entferne sie und verwende die vorbereitete Ansicht aktiv für den neuen Monitor.~Juna sieht nur noch gültige Einträge. Sie will wissen, ob das Bild nach einem Storno automatisch stimmt.
buchung~Die Views alt (alle Buchungen) und aktiv (nur aktive Buchungen) existieren bereits. Lösche alt. Erstelle monitor mit gast und raum aus aktiv, nur für Termin 12.~DROP VIEW alt; CREATE VIEW monitor AS SELECT gast,raum FROM aktiv WHERE termin=12~DROP VIEW entfernt die Definition. Die zugrunde liegenden Daten bleiben erhalten. Eine View kann eine weitere View als Quelle verwenden.~CREATE VIEW nummern AS SELECT nr FROM aktiv~Was wird ersetzt und was wiederverwendet? Lösche alt und lies aus aktiv.~need:drop +view +alt.*from +aktiv

65~Das Livebild~0~Wir testen eine Absage. Wenn Nummer 419 storniert wird, muss der Name vom Monitor verschwinden.~Die Absage ist sofort sichtbar. Ich hätte gern einen Knopf, der direkt in der Übersicht Plätze ändern kann.
buchung~Die View aktiv zeigt alle Buchungsspalten mit storno IS NULL. Setze in der Basistabelle bei 419 storno auf J. Die Kontrolle zeigt danach die View.~UPDATE buchung SET storno='J' WHERE nr=419~Eine gewöhnliche View speichert die Abfrage. Beim erneuten Lesen zählen die aktuellen Daten der Basistabellen. Sichtbarkeit zwischen Sitzungen hängt vom Commit ab.~SELECT gast FROM aktiv~Welche Tabelle speichert wirklich Zeilen? Ändere buchung und lies danach aktiv.

66~Ein riskanter Knopf~2~Ari will im Summenbericht einen Betrag überschreiben. Welche Rechnung würde das ändern? Genau da liegt unser Problem.~Den Summenbericht sperren wir. Für die Tür bauen wir stattdessen eine einfache Zeilensicht.
?Eine einfache Projektion mit Primärschlüssel|Eine einzelne Tabelle mit normalem WHERE~Welche View ist ohne zusätzliche Trigger wegen fehlender eindeutiger Zuordnung nicht direkt aktualisierbar?~Eine Gruppensumme mit GROUP BY~Aggregate, DISTINCT, Mengenoperatoren und Gruppierung verhindern die einfache Rückübersetzung. Im Kurs sind außerdem ORDER BY und Subselects in der Ausgabeliste als Einschränkungen zu prüfen. Bei Joins ist die Schlüsselerhaltung entscheidend.~Die Summe 10 könnte aus 6 + 4 oder 7 + 3 entstehen.~Auf welche Zeile soll eine Änderung zurückfallen? Eine Zusammenfassung verliert die Zuordnung.
?Alle Tabellen des Joins|Nur die Tabelle mit mehr Zeilen~Welche Tabelle kommt für eine direkte Änderung über eine Oracle-Join-View grundsätzlich infrage?~Eine schlüsselerhaltende Tabelle~Schlüsselerhaltend heißt, dass ein Schlüssel der Basistabelle auch im Join jede ihrer vorkommenden Zeilen eindeutig identifiziert. Prüfe immer die konkrete DML-Operation.~Bei vielen Positionen pro Bon wiederholt sich der Bonkopf.~Was muss eindeutig bleiben? Die Schlüssel der zu ändernden Zeilen.

67~Die Türprobe~0~Ich will nur Plätze umsetzen. Testen wir zuerst, welche Aktionen eine einfache Sicht überhaupt erlaubt.~Der Sitzwechsel funktioniert. Jetzt können wir dasselbe Prinzip für die Kasse und den Flughafen einsetzen.
?INSERT ohne nr gelingt immer|Keinerlei Änderung ist erlaubt~Oracle-Modell. Die View enthält nur gast und platz aus einer Basistabelle mit nr als Pflichtfeld ohne Default. Welche Aussage trifft zu?~UPDATE von platz ist möglich, INSERT ohne nr scheitert~Eine direkte Basisspalte kann aktualisierbar sein. Beim Einfügen müssen trotzdem alle Pflichtfelder einen Wert bekommen. DELETE benötigt keinen neuen Schlüssel.~CREATE VIEW tuer AS SELECT gast,platz FROM buchung~Welche Operation erzeugt eine neue Zeile? Nur beim Einfügen muss nr neu belegt werden.
?DELETE setzt alle Felder auf NULL|DELETE löscht nur die Definition~Was bewirkt DELETE auf einer löschbaren einfachen View für die ausgewählten Zeilen?~Die zugehörigen Basiszeilen werden entfernt~DROP VIEW entfernt die Definition, DELETE entfernt Zeilen aus der zugrunde liegenden Tabelle.~DELETE FROM tuer WHERE platz=5~Wo liegen die Daten? Eine gewöhnliche View hat keinen eigenen Zeilenspeicher.

68~Ein Cent zu viel~3~Der Tresen meldet eine Preiskorrektur. Bitte ändere die Preisliste über die neue Sicht und kontrolliere das Original.~Der neue Preis ist auch im Kassensystem angekommen. Die Flughafencrew möchte denselben Komfort.
produkt~Toprast · Simulierte schreibbare View karte(id,name,preis) auf produkt. Erhöhe über karte nur für id 1 den Preis um 1. Die Kontrolle liest produkt.~UPDATE karte SET preis=preis+1 WHERE id=1~SQLite verwendet hier einen vorbereiteten INSTEAD OF Trigger als Modell der Oracle-Änderung. Er schreibt den Preis auf den passenden Basissatz zurück.~UPDATE karte SET preis=9 WHERE id=2~Welche Schnittstelle wurde verlangt? Adressiere karte und verwende einen relativen Preis.~need:update +karte

69~Crew am Gate~1~Der Flughafen braucht eine Personalliste ohne Gehälter. Zeig nur Namen und Kennungen und teste eine Korrektur.~Die Liste ist online. Als alle gleichzeitig suchen, friert der alte Terminal ein.
team~Flughafen · Erstelle personal_view mit id, vorname und nachname aus team. Korrigiere danach den Nachnamen der Person 6 in der Basistabelle auf Wolf. Die Kontrolle liest die View.~CREATE VIEW personal_view AS SELECT id,vorname,nachname FROM team; UPDATE team SET nachname='Wolf' WHERE id=6~Eine Projektion kann sensible Spalten ausblenden. Prüfe durch eine Änderung der Basis, dass die View den korrekten Ausschnitt zeigt.~CREATE VIEW namen AS SELECT nachname FROM team~Welches Feld bleibt nur in der Basis? Lass das Gehalt weg und verwende die vorgegebene ID.

70~Stau am Scanner~2~Die Suche nach Termin und Gast wird zäh. Für den Test liegt noch ein alter Index auf raum herum.~Die Suche hat einen neuen Zugangspfad. Jetzt prüfen wir, ob wir für die Nummer wirklich noch einen brauchen.
buchung~Entferne den vorhandenen Index ix_alt. Erstelle ix_einlass auf buchung mit termin, dann gast. Gleichnamige Gäste müssen erlaubt bleiben.~DROP INDEX ix_alt; CREATE INDEX ix_einlass ON buchung(termin,gast)~Ein Index hält Suchschlüssel in einer zusätzlichen Struktur. Bei mehrspaltigen Indizes zählt die Reihenfolge. UNIQUE unterbindet doppelte Schlüssel und wäre hier zu streng.~CREATE UNIQUE INDEX ix_code ON band(code)~Darf derselbe Gast zweimal vorkommen? Lege einen normalen Index mit termin an erster Stelle an.

71~Doppelte Arbeit~3~Im Budget steht ein weiterer Index für jede Primärschlüsselspalte. Brauchen wir den überhaupt?~Den doppelten Index streichen wir. Das Budget reicht für die tatsächlich langsamen Suchvorgänge.
?Für jeden Fremdschlüssel entsteht immer ein Index|Eine Tabelle darf nur einen Index haben~Was gilt in Oracle beim Anlegen eines gewöhnlichen PRIMARY KEY oder UNIQUE Constraints?~Oracle nutzt einen geeigneten Index oder erzeugt ihn bei Bedarf~Oracle kann einen vorhandenen passenden Index wiederverwenden. Vor einer Neuanlage zuerst vorhandene Indizes ansehen. Fremdschlüssel erhalten nicht generell automatisch einen Index.~Ein zweiter Index nur auf der bereits abgedeckten nr ist häufig redundant.~Welche Regel muss Eindeutigkeit prüfen? PRIMARY KEY und UNIQUE profitieren von einer Suchstruktur.

72~Hinter der Anzeige~2~Die Tür sucht über eine View nach Personen pro Abteilung, sortiert nach Nachname. Wohin gehört der Index?~Die Grundtabelle trägt die Suchstruktur. Ari fragt, warum wir das nicht für jedes Feld machen.
team~Die normale View personal zeigt team. Die häufigste Suche filtert auf abt und sortiert nach nachname. Erstelle ix_personal auf der Basistabelle in passender Reihenfolge.~CREATE INDEX ix_personal ON team(abt,nachname)~Analysiere WHERE, JOIN und ORDER BY. Ein Gleichheitsfilter am Anfang und der Sortierschlüssel danach können zusammenpassen. Eine normale View speichert die Zeilen nicht selbst.~CREATE INDEX ix_chef ON team(fk_chef)~Welche Spalte grenzt zuerst ein? Verwende abt als erste Indexspalte.
?Die View enthält die Indexdaten|Die Reihenfolge ist immer egal~Warum beginnt der Index mit abt?~Gleiche Abteilungen liegen zusammen, darin sind Nachnamen geordnet~Die Indexreihenfolge kann sowohl Suche als auch Sortierung unterstützen. Die tatsächliche Nutzung entscheidet der Optimierer.~Ein Telefonbuch nach Stadt und Name sortiert zuerst nach Stadt.~Was steht in der WHERE-Bedingung? Der Gleichheitsfilter begrenzt den Bereich.

73~Der Preis der Eile~3~Die Crew schreibt jede Sekunde neue Karten. Ist es klug, alle Spalten zu indizieren?~Wir messen zuerst. Die Namenssuche ignoriert Großschreibung. Deshalb hilft der bisherige Index nicht wie erwartet.
?Indizes kosten nur beim ersten Erstellen Zeit|Jede kleine Tabelle braucht sechs Indizes~Was spricht gegen unnötige Indizes?~Mehr Speicher und Pflegeaufwand bei INSERT, UPDATE und DELETE~Änderungen an betroffenen Schlüsseln müssen im Index nachgeführt werden. Kleine Tabellen können vollständig schneller gelesen werden. Vier bis sechs ist eine Kursfaustregel und keine technische Obergrenze.~Eine häufig geänderte Statusspalte mit zwei Ausprägungen ist nicht automatisch ein guter Kandidat.~Welche Operation muss zusätzliche Strukturen pflegen? Denke an die Schreibzugriffe.

74~Groß und klein~2~Die Suche wandelt Namen in Großbuchstaben um. Wir möchten die gleiche Schreibweise im Index nutzen.~Die Suche erkennt jetzt auch gemischte Schreibweisen. Der letzte Belastungstest läuft an.
team~Erstelle den funktionsbasierten Index ix_name auf UPPER(nachname) von team.~CREATE INDEX ix_name ON team(UPPER(nachname))~Ein normaler Index sortiert die Originalwerte. Für UPPER(nachname) < 'G' wird eine andere Ausdrucksordnung benötigt. Ein passender Funktionsindex kann helfen.~CREATE INDEX ix_klein ON team(LOWER(vorname))~Welcher Ausdruck wird gesucht? Verwende genau denselben Ausdruck im Index.

75~Generalprobe~2~Die Spedition sucht Koffer pro Flug und sortiert sie nach Gewicht. Die Liste wächst auf mehrere Millionen Zeilen. Entscheide, was wir testen.~Der Scanner reagiert wieder. Jetzt wollen zwei Schalter gleichzeitig den letzten Platz vergeben.
koffer~Indizes · Erstelle ix_ladung für die Suche mit WHERE fk_flug = 32 ORDER BY kg auf koffer.~CREATE INDEX ix_ladung ON koffer(fk_flug,kg)~Der Index soll zu wiederkehrenden Abfragen passen. Miss anschließend mit echten Daten und einem Ausführungsplan. Der Simulator bewertet nur die Struktur.~CREATE INDEX ix_route ON flug(start,ziel)~Welche Spalte ist fest und welche sortiert? Flug zuerst, Gewicht danach.
?Weil kg immer eindeutig ist|Weil dadurch jeder Schreibzugriff schneller wird~Welches Argument stützt diese Wahl?~Der Index grenzt auf einen Flug ein und liefert darin geordnete Gewichte~Ein sinnvoller Index folgt dem Zugriffsmuster. Der Optimierer kann dennoch einen anderen Weg bevorzugen.~Ein Filter auf kg alleine profitiert nicht zwingend gleich stark.~Was will der Schalter sehen? Einen sortierten Teil der Tabelle.
`)
function set(id, opt) {
  Object.assign(missions[id - 1].steps[0], opt)
}
const active =
  'CREATE VIEW aktiv AS SELECT * FROM buchung WHERE storno IS NULL;'
set(63, {
  check: 'SELECT * FROM beleg',
  views: ['beleg'],
  audit: ['posten', 'produkt'],
})
set(64, {
  before: active + 'CREATE VIEW alt AS SELECT * FROM buchung',
  check: 'SELECT * FROM monitor',
  views: ['aktiv', 'monitor'],
  audit: ['buchung'],
})
set(65, { before: active, check: 'SELECT * FROM aktiv', audit: ['buchung'] })
set(68, {
  before:
    'CREATE VIEW karte AS SELECT id,name,preis FROM produkt; CREATE TRIGGER preis INSTEAD OF UPDATE ON karte BEGIN UPDATE produkt SET preis=NEW.preis WHERE id=OLD.id; END;',
  check: 'SELECT * FROM produkt',
  audit: ['produkt'],
})
set(69, {
  check: 'SELECT * FROM personal_view',
  views: ['personal_view'],
  audit: ['team'],
  headers: true,
})
for (const i of [70, 72, 74, 75])
  set(i, {
    nativeCase: i === 74,
    before: i === 70 ? 'CREATE INDEX ix_alt ON buchung(raum)' : '',
    check:
      "SELECT lower(name),lower(tbl_name),lower(replace(substr(sql,instr(sql,'(')),' ','')),lower(sql) LIKE '%unique%' FROM sqlite_master WHERE type='index' AND sql IS NOT NULL",
    audit: missions[i - 1].steps[0].tables,
  })
