import { test, expect } from '@playwright/test'

// NOTE: selectors target Agent A's UI by role/text; verify after integration.

test('home loads with title and main heading', async ({ page }) => {
  await page.goto('./')
  await expect(page).toHaveTitle(/Sagar Hathi/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('navigation links to main sections', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'desktop nav only; mobile uses a drawer')
  await page.goto('./')
  const nav = page.getByRole('navigation').first()
  await expect(nav).toBeVisible()
  await nav.getByRole('link', { name: /work/i }).first().click()
  await expect(page).toHaveURL(/#projects/)
})

test('theme toggle switches and persists across reload', async ({ page }) => {
  await page.goto('./')
  const html = page.locator('html')
  const before = await html.evaluate((el) => el.classList.contains('dark'))
  await page.getByRole('button', { name: /theme|dark mode|light mode/i }).first().click()
  await expect.poll(() => html.evaluate((el) => el.classList.contains('dark'))).toBe(!before)
  await page.reload()
  await expect.poll(() => html.evaluate((el) => el.classList.contains('dark'))).toBe(!before)
})

test('command palette opens with Ctrl+K and closes with Escape', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'keyboard shortcut')
  await page.goto('./')
  await expect(page.getByRole('button', { name: /open command palette/i })).toBeVisible()
  await page.keyboard.press('Control+k')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('a project page renders', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('link', { name: /case study|view project|details|amazon/i }).first().click()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page).not.toHaveURL(/^[^#]*\/$/)
})

test('contact form shows a clear state when unconfigured', async ({ page }) => {
  await page.goto('./')
  const form = page.getByRole('button', { name: /send message/i })
  test.skip((await form.count()) === 0, 'contact form not on page')
  await expect(form.first()).toBeDisabled()
  await expect(page.getByRole('status').filter({ hasText: /not configured/i })).toBeVisible()
})
