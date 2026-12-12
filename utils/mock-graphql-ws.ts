typescript
// utils/mock-graphql-ws.ts
import { Page, WebSocketRoute } from '@playwright/test';

export interface MockSubscriptionOptions {
  operationName: string;
  mockData: Record<string, any>;
  delayMs?: number;
}

/**
 * ช่วยดักจับ WebSocket Connection และ Mock สัญญาณ GraphQL Subscription
 */
export async function mockGraphQLSubscription(
  page: Page,
  wsUrlPattern: string | RegExp,
  options: MockSubscriptionOptions
) {
  const { operationName, mockData, delayMs = 100 } = options;

  await page.routeWebSocket(wsUrlPattern, (ws: WebSocketRoute) => {
    // ดักฟังข้อความที่ส่งออกมาจาก Client (Browser)
    ws.onMessage(async (message) => {
      try {
        const payload = JSON.parse(message.toString());

        // 1. ตรวจสอบข้อความประเภท 'subscribe' หรือ 'start' และเช็กว่าตรงกับ operationName ที่ต้องการหรือไม่
        if (
          (payload.type === 'subscribe' || payload.type === 'start') &&
          payload.payload?.operationName === operationName
        ) {
          const subscriptionId = payload.id;

          // หน่วงเวลาเล็กน้อยเพื่อให้จำลองสถานะ Network Real-time
          if (delayMs > 0) {
            await new Promise((resolve) => setTimeout(resolve, delayMs));
          }

          // 2. ส่งสัญญาณ 'next' (หรือ 'data') พร้อม Payload Mock กลับไปให้ Client
          ws.send(
            JSON.stringify({
              id: subscriptionId,
              type: 'next', // มาตรฐาน graphql-ws protocol
              payload: {
                data: mockData,
              },
            })
          );
        }
      } catch (e) {
        // หาก message ไม่ใช่ JSON ให้ปล่อยผ่าน
      }
    });

    // ให้คำขอเชื่อมต่ออื่นๆ ทำงานต่อไปได้ตามปกติ
    ws.connectToServer();
  });
}
