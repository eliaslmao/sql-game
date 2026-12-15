import { episodes } from './episodes.js'
import { missions, mission, sql } from './story.js'
episodes(`
76~Alles oder nichts~3~Das Budget für den letzten Platz wechselt von Konto 1 zu Konto 2. Nach der Abbuchung fällt der Strom aus. Was darf übrig bleiben?~Die Überweisung bleibt ganz. An der Kasse möchten wir nun einen einzelnen Fehler zurücknehmen können.
?Nur die Abbuchung bleibt|Eine halbe Gutschrift ist zulässig~Beide Änderungen gehören in eine gemeinsame Transaktion. Was garantiert Atomarität nach einem Abbruch vor dem Commit?~Keine der beiden Änderungen wird dauerhaft übernommen~ACID bedeutet Atomarität (ganz oder gar nicht), Konsistenz (gültige Regeln vor und nach der Transaktion), Isolation (kontrollierte Sicht anderer Sitzungen) und Dauerhaftigkeit (bestätigte Änderungen überstehen einen Neustart).~K1 verliert 10 und K2 gewinnt 10. Die Gesamtsumme bleibt erhalten.~Was ist die Einheit der Arbeit? Beide Buchungen bilden ein Ganzes.
?Konsistenz|Isolation|Atomarität~Die bestätigte Gutschrift bleibt nach Neustart erhalten. Welche Eigenschaft ist das?~Dauerhaftigkeit~Ein Commit schließt die Transaktion ab. Isolation bestimmt dagegen, was andere zeitgleich sehen.~Ein bestätigtes Ticket bleibt nach Stromausfall gebucht.~Geht es um Gleichzeitigkeit oder Beständigkeit? Der Zeitpunkt ist nach dem Commit.

77~Der rote Knopf~3~Wir testen eine Überweisung. Ich will den versehentlichen Zuschlag zurücknehmen, ohne den eigentlichen Transfer zu verlieren.~Die Beträge stimmen. Doch an der Nachbarkasse steht noch der alte Wert.
konto~Überweise 10 von Konto 1 auf 2. Setze danach SAVEPOINT sp1, addiere versehentlich weitere 5 auf Konto 2, rolle bis sp1 zurück und bestätige. Die Transaktion läuft bereits.~UPDATE konto SET saldo=saldo-10 WHERE id=1; UPDATE konto SET saldo=saldo+10 WHERE id=2; SAVEPOINT sp1; UPDATE konto SET saldo=saldo+5 WHERE id=2; ROLLBACK TO SAVEPOINT sp1; COMMIT~SAVEPOINT merkt eine Stelle innerhalb der Transaktion. ROLLBACK TO kehrt dorthin zurück. ROLLBACK allein verwirft alle offenen Änderungen. COMMIT macht sie dauerhaft. Jede Abgabe nutzt eine neue Arbeitskopie.~SAVEPOINT test; UPDATE konto SET saldo=0; ROLLBACK TO test; COMMIT~Wann war der Saldo korrekt? Setze die Marke direkt nach der zweiten Änderung.~need:savepoint +sp1.*update.*rollback +to.*sp1.*commit

78~Vier Gerüchte~2~Die Crew beschreibt vier verschiedene Störungen. Gib jeder einen Namen, bevor wir die Kassen wieder zusammenschalten.~Die erste Meldung war ein Gerücht. Oracle zeigt keine unbestätigten Fremdänderungen. Die anderen schauen wir genauer an.
?Lost Update|Phantom Read|Non-Repeatable Read~Eine Sitzung liest eine fremde Änderung vor deren Commit. Welcher Fehler wäre das?~Dirty Read~Dirty bedeutet unbestätigt. Oracle verhindert solche Lesezugriffe in den üblichen Isolationsstufen.~B liest einen neuen Betrag, obwohl A danach zurückrollt.~Ist der Wert schon bestätigt? Unbestätigtes Lesen ist schmutzig.
?Dirty Read|Phantom Read|Non-Repeatable Read~Beide lesen 100. A schreibt 90 und bestätigt. B schreibt auf Basis des alten Werts 80 und bestätigt. Welcher Effekt liegt vor?~Lost Update~Beim Überschreiben auf Basis eines veralteten Werts kann die erste Änderung verloren gehen. Relative Updates oder vorheriges Sperren können helfen.~Zwei Personen bearbeiten eine Kopie desselben Plans. Die letzte Kopie verdrängt die erste.~Welche Änderung verschwindet? Das erste Update geht verloren.
?Dirty Read|Lost Update|Phantom Read~Dieselbe Zeile zeigt beim zweiten Lesen nach fremdem Commit einen anderen Betrag.~Non-Repeatable Read~Es geht um den geänderten Wert derselben Zeile. Die Anzahl kann gleich bleiben.~Erst 100, dann 90 bei identischer ID.~Was bleibt gleich? Der Schlüssel, aber nicht der Betrag.
?Dirty Read|Lost Update|Non-Repeatable Read~Eine wiederholte Bereichsabfrage findet nach einem fremden Insert und Commit eine zusätzliche passende Zeile.~Phantom Read~Phantome verändern die Menge der Treffer einer Bedingung.~Erst drei aktive Karten, später vier.~Was ist neu? Eine weitere Zeile taucht auf.

79~Sichtfenster~2~Welche Meldungen können wir im normalen Oracle-Betrieb sehen? Trage die vier Zeilen der klassischen Isolationstabelle zusammen.~Wir bleiben für den Einlass bei READ COMMITTED. Am zweiten Schalter wartet jetzt ein Schreibzugriff.
?Nur Phantom Read|Keine~Standardmodell READ UNCOMMITTED. Welche der drei Leseanomalien sind möglich?~Dirty, Non-Repeatable und Phantom~Im klassischen SQL-Modell nimmt der Schutz mit jeder Stufe zu. Oracle bietet als reguläre Stufen READ COMMITTED und SERIALIZABLE an.~Schwächste Stufe bedeutet keine der drei Garantien.~Was ist schon festgeschrieben? Sogar unbestätigte Änderungen könnten sichtbar sein.
?Alle drei|Nur Dirty Read|Keine~Oracle-Standard READ COMMITTED. Welche Leseanomalien bleiben zwischen zwei Abfragen möglich?~Non-Repeatable und Phantom~Jede einzelne Abfrage erhält eine konsistente Sicht. Die nächste Abfrage kann später bestätigte Daten sehen.~Zwei SELECTs in einer Sitzung dürfen unterschiedliche aktuelle Werte zeigen.~Was verhindert committed? Es schließt Dirty Reads aus.
?Alle drei|Dirty und Non-Repeatable|Keine~Klassisches REPEATABLE READ. Welche Anomalie ist noch erlaubt?~Phantom Read~Wiederholbar gelesene einzelne Zeilen sind geschützt. Neue Bereichstreffer bleiben im klassischen Modell möglich. Konkrete Systeme können stärker schützen.~Eine neue passende Karte ändert die Trefferliste.~Sind neue Treffer dieselbe Zeile? Denke an zusätzliche Zeilen.
?Alle drei|Nur Phantom Read|Dirty Read~SERIALIZABLE. Welche der drei Leseanomalien ist erlaubt?~Keine~Die stärkste Stufe der klassischen Tabelle verhindert alle drei. In Oracle können konkurrierende Schreibvorgänge zu einem Serialisierungsfehler führen.~Ein erneuter Versuch kann nach einem Konflikt notwendig sein.~Bleibt eine Lücke in der stärksten Stufe? Keine der drei.

80~Zwei Hände am Schloss~0~Schalter A reserviert Platz 8. B versucht, denselben Platz zu ändern. Was sage ich der wartenden Gruppe?~Wir lassen A zuerst abschließen. Für die Schlussprobe reservieren wir gezielt, was wir anfassen wollen.
?B überschreibt sofort|B liest die unbestätigte Reservierung~A hat eine Zeile geändert und noch nicht bestätigt. B führt ein UPDATE auf dieselbe Zeile ohne Zeitlimit aus.~B wartet auf die Freigabe der Zeilensperre~Konkurrierende Schreiber derselben Zeile warten. Normale Leser sehen währenddessen die zuvor bestätigte Version.~A beendet mit COMMIT oder ROLLBACK. Danach kann B fortfahren.~Wer hält die Zeile? Sie bleibt bis zum Abschluss der Transaktion gesperrt.
?Ein einfaches Warten ohne Zyklus|Ein Phantom Read~A hält Zeile 1 und braucht 2. B hält 2 und braucht 1. Was ist entstanden?~Deadlock, ORA-00060~Der Wartezyklus ist unauflösbar. Oracle bricht eine beteiligte Anweisung ab. Eine einheitliche Reihenfolge der Sperren hilft, solche Zyklen zu vermeiden.~Sperre bei Überweisungen zuerst die kleinere Konto-ID.~Kann eine Sitzung von selbst fertig werden? Beide benötigen die jeweils andere Ressource.

81~Nur dieser Platz~2~Wir brauchen kurz exklusiven Zugriff auf eine Karte. Die anderen Schalter sollen weiterarbeiten können.~Die Reservierung blockiert nur den gewünschten Platz. Jetzt folgt der letzte Sicherheitstest.
?LOCK TABLE buchung IN EXCLUSIVE MODE|SELECT * FROM buchung~Welche Oracle-Anweisung reserviert gezielt Buchung 417 zur späteren Änderung?~SELECT * FROM buchung WHERE nr=417 FOR UPDATE~SELECT … FOR UPDATE sperrt ausgewählte Zeilen für eine geplante Änderung. Ein gewöhnliches SELECT liest konsistent, ohne diese Schreibsperre. Halte Transaktionen kurz.~SELECT saldo FROM konto WHERE id=2 FOR UPDATE~Was muss exklusiv sein? Nur die ausgewählte Zeile.
?Für jede einzelne Namenssuche|Als Ersatz für ein normales SELECT~Wann ist LOCK TABLE buchung IN EXCLUSIVE MODE am ehesten gerechtfertigt?~Bei einer seltenen koordinierten Wartung ohne parallele Schreiber~Eine exklusive Tabellensperre schränkt fremde Datenänderungen stark ein. Normale konsistente Lesezugriffe bleiben möglich.~Ein einzelner Sitzwechsel braucht keine exklusive Tabellensperre.~Wie groß ist die betroffene Datenmenge? Nur ein umfassender Wartungsvorgang rechtfertigt die grobe Sperre.

82~Zurück zum Signal~3~Der Strom ist wieder da. Sage vor dem Test voraus, welcher Saldo nach einer teilweisen Rücknahme bleibt.~Marke und Rücknahme funktionieren. Nika öffnet zwei Terminals für die Generalprobe.
?30|45|50~Konto 2 beginnt bei 30. Wir addieren 10, setzen eine Marke, addieren 5, rollen zur Marke zurück und bestätigen. Was bleibt?~40~Eine Rücknahme bis zur Marke hebt nur Änderungen nach dieser Marke auf. Bestätige erst danach.~100 minus 20, Marke, minus 10, zurück zur Marke ergibt 80.~Welcher Betrag stand an der Marke? Behalte nur die erste Addition.
konto~Spiele die Vorhersage auf Konto 2 nach. Addiere 10, setze die Marke test, addiere 5, gehe zur Marke zurück und bestätige.~UPDATE konto SET saldo=saldo+10 WHERE id=2; SAVEPOINT test; UPDATE konto SET saldo=saldo+5 WHERE id=2; ROLLBACK TO test; COMMIT~In der lokalen Arbeitskopie ist BEGIN bereits ausgeführt. Verwende die fünf Schritte in der richtigen Reihenfolge.~SAVEPOINT x; ROLLBACK TO x; COMMIT~Welche Marke muss wieder genannt werden? Nutze den Namen test in SAVEPOINT und ROLLBACK TO.~need:savepoint +test.*update.*rollback +to.*test.*commit
`)
for (const i of [77, 82])
  Object.assign(missions[i - 1].steps.at(-1), {
    before: 'BEGIN',
    check: 'SELECT * FROM konto',
    audit: ['konto'],
  })
