import { openTopic, skipTalk, press, answer, solved } from './path-test.mjs'
import { chromium, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import { missions } from './campaign.js'
import { PREMIERE, LAST, ENDING, chapters } from './story.js'

import { board } from './breaks.js'
import assert from 'node:assert/strict'
mkdirSync('.test', { recursive: true })
const browser = process.argv.includes('--firefox')
  ? await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } })
  : await chromium.launch({
      args: ['--mute-audio'],
      executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    })
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
// Firefox can pause during a click after many reloads in a full campaign.
page.setDefaultTimeout(process.argv.includes('--firefox') ? 30000 : 7500)
const errors = []
page.on('pageerror', (err) => errors.push(err.message))
const click = async (a) => {
  await skipTalk(page)
  await page
    .locator('[data-a="' + a + '"]:visible')
    .first()
    .click()
}
const snap = (name) => page.screenshot({ path: '.test/' + name + '.png' })
const saved = () =>
  page.evaluate(() => JSON.parse(localStorage.getItem('nachtschicht-1')))
try {
  await page.goto(pathToFileURL('../Nachtschicht starten.html').href)
  await press(page, 'arcade')
  await click('fun-list-0')
  await click('fun-start-0')
  await snap('lights')
  for (const i of board(0, 0).solution)
    await page.click('[data-square="' + i + '"]')
  await click('fun-scene-0')
  await click('fun-pick-0-1')
  await click('close')
  assert.equal((await saved()).side.film0, 1)
  for (const m of missions) {
    console.log(m.id, m.title)
    await openTopic(page, m.id)
    // A long campaign can stall during the transition into the dialogue.
    await skipTalk(page)
    await page.locator('#quest [data-a=next]').click({ timeout: 30000 })
    assert.equal(await page.innerText('#talk .who b'), 'Kapitel ' + m.chapter)
    await click('accept')
    if (m.id === 85) {
      await click('exam-start')
      await page.fill('#sql', m.steps[0].answer)
      await page.reload()
      assert.equal(await page.inputValue('#sql'), m.steps[0].answer)
      await snap('exam')
      await click('exam-confirm')
      await click('exam-submit')
      await page.waitForSelector('[data-a=exam-start]')
      assert.equal((await saved()).exam.results.filter((x) => !x).length, 1)
      await click('exam-start')
      for (const [j, t] of m.steps.entries()) {
        if (j) await click('exam-task-' + j)
        await page.fill('#sql', t.answer)
      }
      await click('exam-confirm')
      await click('exam-submit')
      await click('exam-finish')
    } else {
      for (const [j, t] of m.steps.entries()) {
        if (t.rehearsal) {
          for (const action of ['help', 'ref', 'teacher'])
            assert.equal(
              await page.locator('[data-a="' + action + '"]:visible').count(),
              0,
            )
          if (t.dtd) assert.ok((await page.innerText('dialog')).includes(t.dtd))
        }
        if (t.trace) {
          for (let k = 1; k < t.trace.length; k++) await click('sim-' + k)
          if (j === 6) await snap('terminals')
        }
        if (m.id === 98 && j === 0) {
          // A wrong letter names the first line to check, the draft stays.
          await answer(page, t, (f) =>
            f === t.form[0] ? f.options.find((o) => o !== f.answer) : f.answer,
          )
          await click('submit')
          await page.waitForSelector('#result .error')
          assert.match(await page.innerText('#result'), /Beginne bei „/)
          await snap('erm')
          assert.match((await saved()).draft['98-0'], /neben Gast: m/)
        }
        if (m.id === 128 && j === 0) {
          await page.fill('#sql', '//film[dauer > 120')
          await click('submit')
          await page.waitForSelector('#result .error')
          assert.match(await page.innerText('#result'), /Schreibweise.*fehlt/)
          const wrong = '//film[dauer >= 120]/titel/text()'
          await page.fill('#sql', wrong)
          await click('submit')
          await page.waitForSelector(
            '#result .error:has-text("Noch nicht gelöst")',
          )
          assert.equal((await saved()).draft['128-0'], wrong)
          await page.fill('#sql', '/katalog/film[120 < dauer]/titel/text()')
          await click('run')
          await page.waitForSelector('#result .ok')
          assert.match(await page.innerText('#result'), /Salz & Meer/)
          await snap('xpath')
        } else if (m.id === 130 && j === 1) {
          await page.fill(
            '#sql',
            'for $r in /plan/saal[termin] order by count($r/termin) descending return ($r/@name,count($r/termin))',
          )
          await click('run')
          await page.waitForSelector('#result .ok')
          assert.match(await page.innerText('#result'), /Aula[\s\S]*Deck/)
          await snap('xquery')
        } else if (m.id === 114 && j === 0) {
          assert.equal(await page.inputValue('#sql'), t.start)
          await click('submit')
          await page.waitForSelector('#result .error')
          assert.match(await page.innerText('#result'), /Anführungszeichen/)
          assert.equal(await page.inputValue('#sql'), t.start)
          await page.fill(
            '#sql',
            t.answer.replace('&amp;', '&#38;').replaceAll('"', "'"),
          )
          await click('run')
          await page.waitForSelector('#result .ok')
          assert.match(await page.innerText('#result'), /Licht & Schatten/)
          await snap('katalog-xml')
        } else if (m.id === 116 && j === 0) {
          await page.fill('#sql', t.answer.replace('film+', 'film*'))
          await click('submit')
          await page.waitForSelector('#result .error')
          assert.match(await page.innerText('#result'), /leere Folge/)
          await snap('katalog-dtd')
          await page.fill('#sql', t.answer.split('\n').reverse().join('\n'))
        } else await answer(page, t)
        if (t.paper) assert.match(await page.innerText('#timer'), /\d+:\d\d/)
        await click('submit')
        if (t.recall) await click('compare')
        await solved(page, m, j)
        if (t.after) {
          await page.click('dialog .previous summary')
          await page.waitForSelector('dialog .previous .erm')
          if (m.id === 104) await snap('paper')
        }
      }
    }
    await skipTalk(page)
    if (m.id === PREMIERE) await snap('premiere')
    if (m.id === LAST) {
      assert.match(
        await page.innerText('dialog'),
        chapters.at(-1) === ENDING
          ? /Akt III abgeschlossen/
          : /Fortsetzung folgt/,
      )
      if (m.id === 121) {
        assert.match(await page.innerText('dialog'), /Sams App/)
        assert.match(
          await page.innerText('dialog'),
          /Markt · Fortsetzung folgt/,
        )
        await page
          .locator('dialog summary', { hasText: 'Letzte Abgabe ansehen' })
          .click()
        assert.match(await page.innerText('dialog'), /Idas Lösung/)
      }
      if (chapters.at(-1) === ENDING) {
        await page
          .locator('dialog summary', { hasText: 'Letzte Abgabe ansehen' })
          .click()
        assert.match(await page.innerText('dialog'), /Idas Lösung/)
      }
      await snap('end')
    }
    if (await page.isVisible('#talk')) await page.keyboard.press('Escape')
    if (await page.locator('dialog[open]').count()) await click('close')
    assert.equal(Object.keys((await saved()).done).length, m.id)
  }
  await page.reload()
  await page.waitForSelector('#quest [data-a="board"]')
  assert.equal(Object.keys((await saved()).done).length, missions.length)
  if (chapters.at(-1) === ENDING) {
    assert.match(await page.innerText('#quest'), /Akt III abgeschlossen/)
    const xp = (await saved()).world.totalXP
    await press(page, 'journal')
    await click('finale')
    assert.match(await page.innerText('dialog'), /Akt III abgeschlossen/)
    await click('close')
    assert.equal((await saved()).world.totalXP, xp)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await snap('mobile')
  assert.deepEqual(errors, [])
  console.log(missions.length + '/' + missions.length + ' browser ok')
} catch (e) {
  console.error(errors, await page.locator('dialog').innerText())
  await snap('error')
  throw e
} finally {
  await browser.close()
}
