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
    s.world.scene = site
    s.world.energy = 90
    localStorage.setItem('nachtschicht-1', JSON.stringify(s))
    return false
  }, site)
  if (here) return
  await page.reload()
  await page.waitForSelector('#quest [data-a]')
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
    await page.locator('#quest [data-a=board]').click()
    await click('topic-' + (id - 1))
    await click('side-' + (id - 1) + '-' + (k % tasks.length))
    await acceptSide(page)
    const task = tasks[k % tasks.length]
    if (task.trace)
      for (let i = 1; i < task.trace.length; i++) await click('sim-' + i)
    if (task.choices) await page.selectOption('#sql', task.answer)
    else await page.fill('#sql', task.answer)
    await click('submit')
    if (task.recall) await click('compare')
    await page.waitForSelector('#sql', { state: 'detached' })
    assert.match(await page.innerText('dialog'), /Nebenmission geschafft/)
    await click('close')
  }
  await arrive(page, theme(id).site)
  assert.equal(await ready(), 1)
}
