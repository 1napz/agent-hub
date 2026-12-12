typescript
// utils/graphql-ws-router.ts
import { Page, WebSocketRoute } from '@playwright/test';

type SubscriptionHandler = (payload: any, ws: WebSocketRoute, subId: string) => void;

export class GraphQLWebSocketRouter {
  private handlers = new Map<string, SubscriptionHandler>();

  // ลงทะเบียน Handler ตามชื่อ operationName
  register(operationName: string, handler: SubscriptionHandler) {
    this.handlers.set(operationName, handler);
  }

  async listen(page: Page, wsPattern: string | RegExp = /\/graphql/) {
    await page.routeWebSocket(wsPattern, (ws: WebSocketRoute) => {
      ws.onMessage((message) => {
        try {
          const json = JSON.parse(message.toString());

          // ตรวจจับข้อความชนิด 'subscribe' หรือ 'start' (ตาม graphql-ws protocol)
          if ((json.type === 'subscribe' || json.type === 'start') && json.payload?.operationName) {
            const opName = json.payload.operationName;
            const subId = json.id;
            const handler = this.handlers.get(opName);

            if (handler) {
              handler(json.payload, ws, subId);
            }
          }
        } catch (e) {
          // ข้ามกรณีข้อความไม่ใช่ JSON
        }
      });

      ws.connectToServer();
    });
  }
}
