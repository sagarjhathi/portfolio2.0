import { expect, test } from '@playwright/test'

test('Esc closes the report preview and focus returns to its button', async ({ page }) => {
  await page.goto('./projects/amazon-java')
  const trigger = page.getByRole('button', { name: 'Preview report' })
  await trigger.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  // focus is on the dialog, not inside the report iframe (keys pressed in a cross-origin iframe never reach the page)
  expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('IFRAME')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

test('a link in the phone menu scrolls to its section', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the menu button only exists on phones')
  await page.goto('./')
  for (const [name, id] of [['Work', 'projects'], ['About', 'about'], ['Contact', 'contact']]) {
    await page.getByRole('button', { name: 'Open navigation menu' }).tap()
    await page.getByRole('dialog').getByRole('link', { name, exact: true }).tap()
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect
      .poll(async () => page.evaluate((s) => Math.round(document.getElementById(s)!.getBoundingClientRect().top), id), { timeout: 4000 })
      .toBeLessThan(260)
    const top = await page.evaluate((s) => document.getElementById(s)!.getBoundingClientRect().top, id)
    expect(top).toBeGreaterThanOrEqual(0)
  }
})
