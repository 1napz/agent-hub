typescript
// tests/live-tracker-visual.spec.ts
import { test, expect } from '../fixtures/interactive-visual.fixture';

test.describe('การทดสอบ Visual Regression ข้ามสถานะ GraphQL Real-time Subscriptions', () => {

  test('สอบทาน UI Visual Baseline ในทุกๆ ขั้นการเปลี่ยนสถานะ (PENDING -> PROCESSING -> DELIVERED)', async ({
    page,
    subscriptionTrigger,
    assertVisualState,
  }) => {
    // 1. เปิดหน้าเว็บ Live Tracker
    await page.goto('/orders/live-tracker');

    // ─────────────────────────────────────────────────────────────
    // Step 1: สั่ง Push สัญญาณ PENDING
    // ─────────────────────────────────────────────────────────────
    await subscriptionTrigger.triggerNext('OnOrderStatusUpdated', {
      orderStatusUpdated: {
        orderId: 'ORD-888',
        status: 'PENDING',
        message: 'ระบบได้รับคำสั่งซื้อเรียบร้อยแล้ว',
        updatedAt: new Date().toISOString(),
      },
    });

    // ยืนยันข้อความทางฟังก์ชันเบื้องต้น
    await expect(page.getByTestId('order-status')).toHaveText('PENDING');

    // ถ่ายภาพ Visual Baseline ของหน้าตาการ์ดสถานะ PENDING
    await assertVisualState('order-status-step1-pending.png', '[data-testid="order-card-ORD-888"]');

    // ─────────────────────────────────────────────────────────────
    // Step 2: สั่ง Push สัญญาณ PROCESSING
    // ─────────────────────────────────────────────────────────────
    await subscriptionTrigger.triggerNext('OnOrderStatusUpdated', {
      orderStatusUpdated: {
        orderId: 'ORD-888',
        status: 'PROCESSING',
        message: 'คลังสินค้ากำลังจัดเตรียมสินค้าใส่กล่อง',
        updatedAt: new Date().toISOString(),
      },
    });

    await expect(page.getByTestId('order-status')).toHaveText('PROCESSING');

    // ถ่ายภาพ Visual Baseline ของหน้าตาการ์ดสถานะ PROCESSING
    await assertVisualState('order-status-step2-processing.png', '[data-testid="order-card-ORD-888"]');

    // ─────────────────────────────────────────────────────────────
    // Step 3: สั่ง Push สัญญาณ DELIVERED
    // ─────────────────────────────────────────────────────────────
    await subscriptionTrigger.triggerNext('OnOrderStatusUpdated', {
      orderStatusUpdated: {
        orderId: 'ORD-888',
        status: 'DELIVERED',
        message: 'พนักงานจัดส่งถึงจุดหมายเรียบร้อยแล้ว',
        updatedAt: new Date().toISOString(),
      },
    });

    await expect(page.getByTestId('order-status')).toHaveText('DELIVERED');

    // ถ่ายภาพ Visual Baseline ของหน้าตาการ์ดสถานะ DELIVERED
    await assertVisualState('order-status-step3-delivered.png', '[data-testid="order-card-ORD-888"]');
  });

  test('สอบทาน UI Visual Baseline เมื่อเกิดสัญญาณ error จาก GraphQL Subscription', async ({
    page,
    subscriptionTrigger,
    assertVisualState,
  }) => {
    await page.goto('/orders/live-tracker');

    // สั่ง Push สัญญาณ Error
    await subscriptionTrigger.triggerError('OnOrderStatusUpdated', [
      { message: 'Connection Timeout: Subscription lost' },
    ]);

    await expect(page.getByRole('alert')).toBeVisible();

    // ถ่ายภาพ Visual Baseline ของ Alert Banner
    await assertVisualState('order-status-error-alert.png', '[role="alert"]');
  });

});
