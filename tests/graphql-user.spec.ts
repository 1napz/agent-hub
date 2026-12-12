typescript
// tests/graphql-user.spec.ts
import { test, expect } from '../fixtures/graphql-data-factory.fixture';

test.describe('การทดสอบระบบร่วมกับ GraphQL Data Factory', () => {

  test('ผู้ใช้ที่ถูกสร้างผ่าน GraphQL Mutation สามารถโหลดหน้าข้อมูลบน UI ได้ถูกต้อง', async ({ page, seededGQLUser }) => {
    // 1. เปิดหน้าเว็บโดยระบุ ID ที่ได้จาก GraphQL Setup
    await page.goto(`/users/$`{seededGQLUser.id}`);

    // 2. ตรวจสอบการแสดงผลบน UI
    await expect(page.getByRole('heading', { name: ``${seededGQLUser.firstName} $`{seededGQLUser.lastName}` })).toBeVisible();
    await expect(page.getByTestId('user-email')).toHaveText(seededGQLUser.email);

    // เมื่อจบเคสนี้ Teardown ของ seededGQLUser จะยิง DeleteUser Mutation ลบข้อมูลออกให้อัตโนมัติ!
  });

  test('สามารถยิง GraphQL Query สอบทานข้อมูลจาก gqlClient ได้โดยตรง', async ({ gqlClient, seededGQLUser }) => {
    const GET_USER_QUERY = `
      query GetUser(`$id: ID!) {
        user(id: $id) {
          id
          email
          role
        }
      }
    `;

    const data = await gqlClient(GET_USER_QUERY, { id: seededGQLUser.id });
    expect(data.user.email).toBe(seededGQLUser.email);
    expect(data.user.role).toBe('USER');
  });

});
