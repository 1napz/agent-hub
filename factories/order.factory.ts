typescript
// factories/order.factory.ts
import { faker } from '@faker-js/faker';

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderData {
  id?: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: Date;
}

export class OrderFactory {
  static create(userId: string, overrides: Partial<OrderData> = {}): OrderData {
    const itemCount = faker.number.int({ min: 1, max: 5 });
    
    // สุ่มสร้างรายการสินค้าคงในออเดอร์
    const items: OrderItem[] = Array.from({ length: itemCount }, () => {
      const unitPrice = parseFloat(faker.commerce.price({ min: 10, max: 500 }));
      const quantity = faker.number.int({ min: 1, max: 3 });
      return {
        productId: faker.string.uuid(),
        productName: faker.commerce.productName(),
        quantity,
        unitPrice,
      };
    });

    const totalAmount = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

    return {
      userId,
      items,
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      status: 'pending',
      createdAt: faker.date.recent({ days: 7 }),
      ...overrides,
    };
  }
}
