import { Order, OrderStatus } from '@/types/order';
import { ApiResponseAdapter } from './ApiResponseAdapter';

export const OrderAdapter = {
  fromApi(raw: Record<string, unknown>): Order {
    return {
      id: ApiResponseAdapter.field(raw, ['id'], ''),
      listingId: ApiResponseAdapter.field(raw, ['listingId', 'listing_id'], ''),
      buyerId: ApiResponseAdapter.field(raw, ['buyerId', 'buyer_id'], ''),
      sellerId: ApiResponseAdapter.field(raw, ['sellerId', 'seller_id'], ''),
      amount: ApiResponseAdapter.field(raw, ['amount'], 0),
      status: ApiResponseAdapter.field<OrderStatus>(raw, ['status'], 'pending'),
      trackingInfo: ApiResponseAdapter.field(raw, ['trackingInfo', 'tracking_info'], undefined),
      createdAt: ApiResponseAdapter.field(raw, ['createdAt', 'created_at'], new Date().toISOString()),
    };
  },

  fromApiList(rawList: Record<string, unknown>[]): Order[] {
    return rawList.map((raw) => OrderAdapter.fromApi(raw));
  },
};