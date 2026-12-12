typescript
// fixtures/data-factory.fixture.ts
import { test as base, APIRequestContext } from '@playwright/test';
import { UserFactory, UserData } from '../factories/user.factory';
import { OrderFactory, OrderData } from '../factories/order.factory';

export interface CreatedUserResponse extends UserData {
  id: string;
}

export interface CreatedOrderResponse extends OrderData {
  id: string;
}

type DataFactoryFixtures = {
  // Fixture สำหรับสร้าง User เดียว + Auto Cleanup
  seededUser: CreatedUserResponse;
  // Fixture สำหรับสร้าง Batch Users ปริมาณมาก + Auto Cleanup
  seededUserBatch: (count: number) => Promise<CreatedUserResponse[]>;
  // Fixture สำหรับสร้าง User พร้อม Order ตั้งต้น
  seededUserWithOrder: { user: CreatedUserResponse; order: CreatedOrderResponse };
};

export const test = base.extend<DataFactoryFixtures>({
  // 1. Single User Fixture
  seededUser: async ({ request }, use) => {
    const mockUser = UserFactory.create();

    // [SETUP]: สร้าง User ลงในระบบผ่าน API [2]
    const response = await request.post('/api/users', { data: mockUser });
    const createdUser: CreatedUserResponse = await response.json();

    // [USE]: ส่งมอบข้อมูลให้ UI/API Spec นำไปใช้ [3]
    await use(createdUser);

    // [TEARDOWN]: ล้างข้อมูลทิ้งผ่าน API เสมอ แม้การทดสอบจะ Failed [2, 3]
    if (createdUser.id) {
      await request.delete(`/api/users/`${createdUser.id}`);
    }
  },

  // 2. Batch Users Fixture (สำหรับ Performance / Pagination Test)
  seededUserBatch: async ({ request }, use) => {
    const createdUserIds: string[] = [];

    const createBatch = async (count: number): Promise<CreatedUserResponse[]> => {
      const mockUsers = UserFactory.createMany(count);
      const createdUsers: CreatedUserResponse[] = [];

      for (const userData of mockUsers) {
        const res = await request.post('/api/users', { data: userData });
        const user: CreatedUserResponse = await res.json();
        createdUsers.push(user);
        createdUserIds.push(user.id);
      }
      return createdUsers;
    };

    await use(createBatch);

    // [TEARDOWN BATCH]: ลบข้อมูลขยะที่ถูกสร้างขึ้นทั้งหมดออก
    for (const id of createdUserIds) {
      await request.delete(`/api/users/$`{id}`);
    }
  },

  // 3. Relational Data Fixture (User + Order)
  seededUserWithOrder: async ({ request }, use) => {
    // สร้าง User ก่อน
    const mockUser = UserFactory.create();
    const userRes = await request.post('/api/users', { data: mockUser });
    const user: CreatedUserResponse = await userRes.json();

    // สร้าง Order ที่ผูกกับ User ID ดังกล่าว
    const mockOrder = OrderFactory.create(user.id);
    const orderRes = await request.post('/api/orders', { data: mockOrder });
    const order: CreatedOrderResponse = await orderRes.json();

    await use({ user, order });

    // [TEARDOWN]: ลบ Order และ User ตามลำดับ
    if (order.id) await request.delete(`/api/orders/`${order.id}`);
    if (user.id) await request.delete(`/api/users/$`{user.id}`);
  },
});

export { expect } from '@playwright/test';
