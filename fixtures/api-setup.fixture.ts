import { test, expect } from '../fixtures/auth-guard.fixture';

test('dashboard survives token expiry', async ({ guardedPage }) => {
  await guardedPage.goto('/dashboard');
  await expect(guardedPage.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  // จำลอง token หมดอายุ – request ถัดไปจะโดน 401 แล้ว auto re-login
  await guardedPage.evaluate(() => document.cookie = 'auth_token=expired; path=/');
  await guardedPage.reload();

  await expect(guardedPage.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});