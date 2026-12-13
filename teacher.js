const glossary = [
  [
    /null|leer/i,
    'NULL bedeutet unbekannt. Mit IS NULL findest du fehlende Angaben. Mit IS NOT NULL findest du vorhandene Werte.',
  ],
  [
    /join|verbinde/i,
    'Ein JOIN sucht zusammengehörige Zeilen in zwei Tabellen. ON beschreibt, welche Werte übereinstimmen müssen. LEFT JOIN behält auch linke Zeilen ohne Treffer.',
  ],
  [
    /where|filter/i,
    'WHERE ist ein Sieb. Jede Zeile bleibt nur dann übrig, wenn die Bedingung wahr ist. Beispiel: WHERE preis > 2.',
  ],
  [
    /group|having/i,
    'GROUP BY legt Zeilen mit gleichen Merkmalen zusammen. WHERE prüft einzelne Zeilen vorher, HAVING die Gruppen danach.',
  ],
  [
    /select|from|anfang|start|erste|tabelle|spalte|zeile/i,
    'Stell dir eine Tabelle wie eine Liste vor. Jede Zeile ist ein Fall, jede Spalte eine Eigenschaft. SELECT nennt die gewünschten Spalten, FROM die Liste. SELECT name FROM produkt liest alle Namen.',
  ],
  [
    /like|muster/i,
    "LIKE erkennt Muster. % steht für beliebig viele Zeichen und _ für genau eines. Beispiel: LIKE 'A%' findet Wörter mit A am Anfang.",
  ],
  [
    /text|zeichen|hochkomma/i,
    'Schreibe Text in einfache Hochkommas. Zahlen und normale Spaltennamen stehen ohne Hochkommas.',
  ],
  [
    /count|sum|avg/i,
    'COUNT(*) zählt Zeilen. SUM addiert die Werte einer Spalte und AVG bildet ihren Mittelwert.',
  ],
  [
    /order|sort/i,
    'ORDER BY steht am Ende. ASC sortiert aufsteigend, DESC absteigend.',
  ],
  [
    /schlüssel|key/i,
    'Ein Primärschlüssel identifiziert eine Zeile eindeutig. Ein Fremdschlüssel verweist auf einen Schlüssel einer anderen Tabelle.',
  ],
]
// Messages per task: the phone memory grows in the skilltree.
export const quota = (w) =>
  !w.skills.phone
    ? 0
    : w.skills.mem8
      ? 8
      : w.skills.mem5
        ? 5
        : w.skills.mem3
          ? 3
          : 1
export function teacher({ w, panel, btn, row, esc, save, returnTo }) {
  return (t, draft, key, resume) => {
    returnTo(resume)
    const log = (w.chat[key] ??= [])
    const intro = t.lesson
    const topics = [
      'Erklär mir die Aufgabe',
      'Wie fange ich an?',
      'Beispiel',
      'Prüfe meinen Entwurf',
    ]
    panel(
      'Handy · Herr Kern',
      '<small>Offline-Lernhilfe · Antworten aus dem Kursmaterial des Spiels · <b id="quota"></b></small><div class="chat" id="chat"></div>' +
        row(...topics.map((s, i) => btn('ask-' + i, s))) +
        '<form class="row"><input aria-label="Nachricht" maxlength="400" placeholder="Was heißt WHERE?" required><button class="primary">Senden</button></form>' +
        btn('close', 'Zurück zur Aufgabe'),
    )
    const el = document.querySelector('#chat')
    function render() {
      const left = Math.max(0, quota(w) - log.length)
      el.innerHTML =
        '<p>Wir lösen das gemeinsam. ' +
        esc(intro) +
        '</p>' +
        log
          .map(
            ([q, a]) =>
              '<p class="mine">' + esc(q) + '</p><p>' + esc(a) + '</p>',
          )
          .join('') +
        (left
          ? ''
          : '<p class="dim">Der Handyspeicher ist voll. Mehr Nachrichten pro Aufgabe gibt es im Skilltree unter Hilfe.</p>')
      document.querySelector('#quota').textContent =
        left + ' von ' + quota(w) + ' Nachrichten frei'
      for (const b of document.querySelectorAll('dialog [data-a^=ask-], dialog form button, dialog form input'))
        b.disabled = !left
      el.scrollTop = el.scrollHeight
    }
    function ask(q) {
      const text = q.trim()
      if (!text || log.length >= quota(w)) return
      let a = glossary.find(([re]) => re.test(text))?.[1] || intro
      if (key === '1-0' && /aufgabe|anfang|fange|schritt/i.test(text))
        a =
          '1. Öffne buchung. Die erste Zeile gehört zu Mira. Suche oben die Überschriften gast, termin und raum.\n2. Schreibe SELECT und die drei Namen, getrennt durch Kommas.\n3. Gib mit FROM buchung an, wo du suchst. Führe das aus. Noch sind alle Tickets zu sehen.\n4. Ergänze WHERE nr = 417, damit nur Miras Zeile bleibt. Teste noch einmal und gib ab.'
      else if (/beispiel|example/i.test(text)) a = t.example + '\n' + t.lesson
      else if (/entwurf|falsch|fehler|warum geht/i.test(text)) {
        a = !draft.trim()
          ? 'Dein Entwurf ist noch leer. ' + t.hint
          : /=\s*null/i.test(draft)
            ? glossary[0][1]
            : /select/i.test(draft) && !/\bfrom\b/i.test(draft)
              ? 'Du hast SELECT geschrieben. Nenne nach FROM noch die Tabelle.'
              : (draft.match(/'/g) || []).length % 2
                ? 'Prüfe die Hochkommas. Eines ist noch offen.'
                : 'Prüfe diesen Punkt in deinem Entwurf: ' +
                  t.hint +
                  ' Teste ihn anschließend mit Ausführen.'
      } else if (/anfang|fange|schritt|aufgabe|tipp/i.test(text))
        a =
          '1. ' +
          t.prompt +
          '\n2. ' +
          (t.tables.length
            ? 'Schau dir zuerst diese Tabelle an: ' + t.tables[0] + '. '
            : '') +
          t.hint +
          '\n3. ' +
          (t.choices
            ? 'Vergleiche die Möglichkeiten.'
            : 'Probiere deinen Entwurf und prüfe das Ergebnis.')
      log.push([text, a])
      if (log.length > 12) log.shift()
      save()
      render()
    }
    const form = document.querySelector('dialog form')
    form.onsubmit = (e) => {
      e.preventDefault()
      ask(form.elements[0].value)
      form.reset()
    }
    topics.forEach(
      (s, i) =>
        (document.querySelector('[data-a=ask-' + i + ']').onclick = () =>
          ask(s)),
    )
    render()
  }
}
