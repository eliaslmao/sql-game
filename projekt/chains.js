// Errand chains: quests that lead across the map. Each step happens at one
// place. A step can be a conversation, a query, a printout or a handover of
// something the player carries in the bag.
import { first as messwerte } from './act-messwerte.js'
import { cast } from './story.js'

// Keep the four colleagues, narrator (4) and teacher (5) distinct.
export function chainActor(name) {
  if (cast.includes(name)) return cast.indexOf(name)
  return people[name] ? name : 4
}
export const radioActor = (chain) =>
  chainActor(chain.from?.split(' ')[0] ?? 'Nika')

// Places a step can happen at, with the scene they belong to.
// Scenes: 0 Studio 11, 1 Kinoplatz, 2 Zuhause, 3 Studio 12, 4 Markt.
export const places = {
  Nika: { scene: 0, label: 'Nika im Technikraum' },
  Ari: { scene: 0, label: 'Ari an der Kasse in Studio 11' },
  Drucker: { scene: 0, label: 'Drucker im Technikraum' },
  Juna: { scene: 0, label: 'Juna am Empfang in Studio 11' },
  Fundbüro: { scene: 0, label: 'Fundbüro links in Studio 11' },
  Ida: { scene: 0, label: 'Ida im Archiv hinter dem Fundbüro' },
  Mira: { scene: 0, label: 'Mira am Eingang von Studio 11' },
  Terminal: { scene: 3, label: 'Buchungsterminal in Studio 12' },
  // Chapter 18: the new monitor with curves in the tech room of Studio 11.
  Monitor: { scene: 0, label: 'Monitor im Technikraum' },
  Sam: { scene: 2, label: 'Sam am Küchentisch zu Hause' },
  Tarek: { scene: 3, label: 'Tarek in Studio 12' },
  Obststand: { scene: 4, label: 'Hanne am Obststand im Markt' },
}

// People who only exist for errands. Studio 11 colleagues live in office.js.
export const people = {
  Tarek: {
    role: 'Regie · Studio 12',
    hair: '#2f2a3f',
    coat: '#7fb7e8',
    hello:
      'Ich bin Tarek und mache hier die Regie. Wenn drüben in Studio 11 etwas schiefgeht, merke ich es meistens zuerst an meinem Bildschirm.',
  },
  Hanne: { role: 'Obststand · Markt', hair: '#783958', coat: '#a7c7ff' },
  // The first guest in the queue on the very first evening (case 1).
  Ida: {
    role: 'Filmarchiv',
    hair: '#894358',
    coat: '#73d5c0',
    hello:
      'Die Festplatte ist älter als unser erstes Lesegerät. Hier lagern dreißig Jahre Filmprogramm.',
  },
  Mira: { role: 'Erster Gast', hair: '#3b2a26', coat: '#e3c25b' },
  // Your flatmate at home. He builds the festival app (chapter 15).
  Sam: {
    role: 'Mitbewohner · Zuhause',
    hair: '#5a3d2b',
    coat: '#6fb3a8',
    hello:
      'Die App läuft, seit du mir mit dem JSON geholfen hast. Ich teste sie jeden Abend am Küchentisch.',
  },
}

export const items = {
  presseliste: {
    name: 'Ausdruck · Presseliste',
    note: 'Ausweis und Name. Junas Unterschrift fehlt noch.',
  },
  mappe: {
    name: 'Pressemappe · unterschrieben',
    note: 'Juna hat die Liste abgezeichnet. Tarek wartet in Studio 12.',
  },
  liste: {
    name: 'Ausdruck · Gästeliste Termin 12',
    note: 'Frisch aus dem Drucker im Technikraum. Darauf steht dein eigenes Abfrageergebnis.',
  },
  aepfel: {
    name: 'Drei Äpfel',
    note: 'Von Hanne am Obststand. Die roten sind die süßen.',
  },
  preisliste: {
    name: 'Ausdruck · Festivalpreise',
    note: 'Aus der neuen Tabelle film. Jeder Film steht nur einmal darauf, mit genau einem Preis.',
  },
  marker: {
    name: 'Zwei Whiteboard-Marker',
    note: 'Aus dem Fundbüro. Seit Wochen hat sie niemand abgeholt. Einer schreibt grün, einer schwarz.',
  },
  stick: {
    name: 'USB-Stick · premiere.xml',
    note: 'Nika hat die reparierte Datei mit beiden Filmen auf den Stick kopiert. Für Ida im Archiv.',
  },
  ticket: {
    name: 'Ticket · Eröffnung',
    note: 'Von Juna am Empfang. Ein Platz in der Aula, Reihe 7. Sam hat es sich gewünscht.',
  },
  lieferschein: {
    name: 'Lieferschein · zweiter Schrank',
    note: 'Darauf stehen die Teile, die der Lieferant noch schuldet. Ari muss unterschreiben, was angekommen ist.',
  },
  unterschrift: {
    name: 'Lieferschein · unterschrieben',
    note: 'Mit Aris Unterschrift. Tarek braucht ihn, bevor er den Schrank in Studio 12 anschließt.',
  },
  sensor: {
    name: 'Temperatursensor',
    note: 'Von Nika. Ein kleines Thermometer mit Funk. Es schickt jede Stunde einen Messwert im Line Protocol.',
  },
  kurve: {
    name: 'Ausdruck · Die Nacht im Kühlraum',
    note: 'Vom Monitor im Technikraum. Der höchste Wert im Kühlraum ab Mitternacht, mit Uhrzeit.',
  },
  pass: {
    name: 'Festivalpass Nr. 1',
    note: 'Aus dem neuen Buchungssystem. Name, Filme, Säle und Zeiten kommen aus vier Tabellen.',
  },
}

