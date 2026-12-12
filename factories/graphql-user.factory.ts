typescript
// factories/graphql-user.factory.ts
import { faker } from '@faker-js/faker';

export interface CreateUserInput {
  firstName: string;
  lastName: string;
  email: string;
  role: 'ADMIN' | 'USER';
}

export class GraphQLUserFactory {
  // ── 1. GRAPHQL MUTATION & QUERY DOCUMENTS ──────────────────────────────────
  static CREATE_USER_MUTATION = `
    mutation CreateUser($`input: CreateUserInput!) {
      createUser(input: `$input) {
        id
        firstName
        lastName
        email
        role
        createdAt
      }
    }
  `;

  static DELETE_USER_MUTATION = `
    mutation DeleteUser($`id: ID!) {
      deleteUser(id: `$id) {
        success
        message
      }
    }
  `;

  // ── 2. MOCK VARIABLES GENERATOR ────────────────────────────────────────────
  static createInput(overrides: Partial<CreateUserInput> = {}): CreateUserInput {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const uniqueTag = faker.string.alphanumeric(6);

    return {
      firstName,
      lastName,
      // Pattern 2: สร้าง Unique Email ป้องกัน Data Collision ระหว่าง Parallel Workers
      email: faker.internet.email({ firstName, lastName, provider: `gql-$`{uniqueTag}.com` }),
      role: 'USER',
      ...overrides,
    };
  }
}
