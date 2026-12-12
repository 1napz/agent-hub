typescript
// tests/ws-resiliency.spec.ts
import { test, expect } from '@playwright/test';

test('ทดสอบพฤติกรรม UI เมื่อสัญญาณ WebSocket หลุด และสั่ง Auto-Reconnect สำเร็จ', async ({ page }) => {
  let connectionCount = 0;

  await page.routeWebSocket(/\/graphql/, (ws) => {
    connectionCount++;

    if (connectionCount === 1) {
      // การเชื่อมต่อรอบแรก: สั่งตัดสายทิ้งทันทีหลังจากเชื่อมต่อได้ 200ms
      setTimeout(() => {
        ws.close({ code: 1006, reason: 'Network Connection Dropped' });
      }, 200);
    } else {
      // การเชื่อมต่อรอบสอง (Auto-Reconnected): สื่อสารและส่งข้อมูลตามปกติ
      ws.onMessage((message) => {
        const json = JSON.parse(message.toString());
        if (json.type === 'subscribe' && json.payload?.operationName === 'OnSystemHealth') {
          ws.send(JSON.stringify({
            id: json.id,
            type: 'next',
            payload: { data: { systemHealth: { status: 'HEALTHY', latency: 15 } } },
          }));
        }
      });
      ws.connectToServer();
    }
  });

  await page.goto('/system/dashboard');

  // 1. ยืนยันว่า UI ขึ้นข้อความแจ้งเตือนกำลังเชื่อมต่อใหม่ระหว่างที่สายแรกหลุด
  await expect(page.getByText(/Reconnecting to live server/i)).toBeVisible();

  // 2. ยืนยันว่าเมื่อการเชื่อมต่อรอบที่สองสำเร็จ UI สลับกลับมาเป็น HEALTHY
  await expect(page.getByTestId('health-badge')).toHaveText('HEALTHY');
  expect(connectionCount).toBeGreaterThanOrEqual(2);
});
