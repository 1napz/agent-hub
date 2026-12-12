typescript
// tests/interactive-subscription.spec.ts
import { test, expect } from '../fixtures/subscription-trigger.fixture';

test.describe('การทดสอบ Real-time UI ด้วย Interactive Subscription Trigger', () => {

  test('จำลองการสตรีมเปลี่ยนสถานะออเดอร์แบบ Step-by-Step (PENDING -> PROCESSING -> DELIVERED)', async ({ page, subscriptionTrigger }) => {
    // 1. เปิดหน้าเว็บ Live Tracker (เบราว์เซอร์จะสั่ง Connect WebSocket และเปิด Subscription)
    await page.goto('/orders/live-tracker');

    // 2. Step 1: ยิง Event สถานะ PENDING On-Demand
    await subscriptionTrigger.triggerNext('OnOrderStatusUpdated', {
      orderStatusUpdated: {
        orderId: 'ORD-999',
        status: 'PENDING',
        message: 'ระบบได้รับคำสั่งซื้อเรียบร้อยแล้ว',
      },
    });
    await expect(page.getByTestId('order-status')).toHaveText('PENDING');
    await expect(page.getByTestId('status-message')).toHaveText('ระบบได้รับคำสั่งซื้อเรียบร้อยแล้ว');

    // 3. Step 2: ยิง Event สถานะ PROCESSING On-Demand
    await subscriptionTrigger.triggerNext('OnOrderStatusUpdated', {
      orderStatusUpdated: {
        orderId: 'ORD-999',
        status: 'PROCESSING',
        message: 'คลังสินค้ากำลังจัดเตรียมสินค้า',
      },
    });
    await expect(page.getByTestId('order-status')).toHaveText('PROCESSING');

    // 4. Step 3: ยิง Event สถานะ DELIVERED On-Demand
    await subscriptionTrigger.triggerNext('OnOrderStatusUpdated', {
      orderStatusUpdated: {
        orderId: 'ORD-999',
        status: 'DELIVERED',
        message: 'จัดส่งถึงผู้รับเรียบร้อยแล้ว',
      },
    });
    await expect(page.getByTestId('order-status')).toHaveText('DELIVERED');
  });

  test('สามารถจำลองกรณี GraphQL Subscription ส่ง Error กลับมายัง Client', async ({ page, subscriptionTrigger }) => {
    await page.goto('/orders/live-tracker');

    // จำลองการยิง GraphQL Error On-Demand
    await subscriptionTrigger.triggerError('OnOrderStatusUpdated', [
      { message: 'Unauthorized Subscription Request' },
    ]);

    // ตรวจสอบว่า UI แสดงข้อความ Error Banner
    await expect(page.getByRole('alert')).toContainText('Unauthorized Subscription Request');
  });

});
