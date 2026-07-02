import { Order } from '@/types/order';

interface CreateOrderInput {
  listingId: string;
  buyerId: string;
  sellerId: string;
  amount: number;
}

export const OrderFactory = {
  create(input: CreateOrderInput): Order {
    return {
      id: `ord_${Date.now()}`,
      listingId: input.listingId,
      buyerId: input.buyerId,
      sellerId: input.sellerId,
      amount: input.amount,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
  },
};