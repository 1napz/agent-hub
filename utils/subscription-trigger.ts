typescript
// utils/subscription-trigger.ts
import { Page, WebSocketRoute } from '@playwright/test';

interface ActiveSubscription {
  id: string;
  ws: WebSocketRoute;
}

export class SubscriptionTriggerController {
  private activeSubscriptions = new Map<string, ActiveSubscription>();

  /**
   * สั่งเปิดการดักจับ WebSocket Connection และลงทะเบียน Active Subscriptions
   */
  async setup(page: Page, wsUrlPattern: string | RegExp = /\/graphql-ws|\/graphql/) {
    await page.routeWebSocket(wsUrlPattern, (ws: WebSocketRoute) => {
      ws.onMessage((message) => {
        try {
          const payload = JSON.parse(message.toString());

          // ดักฟังข้อความประเภท 'subscribe' หรือ 'start' (มาตรฐาน graphql-ws protocol)
          if (
            (payload.type === 'subscribe' || payload.type === 'start') &&
            payload.payload?.operationName
          ) {
            const operationName = payload.payload.operationName;
            const subscriptionId = payload.id;

            // บันทึก WebSocket Connection และ Subscription ID ไว้รอยิง On-Demand
            this.activeSubscriptions.set(operationName, {
              id: subscriptionId,
              ws,
            });
          }
        } catch (e) {
          // Ignore non-JSON frames
        }
      });

      ws.connectToServer();
    });
  }

  /**
   * ผลักข้อมูล (Push Event Data) ลงไปยังเบราว์เซอร์ On-Demand ตาม operationName
   */
  async triggerNext(operationName: string, mockData: Record<string, any>) {
    const sub = this.activeSubscriptions.get(operationName);
    if (!sub) {
      throw new Error(`ไม่พบ Active Subscription สำหรับ operation: "$`{operationName}"`);
    }

    sub.ws.send(
      JSON.stringify({
        id: sub.id,
        type: 'next', // มาตรฐาน graphql-ws protocol
        payload: {
          data: mockData,
        },
      })
    );
  }

  /**
   * ผลักสัญญาณข้อผิดพลาด (GraphQL Error) ลงไปยัง Subscription
   */
  async triggerError(operationName: string, errors: Array<{ message: string }>) {
    const sub = this.activeSubscriptions.get(operationName);
    if (!sub) {
      throw new Error(`ไม่พบ Active Subscription สำหรับ operation: "`${operationName}"`);
    }

    sub.ws.send(
      JSON.stringify({
        id: sub.id,
        type: 'error',
        payload: errors,
      })
    );
  }

  /**
   * สั่งปิดการสตรีมของ Subscription นั้นๆ (Complete)
   */
  async triggerComplete(operationName: string) {
    const sub = this.activeSubscriptions.get(operationName);
    if (sub) {
      sub.ws.send(
        JSON.stringify({
          id: sub.id,
          type: 'complete',
        })
      );
      this.activeSubscriptions.delete(operationName);
    }
  }
}
