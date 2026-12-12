typescript
// tests/data-driven.spec.ts
import { test, expect } from '../fixtures/data-factory.fixture';

test.describe('การทดสอบระบบด้วย Data Factory และ Unique Test Data', () => {

  test('สามารถแสดงผลข้อมูลผู้ใช้ที่ถูกสร้างล่วงหน้าผ่าน Data Factory ได้ถูกต้องบน UI', async ({ page, seededUser }) => {
    // 1. เข้าถึงหน้าโปรไฟล์ของผู้ใช้ที่ถูกสร้างผ่าน API Setup
    await page.goto(`/users/`${seededUser.id}`);

    // 2. ตรวจสอบข้อมูลบน UI
    await expect(page.getByRole('heading', { name: `$`{seededUser.firstName} `${seededUser.lastName}` })).toBeVisible();
    await expect(page.getByTestId('user-email')).toHaveText(seededUser.email);
  });

  test('ทดสอบการแสดงผลรายการแบบ Pagination เมื่อมีผู้ใช้ในระบบจำนวน 15 รายการ (Batch Data)', async ({ page, seededUserBatch }) => {
    // 1. สั่งสร้าง User จำนวน 15 รายการผ่าน Batch Fixture
    const users = await seededUserBatch(15);
    expect(users.length).toBe(15);

    // 2. เปิดหน้าตารางรายชื่อผู้ใช้งาน
    await page.goto('/admin/users');

    // 3. ตรวจสอบว่าระบบแบ่ง Pagination ถูกต้อง (แสดงผลหน้าละ 10 รายการ)
    const tableRows = page.locator('table.user-list tbody tr');
    await expect(tableRows).toHaveCount(10);
    await expect(page.getByRole('button', { name: 'Next' })).toBeEnabled();
  });

  test('สามารถตรวจสอบยอดรวมของออเดอร์ในหน้าประวัติการซื้อได้ตรงตามจริง', async ({ page, seededUserWithOrder }) => {
    const { user, order } = seededUserWithOrder;

    await page.goto(`/users/$`{user.id}/orders`);

    // ตรวจสอบข้อมูลออเดอร์ที่ถูกผูกไว้ใน DB
    await expect(page.getByTestId(`order-`${order.id}`)).toBeVisible();
    await expect(page.getByTestId('order-total')).toHaveText(`$${order.totalAmount.toFixed(2)}`);
  });

});
