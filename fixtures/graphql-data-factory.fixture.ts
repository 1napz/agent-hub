typescript
// fixtures/graphql-data-factory.fixture.ts
import { test as base, APIRequestContext, expect } from '@playwright/test';
import { GraphQLUserFactory, CreateUserInput } from '../factories/graphql-user.factory';

export interface GraphQLUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

type GraphQLFixtures = {
  // Client ช่วยยิง GraphQL Operations
  gqlClient: (query: string, variables?: Record<string, any>) => Promise<any>;
  // Fixture สร้าง User เดี่ยว + Auto Cleanup
  seededGQLUser: GraphQLUser;
};

export const test = base.extend<GraphQLFixtures>({
  // 1. Helper Fixture สำหรับส่ง GraphQL Requests
  gqlClient: async ({ request }, use) => {
    const sendGraphQL = async (query: string, variables: Record<string, any> = {}) => {
      const response = await request.post('/graphql', {
        data: {
          query,
          variables,
        },
        headers: {
          'Content-Type': 'application/json',
        },
      });

      expect(response.ok()).toBeTruthy();
      const body = await response.json();

      // ตรวจสอบว่าไม่มี GraphQL Errors ส่งกลับมา
      if (body.errors) {
        throw new Error(`GraphQL Error: `${JSON.stringify(body.errors, null, 2)}`);
      }

      return body.data;
    };

    await use(sendGraphQL);
  },

  // 2. Single GraphQL User Fixture + Teardown
  seededGQLUser: async ({ gqlClient }, use) => {
    const userInput = GraphQLUserFactory.createInput();

    // [SETUP]: ยิง GraphQL Mutation สร้างข้อมูลผู้ใช้
    const data = await gqlClient(GraphQLUserFactory.CREATE_USER_MUTATION, {
      input: userInput,
    });
    const createdUser: GraphQLUser = data.createUser;

    // [USE]: ส่งมอบออบเจกต์ User ให้ UI/API Test นำไปใช้
    await use(createdUser);

    // [TEARDOWN]: ยิง Mutation ลบข้อมูลทิ้งผ่าน API หลังจบเคส (แม้ Test ล้มเหลว)
    if (createdUser?.id) {
      await gqlClient(GraphQLUserFactory.DELETE_USER_MUTATION, {
        id: createdUser.id,
      });
    }
  },
});

export { expect } from '@playwright/test';
