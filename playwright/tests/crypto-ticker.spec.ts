typescript
// tests/crypto-ticker.spec.ts
import { test, expect } from '@playwright/test';

test('ทดสอบสตรีมราคาคริปโตเรียลไทม์และการสลับสี Ticker บน UI', async ({ page }) => {
  await page.routeWebSocket(/\/graphql/, (ws) => {
    ws.onMessage((message) => {
      const json = JSON.parse(message.toString());

      if (json.type === 'subscribe' && json.payload?.operationName === 'OnPriceTick') {
        const subId = json.id;

        // Push 1: ราคาสูงขึ้น ➔ ควรเรนเดอร์สีเขียว
        ws.send(JSON.stringify({
          id: subId,
          type: 'next',
          payload: { data: { priceTick: { symbol: 'BTCUSDT', price: 95500.00, changePercent: '+5.2' } } },
        }));

        // Push 2: ราคาปรับลง ➔ ควรเรนเดอร์สีแดง (ส่งตามหลัง 400ms)
        setTimeout(() => {
          ws.send(JSON.stringify({
            id: subId,
            type: 'next',
            payload: { data: { priceTick: { symbol: 'BTCUSDT', price: 92100.00, changePercent: '-3.5' } } },
          }));
        }, 400);
      }
    });

    ws.connectToServer();
  });

  await page.goto('/markets/crypto');

  const tickerCard = page.getByTestId('ticker-BTCUSDT');

  // 1. ตรวจสอบสภาวะแรก: ราคาขึ้น + สีเขียว
  await expect(tickerCard.getByTestId('price')).toHaveText('$`95,500.00');
  await expect(tickerCard).toHaveClass(/badge-green/);

  // 2. ตรวจสอบสภาวะถัดมา: ราคาลง + สีแดง
  await expect(tickerCard.getByTestId('price')).toHaveText('`$92,100.00');
  await expect(tickerCard).toHaveClass(/badge-red/);
});
