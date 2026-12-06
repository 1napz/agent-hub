import { test as base, expect, Page, APIRequestContext } from '@playwright/test';

type AuthGuard = {
  guardedPage: Page;
};

async function relogin(request: APIRequestContext, page: Page) {
  const res = await request.post('/api/auth/logiimport { test, expect } from '../fixtures/auth-guard.fixture';

test('dashboard survives token expiry', async ({ guardedPage }) => {
  await guardedPage.goto('/dashboard');
  await expect(guardedPage.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  // จำลอง token หมดอายุ – request ถัดไปจะโดน 401 แล้ว auto re-login
  await guardedPage.evaluate(() => document.cookie = 'auth_token=expired; path=/');
  await guardedPage.reload();

  await expect(guardedPage.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});n', {
    data: {
      email: process.env.TEST_USER_EMAIL,
      password: process.env.TEST_USER_PASSWORD,
    },
  });
  if (!res.ok()) throw new Error(`Re-login failed: ${res.status()}`);

  const { token } = await res.json();
  await page.context().addCookies([
    {
      name: 'auth_token',
      value: token,
      domain: new URL(page.url() || 'http://localhost').hostname,
      path: '/',
      httpOnly: true,
      secure: false,
      sameSite: 'Lax',
    },
  ]);
}

export const test = base.extend<AuthGuard>({
  guardedPage: async ({ page, request }, use) => {
    let refreshing = false;

    await page.route('**/*', async (route) => {
      const response = await route.fetch();

      // ดักจับ 401 ที่เกิดจาก token หมดอายุ
      if (response.status() === 401 && !refreshing) {
        refreshing = true;
        try {
          await relogin(request, page);
          // retry request เดิม 1 ครั้ง
          const retry = await route.fetch();
          await route.fulfill({ response: retry });
        } catch (err) {
          await route.fulfill({ response });
        } finally {
          refreshing = false;
        }
        return;
      }

      await route.fulfill({ response });
    });

    await use(page);
  },
});

export { expect };