const sims = [
  [
    'Lesen vor COMMIT',
    'A1+ B1?',
    '100',
    '110',
    'Wartet',
    'A sieht eigene Änderungen. B liest den bestätigten Anfangswert.',
  ],
  [
    'Lesen nach COMMIT',
    'A1+ AC B1?',
    '110',
    '100',
    'Wartet',
    'COMMIT veröffentlicht die neue Version für den nächsten Lesezugriff.',
  ],
  [
    'Rücknahme',
    'A1+ AR B1?',
    '100',
    '110',
    'Wartet',
    'ROLLBACK verwirft die Änderung und löst die Sperre.',
  ],
  [
    'Konkurrierende Schreiber',
    'A1+ B1+',
    'Wartet',
    '120',
    'Deadlock',
    'Ein einzelner blockierter Schreiber ist noch kein Zyklus.',
  ],
  [
    'Unabhängige Zeilen',
    'A1+ B2+ B2?',
    '40',
    '30',
    'Wartet',
    'Verschiedene Zeilen können gleichzeitig geändert werden.',
  ],
  [
    'Lesesperre für Änderungen',
    'A1! B1?',
    '100',
    '110',
    'Wartet',
    'FOR UPDATE blockiert fremde Schreiber, erlaubt aber konsistentes Lesen.',
  ],
  [
    'Der Kreis',
    'A1+ B2+ A2+ B1+',
    'Deadlock',
    'Wartet nur auf A',
    '120',
    'Die zweite Wartekante schließt den Kreis. Oracle meldet ORA-00060.',
  ],
]
export function simulate(sequence) {
  const data = [0, 100, 30],
    locks = {},
    waiting = {},
    pending = { A: {}, B: {} }
  return sequence.split(' ').map((op) => {
    const [s, k, a] = op,
      other = s === 'A' ? 'B' : 'A'
    if (k === 'C' || k === 'R') {
      if (k === 'C') Object.assign(data, pending[s])
      pending[s] = {}
      for (const i in locks) if (locks[i] === s) delete locks[i]
      return [s, k === 'C' ? 'COMMIT' : 'ROLLBACK', 'Frei']
    }
    const action =
      a === '?'
        ? 'SELECT saldo'
        : a === '!'
          ? 'SELECT saldo FOR UPDATE'
          : 'UPDATE saldo = saldo + 10'
    const value = pending[s][k] ?? data[k]
    let out
    if (a === '?') out = String(value)
    else if (locks[k] === other) {
      waiting[s] = other
      out = waiting[other] === s ? 'Deadlock' : 'Wartet'
    } else {
      locks[k] = s
      if (a === '+') pending[s][k] = value + 10
      out = 'Gesperrt'
    }
    return [s, action + ' · Konto ' + k, out]
  })
}
mission(
  83,
  'Zwei Terminals',
  2,
  'Sieben Szenarien bis zur Freigabe. Spiele jede Sitzung schrittweise durch und sage den letzten Zustand voraus.',
  'Der Schichtwechsel klappt. Wir sind bereit. Die Probe war für die Wiedereröffnung des alten Studios. Jetzt übernimmst du die Regie.',
  ...sims.map(([name, seq, answer, b, c, lesson]) => ({
    ...sql(
      '',
      name +
        '. Was zeigt die letzte Anweisung? Konto 1 beginnt bei 100, Konto 2 bei 30.',
      answer,
      'Zwei Sitzungen unter READ COMMITTED. Jede Demo startet frisch. Beachte unveröffentlichte Änderungen und die Besitzer der Sperren.',
      'A ändert, B liest vor dem Commit den alten Wert.',
      'Wer besitzt die Zeile? Unterscheide Lesen, Schreiben und einen geschlossenen Wartekreis.',
    ),
    choices: [answer, b, c],
    trace: simulate(seq),
    lessonAfter: lesson,
  })),
)
