import { first } from './act-messwerte.js'
// Independent alternatives and realistic mistakes for the grading suite.
const alternatives = {
  1: 'select b.gast,b.termin,b.raum from buchung b where 417=b.nr',
  2: "SELECT nr,gast FROM buchung WHERE gast LIKE '% Ma_er' AND gast IS NOT NULL",
  3: 'SELECT b.termin event,b.raum ziel FROM buchung b WHERE b.termin=11 OR b.termin=12 GROUP BY b.termin,b.raum',
  4: "SELECT CONCAT(vorname || ' ',nachname) name,14*gehalt jahresgehalt FROM team",
  5: 'SELECT vorname,TRUNC(MONTHS_BETWEEN(SYSDATE,gebdat)/12.0) FROM team',
  6: "SELECT raum,TO_CHAR(beginn,'DD.MM.YYYY HH24:MI') FROM buchung WHERE TO_CHAR(beginn,'YYYYMMDD')='20260306' GROUP BY raum,beginn",
  7: "SELECT vorname FROM team WHERE TO_CHAR(gebdat,'MMDD')>='0228' AND TO_CHAR(gebdat,'MMDD')<='0306'",
  8: "select substr(upper(nachname),1,3),length(nachname),lower(vorname)||'!' from team",
  9: "SELECT gast \"Offener Gast\",TO_CHAR(beginn,'YYYY') FROM buchung WHERE platz IS NULL AND SUBSTR(gast,1,1)='A'",
  10: "SELECT id,start,ziel FROM flug WHERE ziel IN ('VIE')",
  11: "SELECT id,TO_CHAR(ankunft,'HH24:MI') FROM flug WHERE ziel='VIE' AND start='AMS' AND ankunft<DATE '2026-03-06'+13/24",
  12: 'SELECT name,ROUND(preis+preis*mwst/100,2) FROM produkt WHERE NOT preis<4',
  13: 'SELECT vorname,nachname,gehalt FROM team ORDER BY 3 DESC,2,1',
  14: 'SELECT COUNT(nr),COUNT(platz),COUNT(DISTINCT gast) FROM buchung',
  15: 'SELECT termin, COUNT(nr) FROM buchung GROUP BY termin',
  16: 'SELECT termin,COUNT(nr) FROM buchung WHERE storno IS NULL GROUP BY termin HAVING COUNT(nr)>=3',
  17: 'SELECT nachname,COUNT(id) FROM team GROUP BY nachname HAVING COUNT(id)>=2 ORDER BY 2 DESC,1',
  18: 'SELECT fk_rechnung,SUM(preis*menge) FROM posten,produkt WHERE fk_produkt=id GROUP BY fk_rechnung',
  19: 'SELECT fk_produkt,SUM(menge) FROM posten GROUP BY fk_produkt ORDER BY 1',
  20: 'SELECT fk_flug,SUM(kg) FROM koffer GROUP BY fk_flug HAVING fk_flug IS NOT NULL AND SUM(kg)>25',
  21: 'SELECT vorname,titel FROM bereich b, team t WHERE b.abt=t.abt',
  22: 'SELECT k.name,r.nr,a.name,a.preis*p.menge FROM produkt a,posten p,rechnung r,kunde k WHERE a.id=p.fk_produkt AND p.fk_rechnung=r.nr AND k.id=r.fk_kunde',
  23: 'SELECT titel,vorname FROM bereich LEFT OUTER JOIN team USING(abt)',
  24: 'SELECT k.name,r.nr,p.menge FROM posten p RIGHT JOIN rechnung r ON p.fk_rechnung=r.nr RIGHT JOIN kunde k ON r.fk_kunde=k.id',
  25: 'SELECT titel FROM team t RIGHT JOIN bereich b ON t.abt=b.abt WHERE t.id IS NULL',
  26: 'SELECT a.vorname,b.vorname FROM team b,team a WHERE b.id=a.fk_chef',
  27: 'SELECT a.id,b.id FROM flug a,flug b WHERE a.ziel=b.start AND b.abflug>=a.ankunft+1/24 AND b.abflug<=a.ankunft+0.5',
  28: 'SELECT f.id,k.nr FROM flug f LEFT JOIN (SELECT * FROM koffer WHERE kg>15) k ON f.id=k.fk_flug',
  29: 'SELECT b.titel,(SELECT COUNT(*) FROM team t WHERE t.abt=b.abt) FROM bereich b ORDER BY 1',
  30: 'SELECT f.id,COALESCE((SELECT SUM(kg) FROM koffer WHERE fk_flug=f.id),0) FROM flug f',
  31: 'SELECT r.nr,SUM(preis*menge) FROM rechnung r, posten p, produkt a WHERE r.nr=p.fk_rechnung AND p.fk_produkt=a.id GROUP BY r.nr ORDER BY 1',
  33: 'SELECT b.nr,(SELECT COUNT(nr) FROM buchung) FROM buchung b',
  34: 'SELECT vorname FROM team WHERE gehalt > (SELECT MIN(gehalt) FROM team WHERE abt IN (2))',
  35: 'SELECT t.vorname FROM team t JOIN (SELECT abt,AVG(gehalt) avgpay FROM team GROUP BY abt) a ON a.abt=t.abt WHERE t.gehalt>a.avgpay',
  36: 'SELECT t.vorname,t.nachname FROM team t WHERE NOT EXISTS(SELECT 1 FROM team b WHERE b.gebdat<t.gebdat)',
  37: 'SELECT gast FROM buchung WHERE termin=12 UNION SELECT gast FROM buchung WHERE termin=11',
  38: 'SELECT gast FROM buchung WHERE termin=11 AND gast NOT IN (SELECT gast FROM buchung WHERE gast IS NOT NULL AND termin=12) GROUP BY gast',
  39: 'SELECT COUNT(CASE WHEN termin=11 THEN 1 END),COUNT(CASE WHEN termin=12 THEN 1 END) FROM buchung',
  40: 'SELECT id FROM flug MINUS SELECT fk_flug FROM koffer',
  41: 'SELECT vorname FROM team WHERE abt IS NULL OR abt NOT IN (SELECT abt FROM bereich)',
  42: 'WITH s AS (SELECT fk_rechnung,SUM(preis*menge) n FROM produkt,posten WHERE id=fk_produkt GROUP BY fk_rechnung) SELECT a.* FROM s a WHERE NOT EXISTS (SELECT 1 FROM s b WHERE b.n>a.n)',
  43: "SELECT a.id,a.ziel FROM flug a WHERE ziel='VIE' AND NOT EXISTS (SELECT 1 FROM flug b WHERE b.ziel='VIE' AND b.ankunft<a.ankunft)",
  45: "CREATE TABLE band(id NUMBER,code VARCHAR2(12) NOT NULL,fk_nr NUMBER NOT NULL,farbe CHAR(1) NOT NULL,PRIMARY KEY(id),UNIQUE(code),FOREIGN KEY(fk_nr) REFERENCES buchung(nr),CHECK(farbe='B' OR farbe='R'))",
  47: 'CREATE TABLE bon(nr NUMBER,fk_id NUMBER,PRIMARY KEY(nr),FOREIGN KEY(fk_id) REFERENCES kunde(id) ON DELETE SET NULL)',
  49: "CREATE TABLE zugang(art CHAR(1) NOT NULL, CHECK(art IN ('G','B','R')))",
  53: "INSERT INTO kunde VALUES (4,'Foyer');INSERT INTO kunde(name,id) VALUES ('Bar',5);INSERT INTO kunde SELECT 6,nachname FROM team WHERE 1=id",
  55: "INSERT ALL INTO kunde VALUES (5,'Garderobe') INTO kunde VALUES (4,'Bar') SELECT * FROM dual",
  56: "INSERT INTO kunde(name,id) VALUES ('Abendkasse',4);INSERT INTO rechnung(fk_kunde,nr) VALUES(4,14)",
  57: 'UPDATE produkt SET preis=(SELECT preis FROM produkt WHERE 2=id) WHERE id IN (4)',
  58: 'DELETE FROM posten WHERE EXISTS(SELECT 1 FROM rechnung WHERE nr=fk_rechnung AND fk_kunde=2)',
  59: 'UPDATE rechnung SET fk_kunde=NULL WHERE fk_kunde=1;DELETE FROM kunde WHERE id=1',
  60: 'INSERT INTO flug SELECT 81,start,ziel,abflug+90/1440,ankunft+90/1440,pilot,copilot FROM flug WHERE 33=id',
  65: "UPDATE buchung SET storno='J' WHERE 419=nr",
  68: 'UPDATE karte SET preis=1+preis WHERE 1=id',
  85: 'SELECT nr,gast FROM buchung WHERE storno IS NULL AND termin IN (12) ORDER BY 1 DESC',
  86: 'SELECT nr,gast FROM buchung WHERE storno IS NULL AND NOT platz IS NOT NULL ORDER BY 1 DESC',
}
const errors = {
  43: 'UPDATE reservierung SET fk_flug=32',
  44: 'VARCHAR2(60)',
  45: ' NOT NULL',
  46: 'CONSTRAINT pk_sitz ',
  47: ' ON DELETE SET NULL',
  48: 'DROP TABLE rechnung;',
  49: ",'G'",
  50: ' NOT NULL',
  51: ' ON DELETE CASCADE',
  52: ' CHECK(menge>0)',
  53: 'Foyer',
  54: '19:00',
  55: 'Garderobe',
  56: 'Abendkasse',
  57: 'WHERE id=4',
  58: 'WHERE fk_rechnung IN (SELECT nr FROM rechnung WHERE fk_kunde=2)',
  59: 'WHERE id=1',
  60: '1.5',
  61: 'Leon',
  62: 'menge+1',
  63: 'menge*preis AS netto',
  64: 'WHERE termin=12',
  65: 'WHERE nr=419',
  68: 'WHERE id=1',
  69: 'WHERE id=6',
  70: 'termin,',
  72: 'abt,',
  74: 'UPPER',
  75: ',kg',
  77: 'ROLLBACK TO SAVEPOINT sp1;',
  82: 'ROLLBACK TO test;',
}
// Act III: [equivalent answer, typical mistake] per step. Choice steps use the default.
const act3 = {
  87: [
    [
      'select film, count(distinct preis) from festival group by film having count(distinct preis) >= 2',
      'SELECT film, COUNT(preis) FROM festival GROUP BY film HAVING COUNT(preis) > 1',
    ],
    [
      "UPDATE festival SET preis = 9 WHERE film IN ('Nachtzug');",
      "UPDATE festival SET preis = 9 WHERE gast = 'Sami Kurz' AND film = 'Nachtzug'",
    ],
    [
      "DELETE FROM festival WHERE film = 'Kurzfilmnacht' AND gast = 'Ben Mayer';",
      "DELETE FROM festival WHERE gast = 'Ben Mayer'",
    ],
  ],
  88: [
    [
      'SELECT gast, film, COUNT(*) FROM festival GROUP BY film, gast HAVING COUNT(*) >= 2',
      'SELECT gast, film, COUNT(*) FROM festival GROUP BY gast, film',
    ],
  ],
  89: [
    [
      'SELECT f.saal, COUNT(DISTINCT f.plaetze) FROM festival f GROUP BY f.saal',
      'SELECT saal, COUNT(plaetze) FROM festival GROUP BY saal',
    ],
    [
      'SELECT telefon, COUNT(DISTINCT gast) FROM festival GROUP BY telefon HAVING COUNT(DISTINCT gast) >= 2',
      'SELECT telefon, COUNT(gast) FROM festival GROUP BY telefon HAVING COUNT(gast) > 1',
    ],
  ],
  90: [
    ['film preis saal plaetze', '{film, preis, saal}'],
    ['{film, gast}', '{gast, film, telefon}'],
    ['{beginn, film}\n{beginn, saal}', '{saal, beginn}'],
  ],
  91: [
    undefined,
    undefined,
    [
      'create table saal (name VARCHAR2(20), plaetze NUMBER, CONSTRAINT pk_saal PRIMARY KEY (name)); create table film (titel VARCHAR2(40) PRIMARY KEY, preis NUMBER, fk_saal VARCHAR2(20), CONSTRAINT fk_film_saal FOREIGN KEY (fk_saal) REFERENCES saal(name)); insert into saal (name, plaetze) select distinct saal, plaetze from festival; insert into film (titel, preis, fk_saal) select distinct film, preis, saal from festival;',
      'CREATE TABLE saal (name VARCHAR2(20) PRIMARY KEY, plaetze NUMBER); CREATE TABLE film (titel VARCHAR2(40) PRIMARY KEY, preis NUMBER, fk_saal VARCHAR2(20)); INSERT INTO saal SELECT DISTINCT saal, plaetze FROM festival; INSERT INTO film SELECT DISTINCT film, preis, saal FROM festival',
    ],
    [
      'CREATE TABLE gast (name VARCHAR2(40), telefon VARCHAR2(20), CONSTRAINT pk_gast PRIMARY KEY (name)); CREATE TABLE ticket (fk_gast VARCHAR2(40), fk_film VARCHAR2(40), karten NUMBER, CONSTRAINT pk_ticket PRIMARY KEY (fk_gast, fk_film), CONSTRAINT fk_ticket_gast FOREIGN KEY (fk_gast) REFERENCES gast(name), CONSTRAINT fk_ticket_film FOREIGN KEY (fk_film) REFERENCES film(titel)); INSERT INTO gast SELECT DISTINCT gast, telefon FROM festival; INSERT INTO ticket (fk_gast, fk_film, karten) SELECT DISTINCT gast, film, karten FROM festival;',
      'CREATE TABLE gast (name VARCHAR2(40) PRIMARY KEY, telefon VARCHAR2(20)); CREATE TABLE ticket (fk_gast VARCHAR2(40) REFERENCES gast(name), fk_film VARCHAR2(40) REFERENCES film(titel), karten NUMBER, PRIMARY KEY (fk_gast, fk_film)); INSERT INTO gast SELECT DISTINCT gast, telefon FROM festival; INSERT INTO ticket SELECT gast, film, karten FROM festival',
    ],
  ],
  92: [
    [
      'SELECT x.gast, y.film FROM teil_a x, teil_b y WHERE x.saal = y.saal MINUS SELECT f.gast, f.film FROM festival f',
      'SELECT a.gast, b.film FROM teil_a a JOIN teil_b b ON a.saal = b.saal',
    ],
  ],
  93: [
    [
      'SELECT titel, preis, fk_saal FROM film WHERE NOT preis <= 7',
      'SELECT * FROM film WHERE preis >= 7',
    ],
    ['SELECT fk_saal FROM film GROUP BY fk_saal', 'SELECT fk_saal FROM film'],
    [
      'SELECT DISTINCT titel, plaetze FROM film, saal WHERE fk_saal = name AND plaetze < 100',
      'SELECT DISTINCT f.titel, s.plaetze FROM film f JOIN saal s ON f.fk_saal = s.name',
    ],
  ],
  94: [
    ['{produkt, datum, lieferant}', '{datum, lieferant}'],
    undefined,
    undefined,
    [
      'SELECT DISTINCT l.produkt, l.sorte FROM lieferung l WHERE EXISTS (SELECT 1 FROM lieferung x WHERE x.produkt = l.produkt AND x.sorte <> l.sorte)',
      'SELECT produkt, COUNT(DISTINCT sorte) FROM lieferung GROUP BY produkt HAVING COUNT(DISTINCT sorte) > 1',
    ],
  ],
  95: [
    ['schicht, station, leitung', '{schicht, station}'],
    undefined,
    [
      'create table station as select station, leitung from dienst group by station, leitung;',
      'CREATE TABLE station AS SELECT station, leitung FROM dienst',
    ],
  ],
  102: [
    [
      'SELECT f.gast, f.film, f.preis, m.preis FROM film m JOIN festival f ON m.titel = f.film WHERE m.preis > f.preis',
      'SELECT f.gast, f.film, f.preis, m.preis FROM festival f JOIN film m ON f.film = m.titel WHERE f.preis <= m.preis',
    ],
  ],
  106: [
    undefined,
    [
      'create table saal (name VARCHAR2(20), plaetze NUMBER, CONSTRAINT pk_saal PRIMARY KEY (name)); create table film (titel VARCHAR2(40) NOT NULL PRIMARY KEY, dauer NUMBER);',
      'CREATE TABLE saal (name VARCHAR2(20), plaetze NUMBER); CREATE TABLE film (titel VARCHAR2(40) PRIMARY KEY, dauer NUMBER)',
    ],
    [
      'CREATE TABLE saalwart (id NUMBER, name VARCHAR2(40) NOT NULL, telefon VARCHAR2(20), PRIMARY KEY (id));',
      'CREATE TABLE saalwart (name VARCHAR2(40) PRIMARY KEY, telefon VARCHAR2(20))',
    ],
  ],
  107: [
    undefined,
    [
      'CREATE TABLE ticket (fk_gast NUMBER, fk_vorstellung NUMBER, preis NUMBER, CONSTRAINT pk_ticket PRIMARY KEY (fk_gast, fk_vorstellung), CONSTRAINT fk_ticket_gast FOREIGN KEY (fk_gast) REFERENCES gast(id), CONSTRAINT fk_ticket_vorstellung FOREIGN KEY (fk_vorstellung) REFERENCES vorstellung(nr))',
      'CREATE TABLE ticket (fk_gast NUMBER PRIMARY KEY REFERENCES gast(id), fk_vorstellung NUMBER REFERENCES vorstellung(nr), preis NUMBER)',
    ],
    [
      'SELECT g.name, COUNT(t.fk_vorstellung) FROM ticket t JOIN gast g ON g.id = t.fk_gast GROUP BY g.id, g.name HAVING COUNT(*) >= 2',
      'SELECT g.name, COUNT(*) FROM gast g JOIN ticket t ON t.fk_gast = g.id GROUP BY g.name HAVING COUNT(*) > 1',
    ],
  ],
  108: [
    undefined,
    [
      'CREATE TABLE film (titel VARCHAR2(40), dauer NUMBER, fk_saal VARCHAR2(20) NOT NULL, ab DATE, PRIMARY KEY (titel), FOREIGN KEY (fk_saal) REFERENCES saal(name));',
      'CREATE TABLE film (titel VARCHAR2(40) PRIMARY KEY, dauer NUMBER, fk_saal VARCHAR2(20) REFERENCES saal(name), ab DATE)',
    ],
    [
      'CREATE TABLE helfer (id NUMBER, name VARCHAR2(40), fk_leitung NUMBER, CONSTRAINT pk_helfer PRIMARY KEY (id), CONSTRAINT fk_helfer_leitung FOREIGN KEY (fk_leitung) REFERENCES helfer(id))',
      'CREATE TABLE helfer (id NUMBER PRIMARY KEY, name VARCHAR2(40), fk_leitung NUMBER NOT NULL REFERENCES helfer(id))',
    ],
  ],
  109: [
    undefined,
    [
      'CREATE TABLE saalwart (id NUMBER PRIMARY KEY, name VARCHAR2(40) NOT NULL, fk_saal VARCHAR2(20) NOT NULL REFERENCES saal(name), CONSTRAINT uq_saalwart_saal UNIQUE (fk_saal))',
      'CREATE TABLE saalwart (id NUMBER PRIMARY KEY, name VARCHAR2(40) NOT NULL, fk_saal VARCHAR2(20) NOT NULL REFERENCES saal(name))',
    ],
    [
      'SELECT name FROM saal WHERE name NOT IN (SELECT fk_saal FROM saalwart)',
      'SELECT s.name FROM saal s JOIN saalwart w ON w.fk_saal = s.name WHERE w.id IS NULL',
    ],
  ],
  110: [
    undefined,
    [
      'CREATE TABLE presse (fk_gast NUMBER, ausweis VARCHAR2(20), PRIMARY KEY (fk_gast), FOREIGN KEY (fk_gast) REFERENCES gast(id)); CREATE TABLE crew (fk_gast NUMBER, abteilung VARCHAR2(20), PRIMARY KEY (fk_gast), FOREIGN KEY (fk_gast) REFERENCES gast(id));',
      'CREATE TABLE presse (fk_gast NUMBER REFERENCES gast(id), ausweis VARCHAR2(20)); CREATE TABLE crew (fk_gast NUMBER REFERENCES gast(id), abteilung VARCHAR2(20))',
    ],
    [
      'SELECT g.name, p.ausweis FROM presse p, gast g WHERE g.id = p.fk_gast ORDER BY 1',
      'SELECT g.name, p.ausweis FROM gast g JOIN presse p ON p.fk_gast = g.id ORDER BY p.ausweis',
    ],
  ],
  111: [
    [
      'film (_TITEL_, Dauer, #fk_saal, ab), saal (_name_, plaetze)',
      'Saal (_name_, plaetze, #film)\nFilm (_titel_, dauer, ab)',
    ],
    [
      'Ticket (preis, _#fk_vorstellung_, _#fk_gast_); Vorstellung (_nr_, beginn, #zeigt_film); Gast (_id_, name)',
      'Gast (_id_, name)\nVorstellung (_nr_, beginn, #film)\nTicket (_#gast_, #vorstellung, preis)',
    ],
    [
      'Publikum (_#fk_gast_, ticketnr)\nCrew (_#fk_gast_, abteilung)\nPresse (#_gast_, ausweis)\nGast (_id_, name)',
      'Gast (_id_, name)\nPresse (_id_, name, ausweis)\nCrew (_id_, name, abteilung)\nPublikum (_id_, name, ticketnr)',
    ],
  ],
  112: [
    [
      'Raststätte (_Nr_, Ort)\nPosition (_#rechnung_, _#produkt_, menge, einzelpreis, steuersatz)\nProdukt (_nr_, bezeichnung, preis, steuersatz)\nRechnung (_nr_, datum, #ausgestellt_von_mitarbeiter)\nMitarbeiter (_personalnr_, name, austritt, #arbeitet_in_raststaette)',
      'Raststaette (_nr_, ort)\nMitarbeiter (_personalnr_, name, austritt, #raststaette)\nRechnung (_nr_, datum, #mitarbeiter, #produkt, menge)\nProdukt (_nr_, bezeichnung, preis, steuersatz)',
    ],
  ],
}
// Chapter 18 (MongoDB, InfluxDB): an equivalent command and a plausible
// mistake per console step. Ids follow the chapter's first case.
const messwerte = {
  [first]: [
    [
      `db.feedback.find({}, {_id: 0, "sterne": 1, 'gast': 1})`,
      'db.feedback.find({}, {gast: 1, sterne: 1})',
    ],
    [
      `db.feedback.insertMany([{kanal: "Karte", sterne: 4, film: "Nachtzug", gast: "Hanne Vogt"}])`,
      "db.feedback.insertOne({gast: 'Hanne Vogt', film: 'Nachtzug', sterne: '4', kanal: 'Karte'})",
    ],
    [
      "db.feedback.updateMany({kanal: {$eq: 'App'}}, {$set: {gelesen: true}});",
      "db.feedback.updateOne({kanal: 'App'}, {$set: {gelesen: true}})",
    ],
    [
      'db.feedback.deleteMany({gast: "Tom Rauch"}); db.feedback.countDocuments()',
      "db.feedback.deleteOne({gast: 'Tom'})\ndb.feedback.countDocuments({})",
    ],
  ],
  [first + 1]: [
    [
      'db.feedback.find({sterne: {$lte: 2}})',
      'db.feedback.find({sterne: {$lte: 3}})',
    ],
    [
      "db.feedback.find({$or: [{film: 'Kurzfilmnacht'}, {film: 'Mondlicht'}]}, {film: 1, gast: 1, _id: 0})",
      "db.feedback.find({$and: [{film: 'Mondlicht'}, {film: 'Kurzfilmnacht'}]}, {_id: 0, gast: 1, film: 1})",
    ],
    [
      "db.feedback.find({kanal: 'App', sterne: {$gt: 2}}, {gast: 1, sterne: 1, _id: 0}).limit(2).sort({sterne: -1, gast: 1})",
      "db.feedback.find({$and: [{kanal: 'App'}, {sterne: {$gt: 2}}]}, {_id: 0, gast: 1, sterne: 1}).sort({sterne: 1}).limit(2)",
    ],
  ],
  [first + 2]: [
    ,
    ,
    [
      `db.filme.find({"feedback.sterne": {$lt: 3}}, {titel: 1, _id: 0})`,
      'db.filme.find({feedback: {sterne: {$lte: 2}}}, {_id: 0, titel: 1})',
    ],
  ],
  [first + 3]: [
    ['create database "kuehlung"; use kuehlung', 'CREATE DATABASE kuehlung'],
    [
      'insert temperatur,raum=kuehlraum wert=7.50 1773432000000000000',
      'INSERT temperatur,raum=kuehlraum wert=7.5',
    ],
    ['use markt; show measurements', 'SHOW DATABASES'],
  ],
  [first + 4]: [
    ,
    [
      `select "wert" from "temperatur" where wert > 8 and "raum" = 'kuehlraum'`,
      "SELECT wert FROM temperatur WHERE raum = 'kuehlraum' AND wert >= 8",
    ],
    [
      'SELECT MAX("wert") FROM temperatur GROUP BY "raum"',
      'SELECT mean(wert) FROM temperatur GROUP BY raum',
    ],
  ],
  [first + 6]: [
    [
      "db.feedback.insertOne({gast: 'Paul Ost', film: 'Nachtzug', sterne: 3, kanal: 'Karte'})\ndb.feedback.insertOne({kanal: 'Karte', sterne: 4, film: 'Mondlicht', gast: 'Nora Lind'})",
      "db.feedback.insertMany([{gast: 'Nora Lind', film: 'Mondlicht', sterne: 4, kanal: 'Karte'}])",
    ],
    [
      `db.feedback.updateMany({gast: "Mira Maier"}, {$set: {antwort: "Danke, Mira!"}})`,
      "db.feedback.updateOne({gast: 'Mira Maier'}, {$set: {text: 'Danke, Mira!'}})",
    ],
    [
      'db.feedback.countDocuments({$or: [{sterne: 4}, {sterne: 5}]})',
      'db.feedback.countDocuments({sterne: {$gt: 4}})',
    ],
    [
      'db.feedback.deleteMany({text: null})',
      'db.feedback.deleteOne({text: {$exists: false}})',
    ],
  ],
  [first + 7]: [
    [
      'create database obststand; use obststand\ninsert temperatur,raum=kuehlraum wert=7.9 1773439200000000000\ninsert temperatur,raum=kuehlraum wert=7.2 1773432000000000000',
      'CREATE DATABASE obststand\nUSE obststand\nINSERT temperatur raum="kuehlraum",wert=7.2 1773432000000000000\nINSERT temperatur raum="kuehlraum",wert=7.9 1773439200000000000',
    ],
    [
      "SELECT MEAN(wert) FROM temperatur WHERE time > '2026-03-13T23:30:00Z' AND raum = 'kuehlraum'",
      "SELECT mean(wert) FROM temperatur WHERE raum = 'kuehlraum'",
    ],
    [
      `select "wert" from "temperatur" where "raum" = 'kuehlraum' order by time desc limit 3`,
      "SELECT wert FROM temperatur WHERE raum = 'kuehlraum' LIMIT 3",
    ],
  ],
}
// JSON: the same document with reversed key order and indentation, and a
// plausible slip: a number in quotes, "" instead of null or a flipped boolean.
function jsonVariants(a) {
  const flip = (v) =>
    Array.isArray(v)
      ? v.map(flip)
      : v && typeof v === 'object'
        ? Object.fromEntries(
            Object.entries(v)
              .reverse()
              .map(([k, x]) => [k, flip(x)]),
          )
        : v
  let done = false
  const slip = (v) => {
    if (done) return v
    if (Array.isArray(v)) return v.map(slip)
    if (v && typeof v === 'object')
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, slip(x)]))
    done = typeof v !== 'string'
    return typeof v === 'number'
      ? String(v)
      : v === null
        ? ''
        : typeof v === 'boolean'
          ? !v
          : v
  }
  const doc = JSON.parse(a)
  let wrong = JSON.stringify(slip(doc))
  if (!done) wrong = JSON.stringify(doc).replace(/"([^"]+)":/, '"$1_x":')
  return [JSON.stringify(flip(doc), null, 2), wrong]
}
// Equivalent expressions and common mistakes on the archive documents.
const paths = {
  127: [
    ['//katalog', '//film'],
    ['/katalog/film/titel', '//titel/text()'],
    ['//titel/text()', '//film/text()'],
  ],
  128: [
    [
      '/katalog/film[120 < dauer]/titel/text()',
      '//film[dauer >= 120]/titel/text()',
    ],
    ['/katalog/film[@nr="7"]', "//film[nr='7']"],
    ['//film[position()=2]/@nr', '//film[1]/@nr'],
  ],
  129: [
    ["//saal[termin/@nr='5']/@name", "//termin[@nr='5']/@name"],
    ['count(/plan/saal/termin)', 'count(//saal)'],
    ['sum(//min/text())', 'count(//min)'],
  ],
  130: [
    [
      'for $r in /plan/saal[termin] order by $r/@name ascending return $r/@name',
      'for $s in //saal order by $s/@name return $s/@name',
    ],
    [
      'for $r in /plan/saal[termin] order by count($r/termin) descending return ($r/@name,count($r/termin))',
      'for $r in //saal where $r/termin order by count($r/termin) return ($r/@name,count($r/termin))',
    ],
  ],
  132: [
    ['//company', '//department'],
    ['/company/department', '//employee'],
    ['/company/department/name', '//name'],
    ['/company/department/name/text()', '//name/text()'],
    ['//@ssn', '//employee/ssn'],
    [
      '/company/department/employee[4000 < salary]/name/text()',
      '//employee[salary >= 4000]/name/text()',
    ],
    ['/company/department/employee[@ssn="5"]', "//employee[ssn='5']"],
    ['//employee[position()=1]/name/text()', '(//employee)[1]/name/text()'],
    [
      "//department[employee/@ssn='5']/name/text()",
      "//employee[@ssn='5']/name/text()",
    ],
    ['count(//department/employee)', 'count(//department)'],
  ],
  133: [
    ["//filiale[bon/@nr='41']/@ort", "//bon[@nr='41']/@ort"],
    ["sum(/toprast/filiale[@ort='West']//betrag/text())", 'sum(//betrag)'],
  ],
  134: [
    [
      'for $a in /company/department order by $a/name/text() ascending return ($a/name/text(),count($a/employee))',
      'for $d in //department[employee] order by $d/name return ($d/name/text(),count($d/employee))',
    ],
  ],
  135: [
    [
      'for $b in /toprast/filiale let $s := sum($b//betrag) where 0 < $s order by $s descending return ($b/@ort,$s)',
      'for $f in //filiale let $u := sum(//betrag) where $u > 0 order by $u descending return ($f/@ort,$u)',
    ],
  ],
}
export function variants(id, i, t) {
  if (t.path) return paths[id][i]
  const a = t.answer
  if (act3[id]?.[i]) return act3[id][i]
  if (messwerte[id]?.[i]) return messwerte[id][i]
  if (t.form) {
    const same = t.form
      .slice()
      .reverse()
      .map((f) => ' ' + f.label.toLowerCase() + ' :  ' + f.answer.toLowerCase())
      .join(';')
    const last = t.form.at(-1)
    const wrong = t.form
      .map(
        (f) =>
          f.label +
          ': ' +
          (f === last ? f.options.find((o) => o !== f.answer) : f.answer),
      )
      .join('\n')
    return [same, wrong]
  }
  if (t.xml === 'DTD') {
    const same = a
      .split('\n')
      .reverse()
      .join('\n')
      .replace('film|gespraech', 'gespraech|film')
      .replace('1|2|3|4|5', '5|4|3|2|1')
    const wrong = {
      116: i ? a.replace('jahr?', 'jahr') : a.replace('film+', 'film*'),
      117: a.replace('|5', ''),
      120: i ? a.replace('saal+', 'saal*') : a.replace('|', ','),
    }
    return [same, wrong[id]]
  }
  if (t.xml) {
    const same = a
      .replaceAll('"', "'")
      .replaceAll('&amp;', '&#38;')
      .replace(/>\s+</g, '><')
    const wrong = {
      113: i ? a.replace('Nika', 'Ari') : a.replace('7', '9'),
      114: i ? a.replace('Nachtzug', 'Nacht') : a.replace('&amp;', '&'),
      115: t.start,
      117: a.replace('2', '3'),
      119: i ? a.replace('nr="2"', 'nr="1"') : a.replace('Heimweg', 'Heim'),
      121: i ? a.replace('2.00', '3.50') : a.replace('Brot', 'Saft'),
    }
    return [same, wrong[id]]
  }
  if (t.rdm) return [a.split('\n').reverse().join(', '), a.replace('_', '')]
  if (t.json) return jsonVariants(a)
  if (t.alter) return [a.replace('nr>0', '0 < nr'), a.split(';')[0]]
  if (id === 53 && i === 1)
    return [
      a.toLowerCase().replace('garderobe', 'Garderobe'),
      a.replace('8', '7'),
    ]
  if (id === 54 && i === 1) return [a + ';', a.replace('431', '432')]
  if (id === 70 && i === 1) return [a + ';', a.replace('UNIQUE', '')]
  if (id === 77 && i === 1) return [a + ';', a.replace('ROLLBACK', 'COMMIT')]
  if (t.choices) return [a, t.choices[1]]
  if (t.recall) return [a.toLowerCase(), 'JOIN, MINUS, TO_DATE und dual']
  let alt =
    (i === 0 && alternatives[id]) ||
    a
      .replace(/\bJOIN\b/g, 'join')
      .replace(/\bCOUNT\(\*\)/g, 'COUNT(1)')
      .replace(/\bAS\b/g, 'as')
  if (alt === a)
    alt =
      a.replace(
        /\b(SELECT|CREATE|INSERT|TABLE|ALTER|DROP|UPDATE|VIEW|INDEX|INTO)\b/g,
        (k) => k.toLowerCase(),
      ) + ';'
  if (!t.check) {
    const mistake = {
      1: 'SELECT gast,termin,raum FROM buchung WHERE nr=418',
      2: "SELECT nr,gast FROM buchung WHERE gast LIKE '% Ma%er'",
      3: 'SELECT b.termin AS event,b.raum AS ziel FROM buchung b WHERE b.termin IN (11,12)',
      5: a.replace('/12', '/10'),
      7: a.replace("'0228'", "'0301'"),
      13: a.replace(' DESC', ''),
      14: a.replace('COUNT(platz)', 'COUNT(*)'),
      16: a.replace('>2', '>=2'),
      17: a.replace('>1', '>2'),
      18: a.replace('p.menge*', ''),
      23: a.replace('LEFT', 'INNER'),
      24: a.replaceAll('LEFT', 'INNER'),
      27: a.replace('1/24', '2/24'),
      28: a.replace('AND k.kg', 'WHERE k.kg'),
      29: a.replace('COUNT(t.id)', 'COUNT(*)'),
      30: a.replace('NVL(SUM(k.kg),0)', 'SUM(k.kg)'),
      34: a.replace('MIN', 'MAX'),
      35: a.replace('b.abt=a.abt', 'b.abt=b.abt'),
      36: a.replace('MIN', 'MAX'),
      37: a.replace('UNION', 'UNION ALL'),
      40: 'SELECT id FROM flug WHERE id NOT IN (SELECT fk_flug FROM koffer)',
      85: a.replace(' DESC', ' ASC'),
      86: a.replace(' AND storno IS NULL', ''),
    }
    return [alt, (!i && mistake[id]) || 'SELECT * FROM (' + a + ') WHERE 1=0']
  }
  if (id === 85)
    return [
      alt,
      i === 6
        ? a.replace(' + 2', ' + 3').replace('+2', '+3')
        : a.replace(' AND platz IS NULL', ''),
    ]
  const replace = {
    44: 'VARCHAR2(50)',
    54: '18:00',
    60: '1',
    62: 'menge+2',
    63: 'menge AS netto',
    74: 'LOWER',
  }
  return [
    alt,
    id === 43 ? a.split(';')[0] : a.replace(errors[id], replace[id] ?? ''),
  ]
}
