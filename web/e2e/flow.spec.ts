import { expect, test } from '@playwright/test'

const cases = [
  { slug: 'amazon-java', ci: 'How an Amazon (Java) test run flows through CI (scrollable)', extra: 'Files of the Amazon (Java) framework (scrollable)' },
  { slug: 'amazon-playwright', ci: 'How an Amazon (Playwright) test run flows through CI (scrollable)', extra: 'Files of the Amazon (Playwright) framework (scrollable)' },
  { slug: 'youtube-java', ci: 'How a YouTube (Java) test run flows through CI (scrollable)', extra: 'Files of the YouTube (Java) framework (scrollable)', extra2: 'How a YouTube (Java) locale gets its verdict (scrollable)' },
  { slug: 'youtube-playwright', ci: 'How a YouTube (Playwright) test run flows through CI (scrollable)', extra: 'Files of the YouTube (Playwright) framework (scrollable)', extra2: 'How a YouTube (Playwright) language gets its result (scrollable)' },
]

for (const c of cases) {
  test(`${c.slug} shows its flowcharts`, async ({ page }) => {
    await page.goto(`./projects/${c.slug}`)
    for (const name of [c.ci, c.extra, c.extra2].filter(Boolean) as string[]) {
      const region = page.getByRole('region', { name })
      await expect(region).toBeVisible()
      await expect(region.getByRole('img')).toBeVisible()
    }
  })
}
