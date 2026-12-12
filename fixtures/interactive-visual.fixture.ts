typescript
// fixtures/interactive-visual.fixture.ts
import { test as base, expect, Page } from '@playwright/test';
import { SubscriptionTriggerController } from '../utils/subscription-trigger';

type InteractiveVisualFixtures = {
  subscriptionTrigger: SubscriptionTriggerController;
  assertVisualState: (screenshotName: string, elementSelector?: string) => Promise<void>;
};

export const test = base.extend<InteractiveVisualFixtures>({
  subscriptionTrigger: async ({ page }, use) => {
    const trigger = new SubscriptionTriggerController();
    await trigger.setup(page);
    await use(trigger);
  },

  // Helper Fixture สำหรับการตรึงสภาวะ UI และถ่ายภาพเปรียบเทียบ
  assertVisualState: async ({ page }, use) => {
    const assertVisualState = async (screenshotName: string, elementSelector?: string) => {
      // 1. รอให้ Web Fonts โหลดสมบูรณ์ก่อนถ่ายภาพ
      await page.evaluate(() => document.fonts.ready);

      // 2. กำหนดเป้าหมายการถ่ายภาพ (ระดับ Element หรือทั้ง Viewport)
      const target = elementSelector ? page.locator(elementSelector) : page;

      // 3. เปรียบเทียบภาพ Snapshot พร้อมกำหนดเกณฑ์ควบคุม Animation และ Masking
      await expect(target).toHaveScreenshot(screenshotName, {
        animations: 'disabled',
        maxDiffPixelRatio: 0.01,
        threshold: 0.2,
        mask: [
          page.locator('.live-timestamp'),
          page.locator('.user-avatar-badge'),
        ],
      });
    };

    await use(assertVisualState);
  },
});

export { expect } from '@playwright/test';
