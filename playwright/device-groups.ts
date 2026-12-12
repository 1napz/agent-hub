ts
import { devices } from '@playwright/test';

export const desktopProjects = [
  {
    name: 'chrome-desktop',
    use: { ...devices['Desktop Chrome'] },
  },

  {
    name: 'edge-desktop',
    use: {
      ...devices['Desktop Edge'],
      channel: 'msedge',
    },
  },
];

export const mobileProjects = [
  {
    name: 'iphone',
    use: {
      ...devices['iPhone 15 Pro'],
    },
  },

  {
    name: 'android',
    use: {
      ...devices['Pixel 8'],
    },
  },
];
