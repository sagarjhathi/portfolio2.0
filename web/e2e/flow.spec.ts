import { expect, test } from '@playwright/test'

const cases = [
  { slug: 'amazon-java', ci: 'How an Amazon (Java) test run flows through CI', extra: 'Files of the Amazon (Java) framework (scrollable)' },
  { slug: 'amazon-playwright', ci: 'How an Amazon (Playwright) test run flows through CI', extra: 'Files of the Amazon (Playwright) framework (scrollable)' },
  { slug: 'youtube-java', ci: 'How a YouTube (Java) test run flows through CI', extra: 'Files of the YouTube (Java) framework (scrollable)', extra2: 'How a YouTube (Java) locale gets its verdict (scrollable)' },
  { slug: 'youtube-playwright', ci: 'How a YouTube (Playwright) test run flows through CI', extra: 'Files of the YouTube (Playwright) framework (scrollable)', extra2: 'How a YouTube (Playwright) language gets its result (scrollable)' },
]

test('the CI map shows what each kind of run does', async ({ page }) => {
  await page.goto('./projects/amazon-java')
  const map = page.getByRole('region', { name: 'How an Amazon (Java) test run flows through CI' })
  const run = map.getByRole('row', { name: /Run the group’s tests/ })
  await expect(run.getByText('passed')).toHaveCount(3)
  await map.getByRole('button', { name: 'One group fails' }).click()
  await expect(run.getByText('failed')).toHaveCount(1)
  await map.getByRole('button', { name: 'Code does not compile' }).click()
  await expect(run.getByText('skipped')).toHaveCount(3)
})

test('the Playwright CI map has a column per shard', async ({ page }) => {
  await page.goto('./projects/amazon-playwright')
  const map = page.getByRole('region', { name: 'How an Amazon (Playwright) test run flows through CI' })
  const run = map.getByRole('row', { name: /Run the shard’s tests/ })
  await expect(run.getByText('passed')).toHaveCount(4)
  await map.getByRole('button', { name: 'One shard fails' }).click()
  await expect(run.getByText('failed')).toHaveCount(1)
})

test('the YouTube Java CI map shows a lost shard', async ({ page }) => {
  await page.goto('./projects/youtube-java')
  const map = page.getByRole('region', { name: 'How a YouTube (Java) test run flows through CI' })
  const run = map.getByRole('row', { name: /Run the group’s tests/ })
  await expect(run.getByText('passed')).toHaveCount(4)
  await map.getByRole('button', { name: 'A shard is lost' }).click()
  await expect(run.getByText('skipped')).toHaveCount(1)
})

test('the YouTube Playwright CI map shows a lost shard', async ({ page }) => {
  await page.goto('./projects/youtube-playwright')
  const map = page.getByRole('region', { name: 'How a YouTube (Playwright) test run flows through CI' })
  const run = map.getByRole('row', { name: /Run the shard’s tests/ })
  await expect(run.getByText('passed')).toHaveCount(4)
  await map.getByRole('button', { name: 'A shard is lost' }).click()
  await expect(run.getByText('skipped')).toHaveCount(1)
})

for (const c of cases) {
  test(`${c.slug} shows its flowcharts`, async ({ page }) => {
    await page.goto(`./projects/${c.slug}`)
    for (const name of [c.ci, c.extra, c.extra2].filter(Boolean) as string[]) {
      const region = page.getByRole('region', { name })
      await expect(region).toBeVisible()
      // the step-by-step CI map is made of tables and lists; the other diagrams are a single image
      if (name.endsWith('(scrollable)')) await expect(region.getByRole('img')).toBeVisible()
    }
  })
}
