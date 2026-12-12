typescript
// pages/LiveTrackerPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { SubscriptionTriggerController } from '../utils/subscription-trigger';

export interface OrderStatusPayload {
  orderId: string;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED';
  message: string;
}

export class LiveTrackerPage {
  readonly page: Page;
  readonly triggerController: SubscriptionTriggerController;

  // ── UI LOCATORS ────────────────────────────────────────────────────────────
  readonly orderCard: Locator;
  readonly statusBadge: Locator;
  readonly statusMessage: Locator;
  readonly errorBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.triggerController = new SubscriptionTriggerController();

    // กำหนด Locators โดยใช้ Semantic Locators
    this.orderCard = page.getByTestId('live-order-card');
    this.statusBadge = page.getByTestId('order-status-badge');
    this.statusMessage = page.getByTestId('order-status-message');
    this.errorBanner = page.getByRole('alert');
  }

  // ── NAVIGATION METHODS ─────────────────────────────────────────────────────
  async goto() {
    await this.page.goto('/orders/live-tracker');
  }

  // ── WEBSOCKET / SUBSCRIPTION MOCKING HELPERS ──────────────────────────────
  /**
   * ติดตั้ง WebSocket Interceptor ก่อนเปิดหน้าเว็บ
   */
  async setupLiveSubscriptionMocking() {
    await this.triggerController.setup(this.page, /\/graphql-ws|\/graphql/);
  }

  /**
   * สั่ง Push ข้อมูลออเดอร์สถานะใหม่ On-Demand ผ่าน WebSocket
   */
  async simulateStatusUpdate(payload: OrderStatusPayload) {
    await this.triggerController.triggerNext('OnOrderStatusUpdated', {
      orderStatusUpdated: {
        ...payload,
        updatedAt: new Date().toISOString(),
      },
    });
  }

  /**
   * สั่ง Push สัญญาณ GraphQL Error ลงใน Subscription
   */
  async simulateSubscriptionError(errorMessage: string) {
    await this.triggerController.triggerError('OnOrderStatusUpdated', [
      { message: errorMessage },
    ]);
  }

  // ── ASSERTION / VISUAL HELPERS ─────────────────────────────────────────────
  /**
   * ตรวจสอบความถูกต้องของหน้าตา UI ด้วย Visual Snapshot
   */
  async assertVisualSnapshot(snapshotName: string) {
    await this.page.evaluate(() => document.fonts.ready);
    await expect(this.orderCard).toHaveScreenshot(snapshotName, {
      animations: 'disabled',
      maxDiffPixelRatio: 0.01,
    });
  }
}
