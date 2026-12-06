import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('@a11y Dashboard', () => {
  test('dashboard has no critical a11y violations', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');

    const results = await new AxeBuilder({ page })
      // WCAG 2.1 AA + 2.2 AA
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      // ยกเว้นเฉพาะ third-party ที่ควบคุมไม่ได้
      .exclude('[data-third-party="chat-widget"]')
      .analyze();

    // fail เฉพาะ serious + critical
    const critical = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );

    if (critical.length > 0) {
      const summary = critical
        .map(
          (v) =>
            `• [${v.impact?.toUpperCase()}] ${v.id}: ${v.description}\n  Nodes: ${v.nodes.length}\n  Help: ${v.helpUrl}`
        )
        .join('\n\n');

      // แนบ full report ไว้ใน HTML report
      await test.info().attach('axe-violations.json', {
        body: JSON.stringify(critical, null, 2),
        contentType: 'application/json',
      });

      throw new Error(`A11y violations found:\n\n${summary}`);
    }

    // แนบ report ไว้ดูย้อนหลังแม้ผ่าน
    await test.info().attach('axe-full-report.json', {
      body: JSON.stringify(results, null, 2),
      contentType: 'application/json',
    });
  });

  test('keyboard navigation', async ({ page }) => {
    await page.goto('/dashboard');

    // Tab ผ่าน interactive elements ทั้งหมด
    const focused: string[] = [];
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('Tab');
      const el = await page.evaluate(() => {
        const active = document.activeElement;
        return active?.getAttribute('data-testid') ?? active?.tagName ?? '';
      });
      if (el) focused.push(el);
    }

    // ต้อง focus ถึง element สำคัญ
    expect(focused).toContain('nav-logo');
    expect(focused.length).toBeGreaterThan(5);
  });
});