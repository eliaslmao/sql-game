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
export function variants(id, i, t) {
  const a = t.answer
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
