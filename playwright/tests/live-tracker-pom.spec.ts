typescript
// tests/live-tracker-pom.spec.ts
import { test, expect } from '../fixtures/live-tracker.fixture';

test.describe('การทดสอบ Real-time UI แบบ POM ร่วมกับ GraphQL Subscription Mocking', () => {

  test('สามารถรับการอัปเดตสถานะออเดอร์แบบเรียลไทม์และแสดงผลบน UI ได้ถูกต้อง', async ({
    liveTrackerPage,
  }) => {
    // 1. เปิดหน้าเว็บ Live Tracker
    await liveTrackerPage.goto();

    // 2. จำลองสถานะ PENDING ➔ ตรวจสอบ UI และถ่ายภาพ Visual Snapshot
    await liveTrackerPage.simulateStatusUpdate({
      orderId: 'ORD-777',
      status: 'PENDING',
      message: 'ระบบกำลังยืนยันคำสั่งซื้อ',
    });
    await expect(liveTrackerPage.statusBadge).toHaveText('PENDING');
    await expect(liveTrackerPage.statusMessage).toHaveText('ระบบกำลังยืนยันคำสั่งซื้อ');
    await liveTrackerPage.assertVisualSnapshot('pom-step1-pending.png');

    // 3. จำลองสถานะ PROCESSING
    await liveTrackerPage.simulateStatusUpdate({
      orderId: 'ORD-777',
      status: 'PROCESSING',
      message: 'พนักงานกำลังจัดเตรียมสินค้า',
    });
    await expect(liveTrackerPage.statusBadge).toHaveText('PROCESSING');
    await liveTrackerPage.assertVisualSnapshot('pom-step2-processing.png');

    // 4. จำลองสถานะ DELIVERED
    await liveTrackerPage.simulateStatusUpdate({
      orderId: 'ORD-777',
      status: 'DELIVERED',
      message: 'สินค้าถูกจัดส่งเรียบร้อยแล้ว',
    });
    await expect(liveTrackerPage.statusBadge).toHaveText('DELIVERED');
    await liveTrackerPage.assertVisualSnapshot('pom-step3-delivered.png');
  });

  test('แสดงผล Error Banner เมื่อเกิดข้อผิดพลาดจาก GraphQL Subscription', async ({
    liveTrackerPage,
  }) => {
    await liveTrackerPage.goto();

    // จำลองสัญญาณ Error
    await liveTrackerPage.simulateSubscriptionError('Real-time connection timed out');

    // ตรวจสอบการแสดงผล Error บน UI
    await expect(liveTrackerPage.errorBanner).toContainText('Real-time connection timed out');
  });

});
