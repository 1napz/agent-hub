typescript
// fixtures/subscription-trigger.fixture.ts
import { test as base } from '@playwright/test';
import { SubscriptionTriggerController } from '../utils/subscription-trigger';

type SubscriptionFixtures = {
  subscriptionTrigger: SubscriptionTriggerController;
};

export const test = base.extend<SubscriptionFixtures>({
  subscriptionTrigger: async ({ page }, use) => {
    const trigger = new SubscriptionTriggerController();
    await trigger.setup(page); // ติดตั้ง WebSocket Interceptor ก่อนเปิดหน้าเว็บ
    await use(trigger);
  },
});

export { expect } from '@playwright/test';
