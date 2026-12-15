import { missions, chapters } from './campaign.js'
import { theme } from './errands.js'

// Short introductions complement the worked examples from the course.
const intro =
  `Eine Abfrage liest Daten, ohne die Tabelle zu verändern. Die Gästeliste enthält zum Beispiel alle Anmeldungen. Du kannst daraus nur die Namen und Räume für einen Termin anzeigen.
Ein Suchmuster beschreibt die Teile eines Texts, die bekannt sind. So findet die Suche auch Namen, bei denen ein Buchstabe unterschiedlich geschrieben wird.
Ein Gast kann mehrere Tickets haben. Eine Liste der verschiedenen Gäste ist deshalb oft kürzer als die Liste der Buchungen.
Eine Ergebnisspalte kann aus mehreren gespeicherten Werten entstehen. So lässt sich etwa ein vollständiger Name anzeigen, obwohl Vorname und Nachname getrennt gespeichert sind.
Beim Alter zählen vollendete Lebensjahre. Die Differenz der Jahreszahlen allein fällt vor dem Geburtstag um eins zu groß aus.
Ein Datum und seine Darstellung sind zwei verschiedene Dinge. Dasselbe Datum kann als Wochentag, Kalenderwoche oder Uhrzeit erscheinen.
Bei jährlichen Ereignissen zählt die Position im Kalender. Für eine Geburtstagsliste darf das Geburtsjahr den Vergleich nicht beeinflussen.
Textfunktionen können Schreibweisen vereinheitlichen oder nur einen Ausschnitt eines Werts zurückgeben. Die gespeicherten Namen bleiben dabei erhalten.
Ein leeres Feld kann bedeuten, dass der Sitzplatz noch nicht feststeht. Der unbekannte Wert NULL unterscheidet sich von der Zahl null.
Ein Flug verbindet zwei Orte. Bei einer Abfrage nach einem Flughafencode entscheidet die Wahl der Spalte, ob die Liste Ankünfte oder Abflüge enthält.
Eine Anzeige wie 09:30 verrät das Datum nicht. Gerade bei Nachtflügen ist das für die Reihenfolge der Flüge wichtig.
Der Bruttopreis setzt sich aus Nettopreis und Steuer zusammen. Ein Steuersatz von 20 bedeutet bei Prozentangaben einen Aufschlag von einem Fünftel.
Eine Tabelle garantiert keine feste Reihenfolge. Eine Rangliste braucht deshalb ein Sortierkriterium und bei Gleichstand oft ein zweites.
Die Anzahl der Buchungen unterscheidet sich von der Zahl der vergebenen Plätze, sobald ein Platz fehlt. Beide Größen lassen sich nebeneinander ermitteln.
Eine Gruppierung fasst gleichartige Zeilen zusammen. Aus einzelnen Verkäufen wird zum Beispiel eine Ergebniszeile je Produkt.
Die Frage „Welche Räume haben mindestens zehn aktive Buchungen?“ enthält zwei Bedingungen. Eine betrifft die einzelne Buchung, die andere die Größe der Gruppe.
Eine Häufigkeit beschreibt, wie oft ein Wert in einer Liste vorkommt. So lassen sich etwa mehrfach verwendete Namen finden.
Bei einem Verkauf steht die Menge häufig auf dem Bon und der Preis beim Artikel. Für den Umsatz müssen beide Angaben zur selben Position gehören.
Drei gleiche Stücke können in einer einzigen Bonzeile stehen. Die Anzahl der Positionen ist also kein verlässliches Maß für die verkaufte Menge.
Das Gewicht pro Flug ergibt sich aus den zugeordneten Koffern. Bei Gepäck ohne Zuordnung fehlt die Information, zu welchem Flug es gehört.
Eine Verknüpfung setzt Zeilen zweier Tabellen miteinander in Beziehung. Hat ein Bereich drei Personen, entstehen für diesen Bereich drei passende Paare.
Der Weg vom Kunden zum Artikel führt über Beleg und Position. Jede Verbindung erklärt einen eigenen Teil des Einkaufs.
Für eine vollständige Übersicht sollen auch Bereiche ohne Personal erscheinen. Entscheidend ist, welche Tabelle die vollständige Liste liefert.
Eine Kundenliste bleibt nur vollständig, wenn auch spätere Verknüpfungen Kunden ohne Belege durchlassen.
Ein fehlender Treffer kann selbst das gesuchte Ergebnis sein. So erhält man etwa eine Liste der Kunden, die noch nie bestellt haben.
Personen und ihre Führungskräfte stehen häufig in derselben Tabelle. Zwei Namen für die Tabelle machen deutlich, wer in welcher Rolle auftritt.
Zwei Flüge ergeben erst dann einen Anschluss, wenn neben dem Flughafen auch das Zeitfenster passt. Ein reiner Vergleich der Flughafencodes reicht dafür nicht.
Eine Bedingung kann bestimmen, welche Koffer zu einem Flug passen, oder welche Zeilen am Ende sichtbar bleiben. Bei fehlenden Koffern macht das einen Unterschied.
Ein Bereich ohne Mitarbeitende soll den Wert 0 erhalten. Die leere Partnerseite einer äußeren Verknüpfung darf dafür nicht als Person zählen.
Ein angezeigter Ersatzwert kann eine Auswertung verständlicher machen. Ob fehlende Angaben wirklich null bedeuten, hängt von der Frage ab.
Umsatz entsteht auf der Ebene einzelner Bonpositionen. Erst danach ergibt das Zusammenfassen einen Betrag pro Rechnung.
Zum Lesen eines JOINs hilft eine Skizze. Jede Linie zwischen zwei passenden Schlüsseln steht für eine mögliche Ergebniszeile.
Eine Abfrage kann selbst einen einzelnen Wert liefern. Dieser Wert lässt sich neben jeder Zeile anzeigen, etwa das höchste Gehalt des Teams.
Eine Vergleichsmenge enthält mehrere mögliche Grenzwerte. ANY verlangt mindestens einen passenden Vergleich, ALL verlangt alle.
Ein Vergleich mit dem Durchschnitt der eigenen Abteilung braucht für jede Person die richtige Vergleichsgruppe.
Bei einem Gleichstand kann es mehrere erste Plätze geben. Der größte Wert allein verrät noch nicht, zu welchen Zeilen er gehört.
Mengenoperationen kombinieren die Ergebnisse zweier Abfragen. Dabei entscheidet die Position der Spalten darüber, welche Werte zusammengehören.
Eine Differenz ist gerichtet. Gäste, die nur am ersten Abend kommen, sind eine andere Gruppe als Gäste, die nur am zweiten kommen.
Zwei voneinander unabhängige Kennzahlen können in derselben Ergebniszeile erscheinen. Die Einzelzeilen beider Gruppen müssen dafür nicht miteinander kombiniert werden.
Eine Abfrage nach fehlenden Zuordnungen soll auch dann funktionieren, wenn einzelne Fremdschlüssel unbekannt sind.
Für die Frage, ob es einen Treffer gibt, reicht ein einziges passendes Beispiel. Weitere Treffer sollen die äußere Zeile nicht vervielfachen.
Die größte Rechnungssumme und die größte Einzelposition können zu verschiedenen Rechnungen gehören. Die Suche hat daher zwei Stufen.
Der früheste Flug zu einem bestimmten Ziel kann später starten als der erste Flug des ganzen Tages. Der Vergleich braucht dieselbe Auswahl wie die Ergebnisliste.
Eine Tabellendefinition beschreibt, welche Eigenschaften ein Datensatz besitzt und welche Werte dafür zulässig sind.
Ein Schlüssel identifiziert eine Zeile eindeutig. Andere Regeln sichern beispielsweise ab, dass ein Eintrittscode immer vorhanden ist.
Eine Sitznummer kann in jeder Reihe erneut vorkommen. Erst Reihe und Nummer zusammen bezeichnen einen bestimmten Sitz.
Eine Löschregel bestimmt, was mit abhängigen Zeilen passiert, wenn der zugehörige Hauptdatensatz verschwindet.
Beim Entfernen einer Tabelle verschwinden auch ihre Daten. Vorher ist wichtig, welche anderen Tabellen noch auf sie verweisen.
Eine Prüfbedingung beschränkt mögliche Werte. Ob eine Angabe ganz fehlen darf, ist eine zusätzliche Entscheidung.
Ein Fremdschlüssel beschreibt eine Beziehung zwischen Datensätzen. Der Spaltenname allein stellt diese Beziehung noch nicht sicher.
Titel Nummer eins gibt es auf vielen CDs. Die Titelnummer hat nur zusammen mit der jeweiligen CD eine eindeutige Bedeutung.
Eine Bonposition gehört zu einem Bon und verweist zugleich auf ein Produkt. Beide Beziehungen können unterschiedlich auf Löschungen reagieren.
Eine neue Zeile ordnet jedem angegebenen Feld einen Wert zu. Eine ausdrückliche Spaltenliste dokumentiert diese Zuordnung.
Ein Datum in einem Eingabeformular ist zunächst Text. Eine passende Formatmaske macht die Bedeutung von Tag, Monat und Uhrzeit eindeutig.
Mit einer einzigen Oracle-Anweisung lassen sich mehrere Zielzeilen anlegen. Die Anzahl der Quellzeilen bestimmt, wie oft die Einfügeklauseln ausgeführt werden.
Wenn eine Rechnung auf einen Kunden verweist, muss dessen Nummer bei einer sofortigen Prüfung bereits existieren.
Eine Änderung kann einen Wert aus einer zweiten Abfrage übernehmen. Dabei sind die Quelle des neuen Werts und die betroffenen Zeilen getrennt zu betrachten.
Beim Löschen entscheidet der Filter über alle betroffenen Zeilen. Eine vorherige Leseabfrage macht die Auswahl sichtbar.
Eine frühere Rechnung kann auch nach dem Löschen des Kunden bestehen bleiben. Dazu muss die Verknüpfung gelöst werden können.
Eine Abfrage kann die Daten für neue Zeilen liefern. Beim Kopieren eines Flugs ändern sich etwa Kennung und Uhrzeit, während das Ziel gleich bleibt.
Eine kleine Datenbank entsteht in zwei Schritten. Zuerst werden die Strukturen angelegt, dann lassen sich passende Daten einfügen.
Eine Mengenänderung auf einem Bon betrifft genau eine Position. Derselbe Artikel kann auf vielen anderen Bons stehen.
Eine Sicht gibt einer gespeicherten Abfrage einen Namen. Dadurch lässt sich ein wiederkehrender Ausschnitt wie eine Tabelle abfragen.
Eine Sicht kann auf einer anderen Sicht aufbauen. Eine Änderung der unteren Definition kann damit mehrere Auswertungen betreffen.
Eine gewöhnliche Sicht liest die Daten beim Abruf. Sobald eine Buchung die Filterbedingung nicht mehr erfüllt, verschwindet sie aus der Anzeige.
Ein Gesamtbetrag kann aus vielen Einzelzeilen stammen. Bei einer direkten Änderung wäre unklar, welche dieser Zeilen angepasst werden soll.
Eine Sicht kann Pflichtfelder verbergen. Für eine neue Zeile braucht die Basistabelle trotzdem gültige Werte für diese Felder.
Die Änderung eines sichtbaren Preises muss sich eindeutig auf eine Zeile der Produkttabelle zurückführen lassen.
Ein Personalverzeichnis kann Namen und Abteilungen enthalten, während Gehälter ausgeblendet bleiben. Für den Schutz der Daten sind auch die Zugriffsrechte entscheidend.
Ein Index funktioniert ähnlich wie das Register eines Buchs. Er kann die Suche verkürzen, benötigt aber zusätzlichen Speicher.
Für eindeutige Schlüssel kann bereits eine geeignete Suchstruktur existieren. Ein zweiter identischer Index würde zusätzlichen Aufwand verursachen.
Bei einem kombinierten Index ist die Reihenfolge wichtig. Ein nach Ort und dann nach Name geordnetes Verzeichnis hilft besonders bei der Suche innerhalb eines Ortes.
Ein Index beschleunigt manche Lesezugriffe, verursacht aber Arbeit beim Schreiben. Sein Nutzen hängt von den tatsächlichen Abfragen ab.
Eine Suche nach vereinheitlichten Namen vergleicht berechnete Werte. Ein funktionsbasierter Index kann genau diese Werte enthalten.
Ob ein Index hilft, lässt sich an realistischen Daten und einem Ausführungsplan beurteilen. Die bloße Existenz eines Index garantiert seine Verwendung nicht.
Eine Überweisung besteht aus Abbuchung und Gutschrift. Zusammen bilden sie eine fachliche Einheit, die vollständig gelingen oder vollständig scheitern soll.
Eine Zwischenmarke erlaubt, den letzten Teil einer Änderung rückgängig zu machen und frühere Schritte zu behalten.
Beim gleichzeitigen Arbeiten können zwei Lesevorgänge unterschiedliche Ergebnisse liefern. Dabei ist wichtig, welche Änderungen schon bestätigt wurden.
Das Isolationsniveau bestimmt, welche Änderungen anderer Sitzungen sichtbar werden. Ein konsistentes Ergebnis kann für eine einzelne Abfrage oder für eine ganze Transaktion gelten.
Warten zwei Sitzungen gegenseitig aufeinander, kann keine von beiden fortfahren. Dieses zyklische Warten heißt Deadlock.
Eine Reservierung kann eine Zeile vor konkurrierenden Änderungen schützen, während die Anwendung die Buchung vorbereitet.
Nach mehreren Änderungen hängt der verbleibende Kontostand davon ab, zu welcher Zwischenmarke die Sitzung zurückkehrt.
Eine Sitzung sieht ihre eigenen noch offenen Änderungen. Eine zweite Sitzung erhält beim normalen Lesen die für sie gültige bestätigte Version.
Eine SQL-Abfrage lässt sich aus ihrer Frage rekonstruieren. Welche Zeilen zählen, was gehört zusammen und welche Werte sollen sichtbar sein?
In der Generalprobe kommen mehrere Techniken zusammen. Eine gute Kontrolle beginnt bei der erwarteten Anzahl der Zeilen und den geforderten Spalten.
Für die endgültige Gästeliste müssen aktive Buchungen, fehlende Plätze und die gewünschte Reihenfolge zusammenpassen.
Steht dieselbe Angabe in vielen Zeilen, kann sich eine Tabelle selbst widersprechen. Solche Fehler beim Ändern, Löschen und Einfügen heißen Anomalien.
Eine Datenbank kann viele Fehler von selbst verhindern. Dafür sorgen vier Arten von Integrität: eindeutige Schlüssel, gültige Verweise, sinnvolle Werte und ein geordneter Mehrbenutzerbetrieb.
Eine funktionale Abhängigkeit sagt, welche Angabe eine andere festlegt. Der Saal bestimmt zum Beispiel die Zahl der Plätze, egal wer bucht.
Ein Schlüssel macht jede Zeile eindeutig. Mit der Hülle einer Attributmenge findest du heraus, ob sie alle anderen Attribute bestimmt.
Normalformen sind Stufen einer sauberen Tabelle. Jede Stufe entfernt eine Art von Wiederholung, bis jede Tatsache nur einmal gespeichert ist.
Eine gute Zerlegung verliert keine Zeilen und erfindet keine neuen. Außerdem soll jede Regel in einer einzelnen Tabelle prüfbar bleiben.
Die Relationenalgebra beschreibt Abfragen mit Symbolen. Jedes Symbol entspricht einem Teil einer SQL-Abfrage, etwa einer Bedingung oder einer Spaltenauswahl.
Eine vollständige Normalisierungsaufgabe folgt immer demselben Weg: Abhängigkeiten, Schlüssel, Normalform, Zerlegung. Jeder Schritt braucht eine kurze Begründung.
Ein durchgerechnetes Beispiel zeigt jeden Schritt einzeln. So wird sichtbar, warum aus einer langen Liste am Ende mehrere kleine Tabellen werden.
Ein ERM zeigt, welche Dinge ein System speichert und wie sie zusammenhängen. Aus Nomen mit eigenen Angaben werden Entitätsmengen, aus verbindenden Verben Beziehungsmengen, aus Eigenschaften Attribute.
Die Kursnotation nach Chen kennt drei Formen: Rechteck für Entitätsmengen, Raute für Beziehungsmengen und Oval für Attribute. Schlüsselattribute werden unterstrichen.
Kardinalitäten sagen, wie viele Elemente auf jeder Seite einer Beziehung vorkommen. Im Kurs stehen dafür 1, c, m und cm. Der Buchstabe neben einer Entitätsmenge zählt ihre Elemente pro Element der anderen Seite.
Ein ERM bleibt lesbar, wenn drei Regeln gelten: keine Linie zwischen zwei Rechtecken, keine zwischen zwei Rauten, und Attribute hängen nur an Entitäts- oder Beziehungsmengen.
Manche Angaben entstehen erst durch eine Beziehung und hängen an der Raute. Eine Beziehung kann dieselbe Entitätsmenge zweimal verbinden oder drei Entitätsmengen auf einmal.
Eine Generalisierung fasst Gruppen mit gemeinsamen Attributen unter einer Obermenge zusammen. Sie kann disjunkt oder überlappend und vollständig oder unvollständig sein.
Ein Preis kann sich ändern, eine alte Rechnung nicht. Werte, die zum Zeitpunkt eines Ereignisses gelten, werden deshalb beim Ereignis gespeichert.
Eine ERM-Angabe wird Satz für Satz zum Diagramm: erst die Kästen, dann die Rauten, dann die Buchstaben an jeder Linie, zuletzt die Attribute.
Unter Zeitdruck hilft eine feste Reihenfolge. Zahlwörter wie genau, mindestens oder manche zeigen dir die Buchstaben an den Linien.
Bei einer Generalisierung hängt jede Beziehung an der Gruppe, für die sie gilt. So kann im Modell niemand etwas tun, was ihm nicht zusteht.
Aus einem ERM wird eine Datenbank, indem jeder Kasten eine Tabelle bekommt. Jede Tabelle braucht einen Primärschlüssel. Fehlt ein eindeutiges Attribut, hilft eine neue ID.
Eine Beziehung mit vielen Elementen auf beiden Seiten lässt sich in keiner der beiden Tabellen speichern. Sie bekommt eine eigene Tabelle, deren Schlüssel aus beiden Verweisen besteht.
Gehört jedes Element einer Seite zu genau einem Element der anderen, reicht ein Verweis in seiner Zeile. So kommt der Saal in die Tabelle der Filme und nicht umgekehrt.
Bei einer Beziehung mit höchstens einem Partner auf beiden Seiten entscheidet das c. Der Verweis kommt dorthin, wo jede Zeile sicher einen Partner hat.
Eine Generalisierung wird zu einer Obertabelle und je einer Tabelle pro Gruppe. Alle teilen sich denselben Schlüssel, die gemeinsamen Angaben stehen nur oben.
Auf dem Prüfungsblatt steht ein Schema in einer Zeile pro Tabelle. Unterstrichene Attribute sind Schlüssel, ein # markiert einen Verweis auf eine andere Tabelle.
Eine Prüfungsangabe zum Relationenmodell wird Regel für Regel abgearbeitet: Kästen, komplexe Rauten, Verweise und zuletzt die Attribute der Rauten.
In XML kannst du zusammengehörige Tabellenzeilen ineinander schachteln. Aus einer Abteilung mit zwei Personen wird ein Element mit zwei Personeneinträgen.
Ein XML-Leser muss eindeutig erkennen, wo jedes Element beginnt und endet. Schon ein einziges ungeschütztes & kann ihn stoppen.
Ein lesbares Dokument kann beim Import scheitern. Die DTD legt fest, welche Elemente das Zielsystem in welcher Reihenfolge annimmt.
Die DTD beschreibt auch die möglichen Karten, die heute noch im Archiv fehlen. Denke an keine, eine und mehrere Wiederholungen.
Eine Wertliste schränkt die erlaubten Werte ein. Erst die Pflicht zur Angabe verhindert, dass die Druckstufe ganz fehlt.
Attribute kennzeichnen ein Element. Für wiederholte oder strukturierte Inhalte eignen sich Kinder. XSD prüft zusätzlich Datentypen.
Bei beschädigten Dateien hilft ein fester Ablauf. Prüfe Wurzel, Verschachtelung, Schreibweise, Anführungszeichen und Sonderzeichen.
Teste eine DTD mit Gegenbeispielen. Darf die Reihenfolge wechseln, ein Beitrag fehlen oder derselbe Typ zweimal auftreten?
Ein Beleg bleibt nur nachvollziehbar, wenn jede Position zur richtigen Rechnung gehört und ihren damaligen Preis behält.
JSON schreibt Daten als Text, den fast jede Programmiersprache lesen kann. Ein Objekt in geschweiften Klammern sammelt Paare aus Schlüssel und Wert, eine Liste in eckigen Klammern reiht Werte auf. Aus einer Tabellenzeile wird ein Objekt, aus der ganzen Tabelle eine Liste von Objekten.
JSON kennt sechs Typen: Text, Zahl, Wahrheitswert, null, Objekt und Array. Fehlt ein Wert, steht null, klein und ohne Anführungszeichen. Ein Datum gibt es nicht als eigenen Typ, es wird als Text im ISO-Format geschrieben.
Zusammengehörige Daten können ineinander stecken oder aufeinander verweisen. Verschachtelt liest eine App alles mit einem Zugriff. Mit Verweisen steht jede Angabe nur einmal in der Datei, wie bei einem Fremdschlüssel.
Die meisten JSON-Fehler sind klein: einfache statt doppelte Anführungszeichen, ein Schlüssel ohne Anführungszeichen, ein Komma nach dem letzten Eintrag oder True statt true. Ein Prüfprogramm meldet die erste Stelle, an der es nicht weiterkommt.
Eine JSON-Übung beginnt mit der äußeren Struktur. Erst steht das Gerüst aus Klammern, dann kommen die Einträge hinein. Leere Listen und null sagen Verschiedenes: Das eine ist bekannt leer, das andere unbekannt.
XPath beschreibt Wege durch XML. Ein Element bringt seine Tags mit. Ein Textknoten enthält den lesbaren Inhalt.
Prädikate in eckigen Klammern filtern einen Pfad. Ein Attribut steht am Element und wird mit @ angesprochen. Positionen beginnen bei eins.
Mit zwei Punkten erreichst du das Elternelement. count zählt Treffer, sum addiert ihre Zahlenwerte.
FLWOR steht für for, let, where, order by und return. XQuery bindet damit Knoten, berechnet Zwischenwerte, filtert, sortiert und liefert eine Folge.
Oracle speichert XML in XMLTYPE. XMLELEMENT erzeugt einen benannten Knoten. XMLAGG sammelt Knoten mehrerer Zeilen.
In company.xml gibt es Namen auf zwei Ebenen. Der Schritt vor name entscheidet, ob du Teams oder einzelne Menschen auswählst.
Die Toprast-Datei gruppiert Belege nach Filiale. Vom Bon kannst du zur Filiale zurückgehen und dort die anderen Belege finden.
Beim Department Headcount zählt jede Abteilung als Gruppe. Auch eine Gruppe ohne Beschäftigte soll im Ergebnis stehen.
Der Filialenumsatz entsteht aus den Belegen genau einer Filiale. Der berechnete Betrag bestimmt, ob und an welcher Stelle sie in der Liste steht.
Ein Server kann auf zwei Arten wachsen. Vertikal wird der eine Rechner stärker, horizontal kommen weitere Rechner dazu. Relationale Datenbanken wachsen meist vertikal, viele NoSQL-Systeme sind für das Verteilen gebaut.
ACID heißt: Eine Transaktion gilt ganz oder gar nicht, und danach sehen alle denselben Stand. BASE heißt: Das System bleibt erreichbar, und die Kopien gleichen sich mit der Zeit an.
Reißt in einem verteilten System die Leitung, muss es wählen: Entweder alle sehen denselben Stand und manche Anfragen warten (CP), oder alle bekommen eine Antwort, die veraltet sein kann (AP). Das ist das CAP-Theorem.
Replikation legt dieselben Daten auf mehrere Rechner, Sharding teilt sie auf. Bei Master-Slave schreibt nur einer, bei Master-Master alle.
NoSQL ist ein Sammelbegriff. Key-Value merkt sich zu jedem Schlüssel einen Wert, eine Dokumentdatenbank ganze Dokumente, Wide Column sehr breite Zeilen und eine Graphdatenbank Knoten mit Beziehungen.
MapReduce zählt in drei Schritten: Map zerlegt jede Eingabe in Paare, das System gruppiert die Paare nach Schlüssel, und Reduce fasst jede Gruppe zusammen. In SQL erledigt GROUP BY die letzten beiden Schritte.
Eine Vergleichstabelle zeigt Tendenzen. Relationale Datenbanken stehen für festes Schema, ACID und SQL, NoSQL-Systeme für freie Struktur, BASE und horizontale Skalierung.
MongoDB speichert Dokumente statt Zeilen. Ein Dokument sieht aus wie ein JSON-Objekt, und zwei Dokumente in derselben Sammlung dürfen verschiedene Felder haben. Lesen, Anlegen, Ändern und Löschen heißen find, insert, update und delete.
Ein Filter in MongoDB ist selbst ein Dokument. Vergleiche schreibst du als Operator mit Dollarzeichen, etwa $gt für größer als. Sortieren und Begrenzen hängst du als eigene Schritte an find an.
Eine Tabelle mit Fremdschlüssel kann in MongoDB zu einer Liste im Dokument werden. Das lohnt sich, wenn die Teile nur zu diesem Dokument gehören. Gemeinsam genutzte Daten bekommen eine eigene Sammlung und einen Verweis.
InfluxDB ist für Messwerte mit Zeitstempel gebaut. Eine Datenbank enthält Measurements, ähnlich wie Tabellen. Neue Werte schreibst du im Line Protocol, einer Zeile pro Punkt.
Ein Punkt in InfluxDB hat ein Measurement, Tags, Fields und einen Zeitstempel. Tags beschreiben, woher ein Wert kommt, und sind indiziert. Fields sind die Messwerte. InfluxQL fragt sie fast wie SQL ab.
Im TIG-Stack hat jedes Werkzeug eine Aufgabe: Telegraf sammelt Messwerte, InfluxDB speichert sie, Grafana zeigt sie als Kurven und schlägt Alarm. Fehlt eine Anzeige, verfolgst du den Weg der Werte Schritt für Schritt zurück.
Ein Spickzettel zeigt Befehle mit Platzhaltern wie sammlung und feld. Beim Nachbauen setzt du echte Namen ein und prüfst nach jedem Schritt, was sich in der Sammlung geändert hat.
Eine Übung mit InfluxDB folgt einer festen Reihenfolge: Datenbank anlegen, auswählen, Punkte schreiben, abfragen. Wer die Befehle selbst tippt, merkt sich Kommas, Leerzeichen und Anführungszeichen besser.
Ein Merkzettel aus dem Kopf zeigt, was sitzt. Schreibe zu jedem Thema seit der Premiere die Begriffe und einen Satz Erklärung. Danach vergleichst du mit der Lernübersicht und ergänzt die Lücken in einer anderen Farbe.
In der Prüfung zeichnest du ein ERM auf Papier und fotografierst es. Plane dreißig Minuten: Kästen, Rauten, Buchstaben, Attribute. Fotografiere groß, gerade und kontrastreich.
Die Generalprobe mischt die Themen wie die Prüfung. Es gibt keine Erklärung und keine Hinweise. Nach der Abgabe siehst du die Lösung und weißt, was du vor der Prüfung noch wiederholen solltest.`.split(
    '\n',
  )
