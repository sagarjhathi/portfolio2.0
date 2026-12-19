import { defineConfig, devices } from '@playwright/test'

const PORT = process.env.E2E_PORT ?? '4173'
const OUT = process.env.E2E_OUT ?? 'dist'
const ORIGIN = `http://localhost:${PORT}/portfolio2.0/`

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: { baseURL: ORIGIN, trace: 'on-first-retry' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npm run preview -- --port ${PORT} --strictPort --bypass-lock --outDir ${OUT}`,
    url: ORIGIN,
    reuseExistingServer: !process.env.CI,
  },
})
