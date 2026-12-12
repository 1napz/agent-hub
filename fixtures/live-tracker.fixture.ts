typescript
// fixtures/live-tracker.fixture.ts
import { test as base } from '@playwright/test';
import { LiveTrackerPage } from '../pages/LiveTrackerPage';

type LiveTrackerFixtures = {
  liveTrackerPage: LiveTrackerPage;
};

export const test = base.extend<LiveTrackerFixtures>({
  liveTrackerPage: async ({ page }, use) => {
    const liveTrackerPage = new LiveTrackerPage(page);

    // 1. ติดตั้ง WebSocket Interceptor ก่อน
    await liveTrackerPage.setupLiveSubscriptionMocking();

    // 2. ส่งมอบ liveTrackerPage Instance ให้สคริปต์ทดสอบนำไปใช้
    await use(liveTrackerPage);
  },
});

export { expect } from '@playwright/test';
