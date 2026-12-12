ts
import { defineConfig } from '@playwright/test';

export const sharedConfig = defineConfig({
  testDir: './tests',
  timeout: 60_000,

  expect: {
    timeout: 10_000,
  },
});
