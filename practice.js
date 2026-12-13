import { missions, sql } from './story.js'
function extend(n, ...steps) {
  missions[n - 1].steps.push(...steps)
}
extend(
  1,
  sql(
    'buchung',
    'Für den Nebeneingang brauchen wir alle aktiven Ticketnummern aus der Aula oder dem Deck, außer Nummer 417. Zeige nur nr. Übe OR und NOT mit Klammern.',
    "SELECT nr FROM buchung WHERE (raum='Aula' OR raum='Deck') AND NOT (nr=417) AND storno IS NULL",
    'AND bindet stärker als OR. Wenn der Ausschluss für beide Räume gelten soll, gruppiere zuerst die alternativen Räume in Klammern. NOT kehrt eine Bedingung um.',
    'SELECT nr FROM buchung WHERE (termin=12 OR termin=13) AND NOT (platz=2)',
    'Was muss auf beide Räume zutreffen? Gruppiere die Alternativen und schließe danach 417 mit NOT aus.',
    { require: '(?=.*\\bor\\b)(?=.*\\bnot\\b)' },
  ),
)
for (const [op, term] of [
  ['ANY', 'mindestens einem'],
  ['ALL', 'jedem'],
]) {
  extend(
    34,
    sql(
      'team',
      'Zeige vorname aller Personen, deren Gehalt über ' +
        term +
        ' Gehalt der Abteilung 2 liegt. Verwende > ' +
        op +
        ' mit einer einspaltigen Unterabfrage.',
      'SELECT vorname FROM team WHERE gehalt > ' +
        op +
        ' (SELECT gehalt FROM team WHERE abt=2)',
      'Ein Vergleich mit ANY braucht einen wahren Treffer. ALL verlangt, dass kein Gegenbeispiel vorkommt. Bei einer leeren Menge ist ANY falsch und ALL wahr. Die lokale Übersetzung unterstützt hier direkte Vergleiche einer Spalte mit einer einfachen Unterabfrage.',
      'SELECT id FROM team WHERE id > ' +
        op +
        ' (SELECT id FROM team WHERE abt=1)',
      'Welche Gehälter bilden die Vergleichsliste? Wähle innen gehalt aus der Abteilung 2 und vergleiche außen.',
      { require: '> *' + op },
    ),
  )
}
extend(
  46,
  sql(
    'dual',
    'Oracle-Syntaxprobe · Füge in sitz die Regel pos für nr > 0 hinzu. Deaktiviere sie anschließend. Schreibe zwei ALTER TABLE-Anweisungen.',
    'ALTER TABLE sitz ADD CONSTRAINT pos CHECK (nr>0); ALTER TABLE sitz DISABLE CONSTRAINT pos',
    'Die lokale Syntaxprobe verfolgt die Definition und den Aktivierungszustand der benannten Regel. Oracle kann eine Regel ohne Löschen deaktivieren. ADD und DISABLE sind getrennte Schritte.',
    'ALTER TABLE preis ADD CONSTRAINT positiv CHECK (betrag>0); ALTER TABLE preis DISABLE CONSTRAINT positiv',
    'Wie beziehst du dich auf die angelegte Regel? Verwende nach DISABLE CONSTRAINT den gleichen Namen.',
    { alter: true },
  ),
)
extend(
  53,
  sql(
    'kunde',
    'Übe INSERT mit Spaltenliste. Füge Kunde 8 namens Garderobe ein. Gib zuerst die Spalte name und dann id an.',
    "INSERT INTO kunde(name,id) VALUES ('Garderobe',8)",
    'Eine explizite Spaltenliste bestimmt die Zuordnung unabhängig von der Tabellendefinition.',
    "INSERT INTO kunde(id,name) VALUES (9,'Pool')",
    'Welche Reihenfolge ist verlangt? Gib die Werte in der gleichen Reihenfolge an.',
    {
      audit: ['kunde'],
      check: 'SELECT * FROM kunde',
      require: 'kunde *[(] *name *, *id',
    },
  ),
)
extend(
  54,
  sql(
    'buchung',
    'Erstelle einen Probedruck als Buchung 431 für Ben Mayer, Termin 12, Deck, zum aktuellen Systemzeitpunkt. Storno und Platz sind leer.',
    "INSERT INTO buchung VALUES (431,'Ben Mayer',12,'Deck',SYSDATE,NULL,NULL)",
    'SYSDATE ist das aktuelle Datum einschließlich Uhrzeit. Es braucht bei Oracle keine Klammern und keine Anführungszeichen. Die Zeit der Spielwelt ist fixiert.',
    "SELECT TO_CHAR(SYSDATE,'HH24:MI') FROM dual",
    'Was ist dynamisch? Setze SYSDATE in die fünfte Spalte.',
    { audit: ['buchung'], check: 'SELECT * FROM buchung', require: 'sysdate' },
  ),
)
extend(
  70,
  sql(
    'buchung',
    'Zusatzprobe · Lege den eindeutigen Index ix_ticket auf der Kombination termin und nr an.',
    'CREATE UNIQUE INDEX ix_ticket ON buchung(termin,nr)',
    'Ein zusammengesetzter eindeutiger Index erzwingt die Eindeutigkeit der Kombination. Dieser redundant abgesicherte Test wird anschließend zurückgesetzt.',
    'CREATE UNIQUE INDEX ix_a ON team(id)',
    'Welche Eigenschaft schließt doppelte Paare aus? Setze UNIQUE vor INDEX.',
    { check: missions[69].steps[0].check, audit: ['buchung'] },
  ),
)
extend(
  77,
  sql(
    'konto',
    'Überweise zunächst versehentlich das gesamte Guthaben von Konto 1 an Konto 2. Verwirf mit einem vollständigen ROLLBACK beide Änderungen. Die Transaktion läuft.',
    'UPDATE konto SET saldo=saldo+(SELECT saldo FROM konto WHERE id=1) WHERE id=2; UPDATE konto SET saldo=0 WHERE id=1; ROLLBACK',
    'Eine vollständige Rücknahme verwirft alle offenen Änderungen. Wichtig ist, den ursprünglichen Betrag zu lesen, bevor er überschrieben wird.',
    'UPDATE konto SET saldo=0 WHERE id=2; ROLLBACK',
    'Wann brauchst du noch den alten Betrag? Schreibe zuerst die Gutschrift und lösche danach den Quellbetrag.',
    {
      before: 'BEGIN',
      check: 'SELECT * FROM konto',
      audit: ['konto'],
      require: 'update.*update.*rollback',
    },
  ),
)
missions[1].steps[0].require = '^(?!.*\\bor\\b).*\\blike\\b'
missions[2].steps[0].require = 'from +buchung +[a-z][a-z0-9_]* +where'
missions[52].steps[0].require =
  'insert +into +kunde +values.*insert +into +kunde *[(].*insert +into +kunde.*select'
