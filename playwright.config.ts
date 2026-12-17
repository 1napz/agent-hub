import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,

  reporter: [
    ['list'],
    // blob ต้องมีเสมอเมื่อใช้ sharding + merge-reports
    ['blob', { outputDir: 'blob-report' }],
    ...(isCI ? [] : [['html', { open: 'never' }] as const]),
    ['json', { outputFile: 'test-results/results.json' }],
  ],

  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },
expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.02,
      threshold: 0.2,
      animations: 'disabled',
      caret: 'hide',
    },
  },
  projects: [
    { name: 'setup:auth', testMatch: /setup\/.*\.setup\.ts/ },

    // Chromium
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup:auth'],
    },
    // Firefox
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup:auth'],
    },
    // WebKit
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup:auth'],
{
      name: 'visual-chromium-light',
      testDir: './tests/visual',
      use: {
        ...devices['Desktop Chrome'],
        colorScheme: 'light',
        viewport: { width: 1440, height: 900 },
      },
      snapshotPathTemplate:
        '{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
    },
    {
      name: 'visual-chromium-dark',
      testDir: './tests/visual',
      use: {
        ...devices['Desktop Chrome'],
        colorScheme: 'dark',
        viewport: { width: 1440, height: 900 },
      },
      snapshotPathTemplate:
        '{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
    },
    {
      name: 'visual-mobile',
      testDir: './tests/visual',
      use: { ...devices['Pixel 7'] },
      snapshotPathTemplate:
        '{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
    
    },
  ],
});