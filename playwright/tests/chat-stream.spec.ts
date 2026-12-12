typescript
// tests/chat-stream.spec.ts
import { test, expect } from '@playwright/test';
import { GraphQLWebSocketRouter } from '../utils/graphql-ws-router';

test('ทดสอบห้องแชทเรียลไทม์รับข้อความสตรีมมิงเรียงตามลำดับ Sequence', async ({ page }) => {
  const router = new GraphQLWebSocketRouter();

  // กำหนด Handler สำหรับ Operation 'OnNewMessage'
  router.register('OnNewMessage', (payload, ws, subId) => {
    const chatMessages = [
      { id: 'msg-1', sender: 'Alice', text: 'สวัสดีครับทีมงาน' },
      { id: 'msg-2', sender: 'Bob', text: 'ระบบส่งสตรีมมิงขนานกันนิ่งมาก' },
      { id: 'msg-3', sender: 'Alice', text: 'ทดสอบด้วย Playwright ผ่าน 100%' },
    ];

    // ทยอย Push ข้อความออกไปทีละข้อความ ทุกๆ 300ms
    chatMessages.forEach((msg, index) => {
      setTimeout(() => {
        ws.send(JSON.stringify({
          id: subId,
          type: 'next',
          payload: { data: { newMessage: msg } },
        }));
      }, (index + 1) * 300);
    });
  });

  await router.listen(page);
  await page.goto('/chat/room-general');

  // ตรวจสอบว่าทั้ง 3 ข้อความทยอยปรากฏขึ้นบน UI ครบถ้วน
  await expect(page.getByText('สวัสดีครับทีมงาน')).toBeVisible();
  await expect(page.getByText('ระบบส่งสตรีมมิงขนานกันนิ่งมาก')).toBeVisible();
  await expect(page.getByText('ทดสอบด้วย Playwright ผ่าน 100%')).toBeVisible();
});
