import { expect, test } from '@playwright/test'

test('scroll progress line is present with motion enabled', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByTestId('scroll-progress')).toBeAttached()
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }))
  await expect
    .poll(() => page.getByTestId('scroll-progress').evaluate((el) => (el as HTMLElement).style.transform))
    .not.toBe('scaleX(0)')
})

test('scroll progress line is hidden for reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByTestId('scroll-progress')).toHaveCount(0)
})

test('home sections carry numbered mono labels', async ({ page }) => {
  await page.goto('./')
  await expect(page.locator('#about .eyebrow')).toHaveText('01 / about')
  await expect(page.locator('#contact .eyebrow')).toHaveText('05 / contact')
})

test('route change lands at the top with focus on the page h1', async ({ page }) => {
  await page.goto('./#projects')
  await page.locator('#projects').scrollIntoViewIfNeeded()
  await page.getByRole('link', { name: /details/i }).first().click()
  await expect(page).toHaveURL(/\/projects\//)
  const h1 = page.getByRole('heading', { level: 1 })
  await expect(h1).toBeVisible()
  await expect(h1).toBeFocused()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5)
})

test('Back from a project page restores the home scroll position', async ({ page }) => {
  await page.goto('./')
  await page.evaluate(() => document.getElementById('projects')!.scrollIntoView({ behavior: 'instant' }))
  const before = await page.evaluate(() => window.scrollY)
  expect(before).toBeGreaterThan(500)
  await page.getByRole('link', { name: /details/i }).first().click()
  await expect(page).toHaveURL(/\/projects\//)
  await page.goBack()
  await expect(page.locator('#projects')).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before - 80)
})