export const chains = [
  {
    id: 'funkstille',
    title: 'Funkstille',
    // Opens once the first case is solved.
    after: 1,
    reward: { coins: 80, wp: 1 },
    radio:
      'Leitung steht wieder. Ab jetzt spiegeln wir die Gästeliste vorher nach Studio 12. Fällt eine Leitung aus, kann drüben trotzdem jemand weiterarbeiten.',
    // What people say once the chain is over.
    memory: {
      Tarek:
        'Deine Liste hängt immer noch an meiner Wand. Zwei Äpfel habe ich mir für die nächste Spätvorstellung aufgehoben.',
    },
    steps: [
      {
        at: 'Nika',
        kind: 'talk',
        who: 'Nika',
        goal: 'Sprich mit Nika im Technikraum.',
        text: 'Die Leitung nach Studio 12 ist tot. Ein Switch ist durchgebrannt und der Ersatz kommt erst später. Tarek macht drüben die Spätvorstellung und braucht die Gästeliste für Termin 12. Ziehst du sie an meinem Rechner? Dann druckst du sie aus und bringst sie rüber.',
        accept: 'Mach ich',
      },
      {
        at: 'Nika',
        kind: 'sql',
        who: 'Nika',
        goal: 'Ziehe an Nikas Rechner die Gästeliste für Termin 12.',
        text: 'Mein Rechner ist noch offen. Nummer und Gast reichen Tarek.',
        done: 'Steht. Der Drucker ist gleich hinter mir. Er braucht kurz zum Aufwärmen.',
        task: {
          tables: ['buchung'],
          prompt:
            'Tarek braucht für die Spätvorstellung die Gästeliste. Zeige nr und gast aller Buchungen für Termin 12.',
          answer: 'SELECT nr, gast FROM buchung WHERE termin = 12',
          lesson:
            'WHERE behält nur die Zeilen, auf die die Bedingung zutrifft. Zahlen vergleichst du ohne Hochkommas.',
          example: 'SELECT nr, raum FROM buchung WHERE termin = 11',
          hint: 'Welche Spalte sagt, zu welchem Termin eine Buchung gehört? Filtere mit WHERE termin = 12 und wähle nur nr und gast.',
        },
      },
      {
        at: 'Drucker',
        kind: 'print',
        gives: 'liste',
        goal: 'Drucke die Gästeliste am Drucker im Technikraum.',
        text: 'Der Drucker rattert los. Die Gästeliste kommt warm aus dem Fach. Du steckst sie ein.',
      },
      {
        at: 'Tarek',
        kind: 'give',
        takes: 'liste',
        who: 'Tarek',
        goal: 'Bring die Gästeliste zu Tarek in Studio 12.',
        text: 'Endlich Papier! Ohne Leitung bleibt mein Bildschirm schwarz. Mit der Liste kann ich die Plätze ansagen. Noch etwas: Hanne vom Obststand hat mir Äpfel für die Pause versprochen. Ihre Preistafel hängt auch an unserem Netz. Hilfst du ihr kurz? Dann bring die Äpfel mit.',
      },
      {
        at: 'Obststand',
        kind: 'sql',
        who: 'Hanne',
        gives: 'aepfel',
        goal: 'Hilf Hanne am Obststand im Markt.',
        text: 'Tarek schickt dich? Meine Preistafel bleibt ohne Netz dunkel. Auf dem Laptop liegt noch eine Kopie der Preise. Für das Pausenangebot brauche ich alles unter fünf Euro.',
        done: 'Danke! Die Tafel steht. Hier, drei Äpfel für Tarek. Sag ihm, die roten sind die süßen.',
        task: {
          tables: ['produkt'],
          prompt:
            'Hanne schreibt das Pausenangebot von Hand. Zeige name und preis aller Artikel, die weniger als 5 kosten.',
          answer: 'SELECT name, preis FROM produkt WHERE preis < 5',
          lesson:
            'Mit < und > vergleichst du Zahlen. Bei < gehört die Grenze selbst nicht dazu, bei <= schon.',
          example: 'SELECT name FROM produkt WHERE mwst > 10',
          hint: 'Zählt ein Artikel für genau 5 noch zum Angebot? Nimm preis < 5 als Bedingung und zeige name und preis.',
        },
      },
      {
        at: 'Tarek',
        kind: 'give',
        takes: 'aepfel',
        who: 'Tarek',
        goal: 'Bring die Äpfel zu Tarek in Studio 12.',
        text: 'Drei Äpfel, perfekt fürs Pausenbrett. Und hör mal: Nika hat gerade angerufen.',
      },
    ],
  },
  {
    id: 'tafel',
    title: 'Die neue Tafel',
    // Opens once the festival list is split into tables (case 91).
    after: 91,
    reward: { coins: 120, wp: 1 },
    radio:
      'Hanne hat angerufen. Ihre Tafel stimmt zum ersten Mal mit unserer Kasse überein. Ab jetzt ändern wir einen Preis nur noch an einer Stelle.',
    from: 'Ari am Telefon',
    memory: {
      Tarek:
        'Ich war am Markt. Auf Hannes Tafel steht jeder Film nur noch einmal. So sieht eine saubere Tabelle aus.',
    },
    steps: [
      {
        at: 'Obststand',
        kind: 'talk',
        who: 'Hanne',
        goal: 'Sprich mit Hanne am Obststand im Markt.',
        text: 'Auf meiner Tafel steht der Nachtzug immer noch mit zwei Preisen. Die Leute fragen mich, welcher stimmt. Ari hat doch jetzt eine eigene Tabelle für die Filme. Bringst du mir eine frische Liste?',
        accept: 'Ich frag Ari',
      },
      {
        at: 'Ari',
        kind: 'sql',
        who: 'Ari',
        goal: 'Ziehe an Aris Kasse die Preisliste aus der neuen Tabelle film.',
        text: 'Hanne will die Preise? Gute Idee. Nimm die neue Tabelle film, nicht mehr die alte Festivalliste. Da steht jeder Preis nur einmal.',
        done: 'Siehst du? Kein Film doppelt. Druck es aus, Hanne wartet.',
        task: {
          tables: ['saal', 'film'],
          prompt:
            'Hanne braucht eine Preisliste für die Tafel. Zeige titel und preis aller Filme, alphabetisch nach titel sortiert.',
          answer: 'SELECT titel, preis FROM film ORDER BY titel',
          lesson:
            'Nach der Zerlegung steht jede Tatsache genau einmal in der Datenbank. Eine Abfrage auf der kleinen Tabelle liefert jeden Preis ohne Widerspruch.',
          example: 'SELECT name, plaetze FROM saal ORDER BY name',
          hint: 'Welche Tabelle kennt jeden Film genau einmal? Wähle titel und preis aus film und sortiere mit ORDER BY titel.',
          order: true,
        },
      },
      {
        at: 'Drucker',
        kind: 'print',
        gives: 'preisliste',
        goal: 'Drucke die Preisliste am Drucker im Technikraum.',
        text: 'Der Drucker summt. Die Preisliste ist kurz und sauber. Jeder Film steht nur einmal darauf.',
      },
      {
        at: 'Obststand',
        kind: 'give',
        takes: 'preisliste',
        who: 'Hanne',
        goal: 'Bring die Preisliste zu Hanne am Obststand im Markt.',
        text: 'Wunderbar. Ich wische die alte Tafel ab und schreibe alles neu. Wenn sich ein Preis ändert, ruft Ari nur noch einmal an.',
      },
    ],
  },
  {
    id: 'kreide',
    title: 'Leere Marker',
    // Opens once Tarek's notes have become the first model (case 96).
    after: 96,
    reward: { coins: 120, wp: 1 },
    radio:
      'Das Modell steht an der Wand. In meiner Schublade liegen ab jetzt zwei Ersatzmarker, damit kein Kasten mehr an leerer Farbe scheitert.',
    from: 'Tarek in Studio 12',
    memory: {
      Tarek:
        'Der grüne Marker hält noch. Alle Rauten an der Wand habe ich mit deinem Fund gezeichnet.',
    },
    steps: [
      {
        at: 'Tarek',
        kind: 'talk',
        who: 'Tarek',
        goal: 'Sprich mit Tarek in Studio 12.',
        text: 'Mein letzter Marker ist leer. Ohne Farbe bleibt das ganze Modell in meinem Kopf. Juna hat erzählt, im Fundbüro liegen Stifte, die nie jemand abgeholt hat. Fragst du sie, in welchem Fach?',
        accept: 'Ich frag Juna',
      },
      {
        at: 'Juna',
        kind: 'sql',
        who: 'Juna',
        goal: 'Suche an Junas Rechner am Empfang die Marker im Fundbüro.',
        text: 'Marker für Tarek? Die Fundsachen stehen in meiner Liste. Aber Vorsicht: Was schon abgeholt wurde, liegt nicht mehr im Fach. Und Textmarker helfen ihm am Whiteboard nicht.',
        done: 'Da sind sie. Das Fundbüro ist links, einfach dem Teppich nach. Nimm sie ruhig mit, Tarek bringt sie mir schon nicht zurück.',
        task: {
          tables: ['fundsache'],
          prompt:
            'Tarek braucht Whiteboard-Marker. Zeige nr, ding und fach aller Fundsachen, deren ding mit Marker beginnt und die noch niemand abgeholt hat.',
          answer:
            "SELECT nr, ding, fach FROM fundsache WHERE ding LIKE 'Marker%' AND abgeholt IS NULL",
          lesson:
            'LIKE mit % findet Texte, die mit einem bestimmten Wort beginnen. Ob ein Wert fehlt, prüfst du mit IS NULL, nie mit = NULL.',
          example:
            "SELECT nr, ding FROM fundsache WHERE ding LIKE 'Schirm%' AND abgeholt IS NOT NULL",
          hint: 'Wie unterscheidest du einen Marker von einem Textmarker? Setze % nur hinter Marker und prüfe abgeholt mit IS NULL.',
        },
      },
      {
        at: 'Fundbüro',
        kind: 'take',
        gives: 'marker',
        who: 'Fundbüro',
        goal: 'Hole die Marker aus dem Fundbüro links in Studio 11.',
        text: 'Im Fach liegen zwei Whiteboard-Marker, ein grüner und ein schwarzer. Beide schreiben noch. Du steckst sie ein.',
      },
      {
        at: 'Tarek',
        kind: 'give',
        takes: 'marker',
        who: 'Tarek',
        goal: 'Bring die Marker zu Tarek in Studio 12.',
        text: 'Grün für Rauten, schwarz für Kästen. Jetzt kann ich endlich zeichnen. Schau nachher an die Wand, dann siehst du das ganze Modell.',
      },
    ],
  },
  {
    id: 'pass',
    title: 'Der erste Festivalpass',
    // Opens once every part of Tarek's model has a table (case 110).
    after: 110,
    reward: { coins: 120, wp: 1 },
    radio:
      'Mira hat ihren Pass fotografiert und herumgeschickt. Seitdem fragen die Leute am Empfang nach Pass Nummer zwei.',
    from: 'Juna am Empfang',
    memory: {
      Tarek:
        'Der erste Pass kam aus meinem Terminal. Ein Foto davon hängt jetzt neben dem Modell an der Wand.',
    },
    steps: [
      {
        at: 'Juna',
        kind: 'talk',
        who: 'Juna',
        goal: 'Sprich mit Juna am Empfang in Studio 11.',
        text: 'Weißt du noch, wer am ersten Abend ganz vorne in der Schlange stand? Mira. Sie bekommt den ersten Festivalpass aus dem neuen System. Tarek hat das Buchungsterminal in Studio 12 eingerichtet. Holst du dort ihre Vorstellungen heraus?',
        accept: 'Mach ich',
      },
      {
        at: 'Terminal',
        kind: 'sql',
        who: 'Tarek',
        goal: 'Suche am Buchungsterminal in Studio 12 Miras Vorstellungen.',
        text: 'Das Terminal läuft mit deinen Tabellen. Für den Pass brauche ich Miras Vorstellungen mit Film, Saal und Beginn. Das steht über vier Tabellen verteilt.',
        done: 'Drei Vorstellungen, alle mit Saal. Der Drucker drüben im Technikraum macht daraus den Pass.',
        task: {
          tables: ['saal', 'film', 'vorstellung', 'gast', 'ticket'],
          prompt:
            'Zeige für den Pass von Mira Maier titel, fk_saal und beginn all ihrer Vorstellungen, nach beginn sortiert.',
          answer:
            "SELECT f.titel, f.fk_saal, v.beginn FROM gast g JOIN ticket t ON t.fk_gast = g.id JOIN vorstellung v ON v.nr = t.fk_vorstellung JOIN film f ON f.titel = v.fk_film WHERE g.name = 'Mira Maier' ORDER BY v.beginn",
          lesson:
            'Ein Pass braucht Angaben aus mehreren Tabellen. Jede Zwischentabelle und jeder Fremdschlüssel ist ein Schritt im JOIN: vom Gast über ticket zur Vorstellung und weiter zum Film.',
          example:
            "SELECT v.beginn FROM gast g JOIN ticket t ON t.fk_gast = g.id JOIN vorstellung v ON v.nr = t.fk_vorstellung WHERE g.name = 'Sami Kurz'",
          hint: 'Welche Tabellen liegen zwischen Mira und dem Filmtitel? Gehe von gast über ticket und vorstellung zu film und filtere nach ihrem Namen.',
          order: true,
        },
      },
      {
        at: 'Drucker',
        kind: 'print',
        gives: 'pass',
        goal: 'Drucke den Festivalpass am Drucker im Technikraum.',
        text: 'Der Drucker zieht dickes Papier ein. Heraus kommt ein Pass mit Miras Namen, drei Filmen und einer goldenen Nummer 1.',
      },
      {
        at: 'Mira',
        kind: 'give',
        takes: 'pass',
        who: 'Mira',
        goal: 'Bring den Pass zu Mira am Eingang von Studio 11.',
        text: 'Für mich? Nummer eins! Am ersten Abend stand ich mit nassen Schuhen vor eurer Tür, und niemand fand mich auf der Liste. Jetzt stehe ich gleich dreimal drin. Danke!',
      },
    ],
  },
  {
    id: 'stick',
    title: 'Der Stick',
    after: 119,
    from: 'Ida aus dem Archiv',
    reward: { coins: 110, wp: 2 },
    radio: 'Beide Filme laufen. Die alte Platte kann ich jetzt ausstecken.',
    memory: {
      Ida: 'Der Stick mit premiere.xml steckt noch im Leser. Wenn du genau hinhörst, hörst du den Zug im zweiten Film.',
      Nika: 'Ida hat mir den ersten Abspann geschickt. Dein Stick funktioniert.',
    },
    steps: [
      {
        at: 'Ida',
        kind: 'talk',
        who: 'Ida',
        goal: 'Sprich mit Ida im Archiv hinter dem Fundbüro.',
        text: 'Mein Projektor hat nur einen USB-Anschluss. Nika hat einen Stick im Technikraum. Bringst du mir die reparierte premiere.xml darauf?',
        accept: 'Mach ich',
      },
      {
        at: 'Nika',
        kind: 'take',
        who: 'Nika',
        gives: 'stick',
        goal: 'Hole den USB-Stick bei Nika im Technikraum.',
        text: 'Da ist er. Ich kopiere deine premiere.xml drauf. Beide Titel stehen im Menü. Bring den Stick ins Archiv, Ida wartet schon.',
      },
      {
        at: 'Ida',
        kind: 'give',
        who: 'Ida',
        takes: 'stick',
        goal: 'Bring den Stick zu Ida hinter dem Fundbüro.',
        text: 'Der Leser blinkt. Da ist das Meer! Und danach kommt wirklich noch Heimweg. Den haben wir seit der Premiere nicht mehr gesehen.',
      },
    ],
  },
  {
    id: 'sam',
    title: 'Ein Ticket für Sam',
    // Opens once Sam's app shows films and screenings (chapter 15).
    after: 124,
    reward: { coins: 120, wp: 1 },
    radio:
      'Sam hat das Ticket an den Kühlschrank geklebt. Er will eine Stunde vor Einlass da sein, mit Thermoskanne.',
    from: 'Sam zu Hause',
    memory: {
      Juna: 'Dein Mitbewohner hat sein Ticket schon dreimal fotografiert. Wetten, er steht als Erster in der Schlange?',
      Sam: 'Das Ticket hängt am Kühlschrank. Reihe 7, Aula. Ich zähle die Tage.',
    },
    steps: [
      {
        at: 'Sam',
        kind: 'talk',
        who: 'Sam',
        goal: 'Sprich mit Sam am Küchentisch zu Hause.',
        text: 'Ich hab die ganze Woche an der App gebaut und noch keinen einzigen Film gesehen. Gibt es für die Eröffnung noch einen Platz? Fragst du Juna für mich?',
        accept: 'Ich frage Juna',
      },
      {
        at: 'Juna',
        kind: 'sql',
        who: 'Juna',
        gives: 'ticket',
        goal: 'Prüfe mit Juna am Empfang, ob die Eröffnung noch Plätze hat.',
        text: 'Die Eröffnung ist Vorstellung 1. Rechne mir aus, wie viele Plätze dort noch frei sind: Plätze im Saal minus verkaufte Tickets. Dann weiß ich, ob ich Sam eins geben kann.',
        done: 'Genug Platz. Hier, Reihe 7 in der Aula. Grüß Sam von mir.',
        task: {
          tables: ['saal', 'film', 'vorstellung', 'ticket'],
          prompt:
            'Zeige für Vorstellung 1, wie viele Plätze noch frei sind: plaetze des Saals minus die Zahl der Tickets.',
          answer:
            'SELECT s.plaetze - COUNT(t.fk_gast) FROM vorstellung v JOIN film f ON f.titel = v.fk_film JOIN saal s ON s.name = f.fk_saal LEFT JOIN ticket t ON t.fk_vorstellung = v.nr WHERE v.nr = 1 GROUP BY s.plaetze',
          lesson:
            'Der Saal einer Vorstellung steht nicht in vorstellung, sondern über den Film in saal. COUNT zählt die Tickets dieser Vorstellung. Ein LEFT JOIN hält die Vorstellung auch dann, wenn noch kein Ticket verkauft ist.',
          example:
            'SELECT s.plaetze - COUNT(t.fk_gast) FROM vorstellung v JOIN film f ON f.titel = v.fk_film JOIN saal s ON s.name = f.fk_saal LEFT JOIN ticket t ON t.fk_vorstellung = v.nr WHERE v.nr = 2 GROUP BY s.plaetze',
          hint: 'Wo steht der Saal einer Vorstellung? Gehe von vorstellung über film zum saal, zähle die Tickets von Vorstellung 1 und ziehe sie von plaetze ab.',
        },
      },
      {
        at: 'Sam',
        kind: 'give',
        takes: 'ticket',
        who: 'Sam',
        goal: 'Bring das Ticket zu Sam nach Hause.',
        text: 'Reihe 7, Aula, Eröffnung! Das kommt an den Kühlschrank. Und morgen früh baue ich in die App einen Countdown.',
      },
    ],
  },
  {
    id: 'presse',
    title: 'Pressemappe',
    after: 131,
    reward: { coins: 110, wp: 2 },
    from: 'Juna',
    radio: 'Tarek hat die Mappe ausgelegt. Die Redaktion ist schon im Saal.',
    memory: {
      Juna: 'Die Liste mit meiner Unterschrift liegt bei Tarek. Diesmal war sogar mein Füller noch voll.',
      Tarek:
        'Die Pressemappe liegt neben dem Terminal. Ich habe jeden Ausweis mit deiner Liste verglichen.',
    },
    steps: [
      {
        at: 'Juna',
        kind: 'talk',
        who: 'Juna',
        goal: 'Hol den Auftrag für die Pressemappe bei Juna am Empfang.',
        text: 'Die XML-Datei ist bei der Redaktion. Für den Einlass braucht Tarek eine Liste mit Ausweis und Name. Druckst du sie aus und bringst sie mir zum Unterschreiben?',
        accept: 'Liste erstellen',
      },
      {
        at: 'Juna',
        kind: 'sql',
        who: 'Juna',
        goal: 'Erstelle die Presseliste am Empfang bei Juna.',
        text: 'Bitte sortiere nach Ausweis, damit Tarek die Nummern gleich findet.',
        done: 'Die Liste ist beim Drucker in der Technik. Bring sie mir zum Unterschreiben.',
        task: {
          tables: ['gast', 'presse'],
          prompt:
            'Zeige ausweis und name aller Pressegäste, nach ausweis aufsteigend.',
          answer:
            'SELECT p.ausweis,g.name FROM presse p JOIN gast g ON g.id=p.fk_gast ORDER BY p.ausweis',
          order: true,
          lesson:
            'Jeder Presseausweis verweist auf einen Gast. Die Nummer bestimmt die Reihenfolge am Einlass.',
          example:
            'SELECT t.preis,g.name FROM ticket t JOIN gast g ON t.fk_gast=g.id ORDER BY t.preis',
          hint: 'Wo steht der Name? Verbinde fk_gast mit id und sortiere nach ausweis.',
        },
      },
      {
        at: 'Drucker',
        kind: 'print',
        gives: 'presseliste',
        goal: 'Hole die Presseliste am Drucker im Technikraum ab.',
        text: 'Die Liste ist fertig. Unten ist Platz für Junas Unterschrift.',
      },
      {
        at: 'Juna',
        kind: 'give',
        takes: 'presseliste',
        gives: 'mappe',
        who: 'Juna',
        goal: 'Lass Juna am Empfang die Presseliste unterschreiben.',
        text: 'Unterschrieben. Ich stecke das Blatt in die blaue Mappe. Bring sie bitte Tarek in Studio 12.',
      },
      {
        at: 'Tarek',
        kind: 'give',
        takes: 'mappe',
        who: 'Tarek',
        goal: 'Bring die unterschriebene Pressemappe zu Tarek in Studio 12.',
        text: 'Da ist Junas Unterschrift. Ich lege die Mappe neben das Terminal. Die ersten Pressegäste können rein.',
      },
    ],
  },
  {
    id: 'schrank',
    title: 'Zweiter Schrank',
    // Opens once the line to Studio 12 has failed during the presale (chapter 17).
    after: 138,
    reward: { coins: 140, wp: 1 },
    radio:
      'In Studio 12 brummt jetzt ein eigener Serverschrank. Reißt die Leitung wieder, verkauft drüben eine Kopie weiter.',
    from: 'Nika im Technikraum',
    memory: {
      Nika: 'Der Spiegel in Studio 12 läuft. Ich habe heute Nacht zum ersten Mal die Leitung absichtlich gezogen. Nichts ist passiert.',
      Tarek:
        'Der Schrank brummt neben meiner Tür. Ich habe ihm einen Namen gegeben: Spiegel.',
      Ari: 'Meine Unterschrift steht jetzt auf einem Serverschrank. Das erzähle ich am Markt.',
    },
    steps: [
      {
        at: 'Nika',
        kind: 'talk',
        who: 'Nika',
        goal: 'Sprich mit Nika im Technikraum.',
        text: 'Der zweite Schrank ist geliefert. Er kommt nach Studio 12, damit drüben eine Kopie läuft, wenn die Leitung wieder reißt. Aber der Fahrer hat nicht alles dabei. Prüfst du am Terminal in Studio 12, was fehlt?',
        accept: 'Ich prüfe die Lieferung',
      },
      {
        at: 'Terminal',
        kind: 'sql',
        who: 'Terminal',
        gives: 'lieferschein',
        goal: 'Vergleiche am Terminal in Studio 12 die Bestellung mit der Lieferung.',
        text: 'Auf dem Terminal liegen zwei Tabellen: bestellt und geliefert. Was bestellt, aber nicht geliefert wurde, kommt auf den Lieferschein.',
        done: 'Der Drucker neben dem Terminal spuckt den Lieferschein aus. Darauf stehen die fehlenden Teile.',
        task: {
          tables: ['bestellt', 'geliefert'],
          prompt:
            'Zeige jedes Teil mit Menge, das bestellt, aber nicht so geliefert wurde.',
          answer:
            'SELECT teil, menge FROM bestellt MINUS SELECT teil, menge FROM geliefert',
          lesson:
            'MINUS liefert die Zeilen der ersten Abfrage, die in der zweiten nicht vorkommen. Beide Abfragen brauchen gleich viele Spalten mit passenden Typen. Weil auch die Menge verglichen wird, fällt eine Teillieferung ebenfalls auf.',
          example: 'SELECT id FROM gast MINUS SELECT fk_gast FROM presse',
          hint: 'Welche Zeilen stehen in bestellt, aber nicht in geliefert? Nimm teil und menge aus beiden Tabellen und ziehe die zweite Abfrage mit MINUS ab.',
        },
      },
      {
        at: 'Ari',
        kind: 'give',
        takes: 'lieferschein',
        gives: 'unterschrift',
        who: 'Ari',
        goal: 'Lass Ari an der Kasse in Studio 11 den Lieferschein unterschreiben.',
        text: 'Ich unterschreibe, was da ist, und der Rest kommt nach. So hat es der Fahrer schwarz auf weiß. Bring das Tarek, er wartet schon mit dem Schraubenzieher.',
      },
      {
        at: 'Tarek',
        kind: 'give',
        takes: 'unterschrift',
        who: 'Tarek',
        goal: 'Bring den unterschriebenen Lieferschein zu Tarek nach Studio 12.',
        text: 'Unterschrieben, gut. Dann schließe ich ihn an. Ab jetzt hat Studio 12 seine eigene Kopie. Reißt die Leitung, verkaufen wir trotzdem, und abgeglichen wird danach.',
      },
    ],
  },
  {
    id: 'sensor',
    title: 'Der Sensor',
    // Opens once the third case of chapter 18 is solved (document store done,
    // Hanne has called about her apples).
    after: messwerte + 2,
    reward: { coins: 120, wp: 1 },
    radio:
      'Hanne hat die Apfelkisten nach hinten gestellt, weg von der Tür. Der Monitor zeigt die Kurve jetzt jede Nacht. Ab acht Grad wird die Linie rot.',
    from: 'Nika im Technikraum',
    memory: {
      Nika: 'Der Sensor schickt jede Stunde einen Wert. Telegraf sammelt, InfluxDB speichert, und der Monitor zeigt die Kurve. Schau ruhig mal drauf.',
    },
    steps: [
      {
        at: 'Nika',
        kind: 'take',
        gives: 'sensor',
        who: 'Nika',
        goal: 'Hole den Sensor bei Nika im Technikraum.',
        text: 'Der Sensor für Hannes Kühlraum ist da. Er funkt jede Stunde die Temperatur im Line Protocol an unsere InfluxDB. Bringst du ihn zum Markt? Hanne weiß, wo er hin soll.',
      },
      {
        at: 'Obststand',
        kind: 'give',
        takes: 'sensor',
        who: 'Hanne',
        goal: 'Bring den Sensor zu Hanne am Obststand im Markt.',
        text: 'Endlich! Ich klemme ihn gleich an die Tür vom Kühlraum. Die Werte von letzter Nacht hat Nika schon. Schaust du am Monitor im Technikraum nach, ob meine Äpfel die nächste Nacht überstehen?',
      },
      {
        at: 'Monitor',
        kind: 'sql',
        who: 'Nika',
        goal: 'Frage am Monitor im Technikraum die Nacht im Kühlraum ab.',
        text: 'Der Monitor hängt an der InfluxDB markt. Hannes Grenze sind acht Grad. Wie warm wurde es im Kühlraum nach Mitternacht höchstens?',
        done: 'Über neun Grad, kurz nach eins. Das ist zu warm für Äpfel. Druck die Kurve aus, dann sieht Hanne es schwarz auf weiß.',
        task: {
          tables: [],
          influx: { dbs: ['markt'], use: 'markt' },
          prompt:
            "Zeige den höchsten Wert von wert im Kühlraum (raum kuehlraum) ab '2026-03-14T00:00:00Z'.",
          answer:
            "SELECT max(wert) FROM temperatur WHERE raum = 'kuehlraum' AND time >= '2026-03-14T00:00:00Z'",
          lesson:
            'max() liefert den höchsten Wert und die Zeit, zu der er gemessen wurde. Mit time >= grenzt du den Zeitraum ein, den Tag raum vergleichst du als Text in einfachen Anführungszeichen.',
          example:
            "SELECT min(temp) FROM wetter WHERE stadt = 'wien' AND time >= '2026-03-14T00:00:00Z'",
          hint: 'Welche Funktion liefert den höchsten Wert? Schreibe max(wert) und filtere mit WHERE nach raum und time.',
        },
      },
      {
        at: 'Drucker',
        kind: 'print',
        gives: 'kurve',
        goal: 'Drucke die Kurve am Drucker im Technikraum.',
        text: 'Der Drucker schiebt ein Blatt mit einer Zickzacklinie heraus. Bei acht Grad ist sie rot. Darunter steht der höchste Wert der Nacht.',
      },
      {
        at: 'Obststand',
        kind: 'give',
        takes: 'kurve',
        who: 'Hanne',
        goal: 'Bring die Kurve zu Hanne am Obststand im Markt.',
        text: 'Über neun Grad nach Mitternacht. Kein Wunder, dass die Äpfel weich werden. Ich stelle die Kisten nach hinten, weg von der Tür, und Nika schickt mir eine Nachricht, wenn die Linie rot wird.',
      },
    ],
  },
]

