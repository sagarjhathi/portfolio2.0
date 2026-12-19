import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = [
  { name: 'home', path: './' },
  { name: 'project', path: './projects/amazon-playwright' },
]

for (const theme of ['light', 'dark'] as const) {
  for (const p of pages) {
    test(`a11y: ${p.name} (${theme}) has no WCAG A/AA violations`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('theme', t), theme)
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(p.path)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} node(s) - ${v.help} :: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
    })
  }
}
