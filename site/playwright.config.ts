import { defineConfig, devices } from '@playwright/test'

// الاختبارات تعمل على الموقع المبني (npm run test:e2e يبنيه أولًا)، لأن البحث والصور الثابتة لا توجد إلا فيه.
export default defineConfig({
  testDir: './tests',
  timeout: 120_000,
  expect: { timeout: 30_000 },
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4323',
    ...devices['Desktop Chrome'],
    viewport: { width: 1440, height: 900 },
    trace: 'retain-on-failure'
  },
  webServer: {
    // لا astro preview: يرسل ملفات ‎.gz مضغوطة النقل فتتعطل المكتبة (انظر scripts/static-server.mjs)
    command: 'node ../scripts/static-server.mjs dist 4323',
    url: 'http://127.0.0.1:4323/ar/',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000
  }
})