export const descriptions =
  `Oracle SQL direkt im Browser ausprobieren. Lege für eigene Beispiele zuerst kleine Testtabellen an.
Ein Online-Editor für Oracle. Führe kurze Skripte aus und vergleiche die Ausgabe mit deiner Erwartung.
Vergleiche SQL-Beispiele in unterschiedlichen Datenbanksystemen. Achte auf die gewählte Version.
Kurze Lektionen mit Übungen direkt unter der Erklärung, vom ersten Filter bis zu Verknüpfungen.
Interaktive Aufgaben mit Beispieldaten, etwa Länderlisten, Gruppierungen und mehreren Tabellen.
Übe mit einer Patientendatenbank. Das Schema zeigt, welche Spalten und Schlüssel zusammengehören.
Einzelne Programmieraufgaben mit automatischer Bewertung. Prüfe vor dem Start den SQL-Dialekt.
Eine Sammlung von 50 SQL-Aufgaben. Geeignet, um bekannte Muster an neuen Daten zu erkennen.
Ein interaktiver Kurs, der Abfragen aus konkreten Fragen an einen Datensatz entwickelt.
Ein Kriminalfall mit einer durchsuchbaren Datenbank. Verfolge Hinweise durch mehrere Tabellen.
Vergleiche zwei Tabellen und beobachte, welche Zeilen die verschiedenen JOIN-Arten behalten.
Schrittweise Aufgaben zu einer Vereinsdatenbank. Die Beispiele verwenden PostgreSQL.
Beispiele und Erklärungen speziell zu Oracle, darunter Datumsfunktionen und Tabellenregeln.
Die offizielle Oracle-Referenz für Syntax, zulässige Klauseln und Besonderheiten einzelner Befehle.
Kurze Syntaxbeispiele zum Nachschlagen. Funktionsnamen können von Oracle abweichen.
Erklärt den Aufbau von Indizes und weshalb die Reihenfolge der Suchspalten wichtig ist.
Oracle erklärt konsistente Lesezugriffe, Sperren und das Zusammenspiel paralleler Sitzungen.
Beispiel einer Überweisung mit COMMIT, ROLLBACK und Zwischenmarken in PostgreSQL.
Grundregeln für XML-Syntax, DTD, XSD, XPath und XQuery mit kleinen Beispielen zum Ausprobieren.
Prüft ein XML-Dokument auf Wohlgeformtheit und gegen eine DTD.
Einführung in JSON mit Syntaxregeln, Datentypen und Beispielen aus JavaScript.
Prüft JSON im Browser und zeigt die Zeile mit dem ersten Fehler.
Testet XPath-Ausdrücke direkt an einem eigenen XML-Dokument.
Ein weiterer XPath-Tester mit Vorschau der gefundenen Knoten.
Führt XQuery-Abfragen im Browser aus, auch mit FLWOR.
Eine XML-Datenbank für XQuery am eigenen Rechner, falls die Online-Tester ausfallen.
Der Wikipedia-Artikel zum CAP-Theorem: Konsistenz, Verfügbarkeit und Partitionstoleranz.
Kostenlose Kurse von MongoDB zu Dokumenten, Abfragen und Datenmodellierung.
Die offizielle Beschreibung von insertOne, find, updateOne und deleteOne.
Probiere MongoDB-Abfragen an eigenen Beispieldokumenten im Browser aus.
Ein kompaktes Tutorial zu find, update und den Vergleichsoperatoren.
Die offizielle Erklärung von Map-Reduce in MongoDB, mit Hinweis auf die Aggregation.
Die Abfragesprache von InfluxDB 1 mit SELECT, WHERE, GROUP BY time und Tags.
Deutsche Erklärungen zu Datenbankgrundlagen, Schlüsseln und Beziehungen.
Das Entity-Relationship-Modell auf Deutsch, mit Kardinalitäten und Beispielen.
Ein freies Zeichenwerkzeug für ERM-Diagramme im Browser.
Normalisierung auf Deutsch, von der ersten bis zur dritten Normalform.
Die Normalformen im Überblick, auch über die 3NF hinaus bis zur BCNF.
Ein Rechner für Relationenalgebra. Schreibe σ, π und ⋈ und sieh das Ergebnis sofort.`.split(
    '\n',
  )
