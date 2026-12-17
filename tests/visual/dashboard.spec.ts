import { test, expect } from '@playwright/test';

const DYNAMIC = [
  '.timestamp',
  '.user-avatar',
  '[data-testid="random-id"]',
];

test.describe('Dashboard visual', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
  });

  test('main layout', async ({ page }) => {
    await expect(page).toHaveScreenshot('dashboard-main.png', {
      fullPage: true,
      mask: DYNAMIC.map((s) => page.locator(s)),
    });
  });

  test('sidebar collapsed', async ({ page }) => {
    await page.getByTestId('sidebar-toggle').click();
    await expect(page.getByTestId('sidebar')).toHaveScreenshot('sidebar-collapsed.png');
  });
});