ts
import { defineConfig } from '@playwright/test';
import { sharedConfig } from './playwright.shared';

export default defineConfig({
  ...sharedConfig,

  retries: 0,

  use: {
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
});
