typescript
// fixtures/coverage.fixture.ts
import { test as base } from '@playwright/test';
import { addCoverageReport } from 'monocart-reporter';

export const test = base.extend<{ autoCoverage: void }>({
  autoCoverage: [
    async ({ page }, use, testInfo) => {
      // 1. เริ่มสั่งดักจับ V8 Coverage ในเบราว์เซอร์ [3]
      await page.coverage.startJSCoverage({ resetOnNavigation: false });

      await use();

      // 2. หยุดรวบรวมข้อมูล Coverage เมื่อจบเคสทดสอบ [3]
      const coverageList = await page.coverage.stopJSCoverage();

      // 3. ส่งมอบข้อมูล Coverage เข้าสู่ monocart-reporter ประมวลผล [3]
      await addCoverageReport(coverageList, testInfo);
    },
    { auto: true }, // รันอัตโนมัติในทุกเคสทดสอบ [3]
  ],
});

export { expect } from '@playwright/test';
