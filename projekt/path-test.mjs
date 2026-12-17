import { sceneOf } from './district.js'
import { sideTasks, theme } from './errands.js'
import assert from 'node:assert/strict'
// There is no fast travel. Tests put the hero at the site and refill the
// energy in the save, then reload, instead of walking across the town.
export async function arrive(page, site, outside = false) {
  if (!outside) site = sceneOf(site)
  const here = await page.evaluate((site) => {
    const s = JSON.parse(localStorage.getItem('nachtschicht-1') || 'null')
    if (!s?.world) return false
    if (s.world.scene === site && s.world.energy >= 10) return true
    // The ten-second autosave can otherwise undo the move before reload.
    window.addEventListener(
      'pagehide',
      () => {
        const latest = JSON.parse(localStorage.getItem('nachtschicht-1'))
        latest.world.scene = site
        latest.world.energy = 90
        localStorage.setItem('nachtschicht-1', JSON.stringify(latest))
      },
      { once: true },
    )
    return false
  }, site)
  if (here) return
  await page.reload()
  await page.waitForSelector('#quest [data-a]')
}
// Opens a window by its action name, as the arcade machine or the Fundbüro
// counter would. Neither is in the settings menu any more.
export function press(page, action) {
  return page.evaluate((a) => {
    const b = document.createElement('button')
    b.dataset.a = a
    b.hidden = true
    document.body.append(b)
    b.click()
    b.remove()
  }, action)
}
// Clicks through the dialogue box until it asks for a choice or closes.
export async function skipTalk(page) {
  for (let i = 0; i < 40; i++) {
    const open = await page.evaluate(() => {
      const t = document.querySelector('#talk')
      if (!t || t.hidden) return 'none'
      return t.querySelector('.choices button') ? 'ask' : 'talk'
    })
    if (open !== 'talk') return
    await page.locator('#talk .talkbox').click({ position: { x: 40, y: 40 } })
  }
}
export async function acceptSide(page) {
  await skipTalk(page)
  assert.equal(await page.locator('#sql').count(), 0)
  await page.locator('#talk [data-choice="0"]').click()
}
// Solves side missions of the previous topic until the next case opens.
// Enter a task's answer: one select per line, a single select or the editor.
export async function answer(page, t, pick = (f) => f.answer) {
  if (t.form)
    for (const [i, f] of t.form.entries())
      await page.selectOption('[data-field="' + i + '"]', pick(f))
  else if (t.choices) await page.selectOption('#sql', t.answer)
  else await page.fill('#sql', t.answer)
}
export async function openTopic(page, id) {
  const click = async (a) => {
    await skipTalk(page)
    await page.locator('dialog [data-a="' + a + '"]').click()
  }
  const ready = () => page.locator('#quest [data-a=next]').count()
  if (id > 1) await arrive(page, theme(id - 1).site)
  for (let k = 0; id > 1 && !(await ready()); k++) {
    assert.ok(k < 8, 'Zu viele Nebenmissionen vor Fall ' + id)
    const tasks = sideTasks(id - 1)
    if (k < tasks.length) {
      await page.locator('#quest [data-a=board]').click()
      await click('topic-' + (id - 1))
    } else {
      // Everything is done once: the food truck serves it again.
      await arrive(page, 1, true)
      await press(page, 'truck')
      await click('again-' + (id - 1))
    }
    await click('side-' + (id - 1) + '-' + (k % tasks.length))
    if (k < tasks.length) await acceptSide(page)
    const task = tasks[k % tasks.length]
    if (task.trace)
      for (let i = 1; i < task.trace.length; i++) await click('sim-' + i)
    await answer(page, task)
    await click('submit')
    if (task.recall) await click('compare')
    await page.waitForSelector('#sql', { state: 'detached' })
    // No window afterwards: the reward rises above the head.
    assert.match(await page.locator('#gain').textContent(), /Münzen/)
    if (await page.isVisible('#talk')) await page.keyboard.press('Escape')
    assert.equal(await page.locator('dialog[open]').count(), 0)
  }
  await arrive(page, theme(id).site)
  assert.equal(await ready(), 1)
}
// After a correct answer the next part opens at once; the last part closes
// the window.
export async function solved(page, m, j) {
  if (j + 1 < m.steps.length)
    await page.waitForSelector(
      'dialog .tag:has-text("Teil ' + (j + 2) + ' von")',
    )
  else await page.waitForSelector('#sql', { state: 'detached' })
}
