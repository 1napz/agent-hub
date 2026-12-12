ts
import { defineConfig } from '@playwright/test';
import { sharedConfig } from './playwright.shared';

export default defineConfig({
  ...sharedConfig,

  retries: 2,
  workers: 4,

  use: {
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    trace: 'on-first-retry',
  },
});
