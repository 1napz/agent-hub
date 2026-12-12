typescript
// tests/graphql-subscription.spec.ts
import { test, expect } from '@playwright/test';
import { mockGraphQLSubscription } from '../utils/mock-graphql-ws';

test.describe('การทดสอบ Real-time UI ด้วย GraphQL Subscriptions Mocking', () => {

  test('เมื่อมีออเดอร์ใหม่เข้ามาผ่าน Subscription หน้าจอ UI จะอัปเดตสถานะทันที', async ({ page }) => {
    // 1. ตั้งค่า Mock WebSocket ล่วงหน้าก่อนที่เบราว์เซอร์จะสั่ง Connect
    await mockGraphQLSubscription(page, /\/graphql-ws|\/graphql/, {
      operationName: 'OnOrderUpdated',
      mockData: {
        orderUpdated: {
          id: 'ord-1002',
          status: 'SHIPPED',
          updatedAt: new Date().toISOString(),
        },
      },
      delayMs: 300,
    });

    // 2. เปิดหน้าเว็บที่ฟัง Event Subscription อยู่
    await page.goto('/orders/live-tracker');

    // 3. ตรวจสอบการแสดงผลบนหน้าจอว่ารับข้อมูลใหม่จาก WebSocket ไปอัปเดต UI สำเร็จ
    const orderCard = page.getByTestId('order-ord-1002');
    await expect(orderCard).toBeVisible();
    await expect(orderCard.getByTestId('order-status')).toHaveText('SHIPPED');
  });

  test('สามารถจำลองสถานะ WebSocket Disconnect หรือ Connection Error ได้', async ({ page }) => {
    // จำลองการปฏิเสธ หรือปิดการเชื่อมต่อ WebSocket ทันทีเพื่อทดสอบ Reconnect Banner บน UI
    await page.routeWebSocket(/\/graphql/, (ws) => {
      ws.close({ code: 1006, reason: 'Connection Lost' });
    });

    await page.goto('/orders/live-tracker');

    // ยืนยันว่า UI แสดงข้อความแจ้งเตือนเมื่อหลุดการเชื่อมต่อเรียลไทม์
    await expect(page.getByText(/Disconnected from live updates/i)).toBeVisible();
  });

});
