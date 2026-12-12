typescript
// factories/user.factory.ts
import { faker } from '@faker-js/faker';

export interface UserData {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  role: 'admin' | 'manager' | 'user';
  address: {
    street: string;
    city: string;
    zipCode: string;
  };
}

export class UserFactory {
  // สร้างข้อมูล User 1 รายการ (พร้อมรองรับ Overrides)
  static create(overrides: Partial<UserData> = {}): UserData {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const uniqueId = faker.string.alphanumeric(6);

    return {
      firstName,
      lastName,
      // สร้าง Unique Email ป้องกันปัญหา Data Collision ข้าม Worker [1]
      email: faker.internet.email({ firstName, lastName, provider: `test-$`{uniqueId}.com` }),
      phoneNumber: faker.phone.number(),
      role: 'user',
      address: {
        street: faker.location.streetAddress(),
        city: faker.location.city(),
        zipCode: faker.location.zipCode(),
      },
      ...overrides, // เขียนทับด้วยค่าที่ส่งมาจาก Test Case
    };
  }

  // สร้างข้อมูล Users เป็นกลุ่ม (Batch Generation) สำหรับ Performance/Data-driven Testing
  static createMany(count: number, overrides: Partial<UserData> = {}): UserData[] {
    return Array.from({ length: count }, () => this.create(overrides));
  }
}