function record(w, chain) {
  w.errands ??= {}
  return (w.errands[chain.id] ??= { step: 0 })
}
export const bag = (w) => (w.bag ??= [])
export const carrying = (w, item) => bag(w).some((x) => x.item === item)
// The item in the player's hand. Everything else stays in the bag.
export const held = (w) => (carrying(w, w.held) ? w.held : null)
export const finished = (w, id) => !!w.errands?.[id]?.done

// The first chain that is open and not finished, with its current step.
export function active(w, solved) {
  for (const chain of chains) {
    if (solved < chain.after || finished(w, chain.id)) continue
    const index = record(w, chain).step
    return { chain, index, step: chain.steps[index] }
  }
  return null
}

// The step waiting at this place, if any.
export function stepAt(w, solved, place) {
  const now = active(w, solved)
  return now && now.step.at === place ? now : null
}

// Where the player should go next: the place and its scene.
export function target(w, solved) {
  const now = active(w, solved)
  if (!now) return null
  return { place: now.step.at, scene: places[now.step.at].scene }
}

// Finish the current step. Queries keep their result for the printout.
// Returns what changed so the game can tell the player.
export function complete(w, solved, data = {}) {
  const now = active(w, solved)
  if (!now) return null
  const { chain, step } = now
  const rec = record(w, chain)
  const out = { chain, step, gave: null, took: null, reward: null }
  if (step.takes) {
    const i = bag(w).findIndex((x) => x.item === step.takes)
    if (i < 0) return null
    bag(w).splice(i, 1)
    out.took = step.takes
  }
  if (step.kind === 'sql' && data.result) rec.result = data.result
  if (step.gives) {
    const entry = { item: step.gives, chain: chain.id }
    if ((step.kind === 'print' || step.takes) && rec.result)
      entry.result = rec.result
    bag(w).push(entry)
    out.gave = step.gives
  }
  rec.step++
  if (rec.step >= chain.steps.length) {
    rec.done = true
    delete rec.result
    w.coins += chain.reward.coins
    w.cash += chain.reward.wp
    out.reward = chain.reward
  }
  return out
}

// What people remember about the latest finished chain.
export function memory(w, who) {
  for (const chain of [...chains].reverse())
    if (finished(w, chain.id) && chain.memory?.[who]) return chain.memory[who]
  return null
}
