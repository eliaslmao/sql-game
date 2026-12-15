export const credits = {
  title: 'Eröffnung · Akt III abgeschlossen',
  team: [
    'Schichtleitung · Elias',
    'Empfang · Juna　 Produktion · Milo',
    'Technik · Nika　 Abrechnung · Ari',
    'Regie · Tarek　 Archiv · Ida',
    'In der Schlange · Sam, Mira und Hanne',
  ],
  end: 'Ende der Festivalwoche.',
  note: 'Die Prüfung schreibst du selbst. Dein Merkzettel liegt in der Schublade, und jeder Fall lässt sich im Journal wiederholen.',
}
export const closingText = [
  credits.title,
  ...credits.team,
  credits.end + ' ' + credits.note,
].join('\n')

export const plantLines = [
  'Die Blätter rascheln. War das ein Seufzer?',
  'Ein Blatt tippt ungeduldig an den Topfrand.',
  'Na endlich! Ich warte seit drei Geschäftstagen auf ein Glas Wasser.',
  'Bitte keine Meetings vor Sonnenaufgang. Ich arbeite mit Licht.',
]
export const sofaLines = [
  'Zwischen den Kissen knistert etwas. Eine alte Kinokarte für zwei. Auf der Rückseite steht „Reihe 7 gehört uns.“',
  'Ein rotes Band steckt in der Ritze. Ob es jemand vermisst? Frag drüben im Fundbüro nach.',
  'Ich bin für kurze Pausen zuständig. Für den Tiefschlaf ist das Bett zu Hause besser geeignet.',
]
export const rackLines = [
  'Ein grünes Licht blinkt im Takt. Nika hat einen Zettel ans Gehäuse geklebt. „Wenn es summt, arbeitet es.“',
  'Neben der Lüftung steckt ein winziger Schlüssel. Hat den schon jemand im Fundbüro gemeldet?',
  'Eine Nachricht von Nika leuchtet auf. „Die Sicherung ist fertig. Du kannst weiterarbeiten.“',
]
export const greetings = [
  'Das Lesegerät spinnt. Schau mal, wie viele da draußen stehen.',
  'Den Saal haben wir gestern verlegt. Heute früh war das Schild schon wieder falsch.',
  'Im Technikraum ist es schön kühl. Den Servern gefällt’s.',
  'Die Kaffeemaschine läuft. Immerhin etwas.',
]