// Apply the external material to this game's examples in the relevant chapter.
const context = [
  [
    4,
    'Filter lassen sich nacheinander prüfen. Blende zunächst alle Zeilen mit den benötigten Spalten ein. Ergänze dann eine Bedingung nach der anderen und beobachte, welche Buchungen wegfallen.',
  ],
  [
    5,
    'Für Gruppenfragen lohnt es sich, die Einheit des Ergebnisses zuerst festzulegen. Soll eine Zeile für einen Raum stehen, gehört der Raum in die Gruppierung. Die Zahl der Buchungen ist dann ein Wert dieser Gruppe.',
  ],
  [
    11,
    'Wenn eine Person zwei passende Rechnungen hat, taucht sie in der Verknüpfung zweimal auf. Ein INNER JOIN lässt Personen ohne Rechnung aus. Ein LEFT JOIN mit den Personen links behält sie und zeigt in den Rechnungsspalten NULL.',
  ],
  [
    5,
    'Eine Unterabfrage lässt sich oft zuerst allein ausführen. Liefert sie einen Wert, eine Liste oder mehrere Spalten? Davon hängt ab, ob außen ein einfacher Vergleich oder beispielsweise IN passt. Eine korrelierte Unterabfrage benötigt zusätzlich Werte der äußeren Zeile.',
  ],
  [
    13,
    'Eine Beziehung hat zwei Seiten. Der Primärschlüssel der Rechnung bezeichnet die Rechnung selbst. Der Fremdschlüssel einer Position ordnet sie dieser Rechnung zu. Ein nicht leerer Verweis auf eine unbekannte Rechnung verletzt die Fremdschlüsselregel.',
  ],
  [
    4,
    'Bei Änderungen hilft eine Leseprobe. Mit derselben WHERE-Bedingung kannst du vorab die Zeilen auswählen, die später geändert oder gelöscht würden. Prüfe dabei auch die Schlüssel, wenn Namen mehrfach vorkommen.',
  ],
  [
    13,
    'Eine Sicht kann den Zugriff auf ausgewählte Spalten vereinfachen. Ändert sich ein Name in der Basistabelle, erscheint der aktuelle Name beim nächsten Lesen der gewöhnlichen Sicht, sobald die Änderung für diese Sitzung sichtbar ist.',
  ],
  [
    16,
    'Ein Register nach Nachname und Vorname ist für die Suche nach einem Nachnamen geeignet. Suchst du nur einen Vornamen, können die Treffer über das ganze Register verteilt sein. Deshalb zählt bei kombinierten Indizes auch die Reihenfolge.',
  ],
  [
    17,
    'Unter READ COMMITTED sieht eine gewöhnliche SELECT-Abfrage in Oracle einen konsistenten Stand zum Beginn dieser Abfrage. Bestätigt eine zweite Sitzung später eine Änderung, kann die nächste Abfrage bereits andere Werte liefern.',
  ],
  [
    18,
    'Eine Überweisung verbindet zwei Änderungen. Die Abbuchung und die Gutschrift sollen gemeinsam wirksam werden. Das verlinkte Beispiel zeigt diesen Ablauf in PostgreSQL. Die Schreibweise zum Starten einer Transaktion unterscheidet sich von Oracle.',
  ],
  [
    37,
    'Prüfe jede vermutete Abhängigkeit an den Daten, bevor du zerlegst: Gruppiere nach der linken Seite und zähle die verschiedenen Werte der rechten. Findest du ein Gegenbeispiel, bereinige zuerst die Daten oder überdenke die Regel. Sonst scheitert später der Primärschlüssel der neuen Tabelle.',
  ],
  [
    35,
    'Externe Seiten zeichnen Kardinalitäten oft als 1:n, als (min, max) oder mit Krähenfüßen. Im Kurs gelten 1, c, m und cm, und der Buchstabe neben einer Entitätsmenge zählt ihre Elemente pro Element der anderen Seite. Übersetze fremde Beispiele deshalb zuerst in diese Schreibweise. Zum Zeichnen eignet sich Papier oder diagrams.net.',
  ],
  [
    34,
    'Externe Seiten sprechen oft von 1:n- und n:m-Beziehungen. Eine n:m-Beziehung ist im Kurs komplex-komplex und wird eine eigene Tabelle (Regel 3). Bei 1:n kommt der Fremdschlüssel auf die n-Seite. Im Kurs ist das die Seite, neben der m oder cm steht (Regel 4). Schreibe Fremdschlüssel im Spiel mit dem Präfix fk_ und in der Textform mit #.',
  ],
  [
    19,
    'Die lokale Kurssimulation prüft XML und DTD getrennt, ohne Oracle. Gib nur die Deklarationen ein. Ü17 bis Ü20 sind eigene Varianten. Vergleiche mit den Unterlagen zu F18.',
  ],
  [
    22,
    'JSONLint prüft nur die Schreibweise. Ob die Werte zur Tabelle passen, siehst du erst im Vergleich. Im Spiel zeigt Ausführen deshalb jeden Wert mit Pfad und Typ, etwa vorstellungen[0].nr als Zahl. Prüfe dort vor allem null, true und false und Zahlen ohne Anführungszeichen.',
  ],
  [
    23,
    'Die Simulation lädt die Datei als Kontext. Du kannst direkt mit / oder // beginnen. Verwende für XQuery eine for-Schleife und für mehrere Rückgabewerte eine Folge in Klammern. Die Oracle-Aufgaben sind Verständnisfragen.',
  ],
  [
    27,
    'Das CAP-Theorem wird oft als „wähle zwei von drei“ erklärt. Genauer: Ohne Störung kann ein System konsistent und verfügbar sein. Erst wenn das Netz reißt, muss es zwischen C und A wählen. Die Fälle im Spiel sind Entscheidungsfragen. Die Kursfolien zu NoSQL lagen nicht vor, die Vergleichstabelle ist eine eigene Übung.',
  ],
  [
    30,
    'Im Kurs baust du die Beispiele des MongoDB-Spickzettels im Mongo Playground nach. Im Spiel übernimmt das eine kleine Konsole, die nur die Befehle des Kurses kennt und sich als Simulation zeigt. Für InfluxDB gilt dasselbe: Die Befehle aus der Befehlsliste tippst du hier selbst, Telegraf und Grafana laufen nicht. Prüfe deine Befehle danach im Playground oder in einer echten InfluxDB.',
  ],
  [
    34,
    'Die zweite Generalprobe übt die Prüfung ohne Unterlagen. Der Toprast-Fall ist eine eigene Übung im Stil von Ü29, weil die Kursdatei fehlte. Nach der Abgabe vergleichst du mit Tareks Lösung und wiederholst gezielt die Themen, bei denen du gezögert hast.',
  ],
]
export function article(n, book, esc) {
  const goal = book.goals[n - 1],
    m = missions[n - 1]
  const [ref, note] = context[m.chapter - 1]
  const refs = new Set(goal.refs.split(' '))
  const extras =
    n <= 12
      ? [4, 5]
      : n <= 20
        ? [4, 6]
        : n <= 32
          ? [11, 12]
          : n <= 43
            ? [5, 9]
            : n <= 69
              ? [13, 1]
              : n <= 75
                ? [16]
                : n <= 83
                  ? [17, 18]
                  : n <= 86
                    ? [7, 8, 10]
                    : n <= 95
                      ? [34, 38, 39]
                      : n <= 105
                        ? [35, 36, 34]
                        : m.chapter === 14
                          ? [19, 20]
                          : m.chapter === 15
                            ? [21, 22]
                            : m.chapter === 16
                              ? [23, 24, 25]
                              : m.chapter === 17
                                ? [27, 32, 34]
                                : m.chapter === 18
                                  ? [28, 29, 30, 31, 32, 33]
                                  : [34, 13, 35]
  const links = [
    ...new Set([
      ...book.links.filter((l) => refs.has(l.key)).map((l) => +l.key.slice(1)),
      ...extras,
      14,
    ]),
  ]
  const samples = m.steps.filter(
    (t, i, all) => all.findIndex((v) => v.lesson === t.lesson) === i,
  )
  return (
    '<article class="wiki"><small>' +
    esc(chapters[m.chapter - 1]) +
    ' · ' +
    (goal.code || 'SQL-' + String(n).padStart(2, '0')) +
    '</small><h1>' +
    esc(theme(n).name) +
    '</h1><p class="lead">' +
    esc(intro[n - 1]) +
    '</p><h3>So funktioniert es</h3>' +
    samples
      .map(
        (t) => '<p>' + esc(t.lesson) + '</p><pre>' + esc(t.example) + '</pre>',
      )
      .join('') +
    '<aside class="guide"><b>Aus der Praxis</b><p>' +
    esc(note) +
    '</p><a target="_blank" rel="noopener" href="' +
    esc(book.links[ref - 1].url) +
    '">' +
    esc(book.links[ref - 1].title) +
    ' ↗</a></aside><h3>Weiterlesen und ausprobieren</h3>' +
    links.map((i) => sourceLink(book.links[i - 1], esc)).join('') +
    '</article>'
  )
}
export function sourceLink(l, esc) {
  return (
    '<a class="source" href="' +
    esc(l.url) +
    '" target="_blank" rel="noopener">' +
    esc(l.title) +
    ' ↗<small>' +
    descriptions[+l.key.slice(1) - 1] +
    '</small></a>'
  )
}
export { intro }
