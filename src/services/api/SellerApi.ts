import { ApiClient } from './ApiClient';
import { Order } from '@/types/order';
import { mockOrders, mockPayouts, mockVirtualAccount } from '@/mocks/orders';
import { USE_MOCK_DATA } from '@/lib/config';
import { withLogging } from '@/decorators/LoggingDecorator';
import { withRetry } from '@/decorators/RetryDecorator';

export const SellerApi = {
  async getOrders(): Promise<Order[]> {
    if (USE_MOCK_DATA) return mockOrders;
    return ApiClient.get<Order[]>('/api/seller/orders');
  },

  async getPayouts() {
    if (USE_MOCK_DATA) return mockPayouts;
    return ApiClient.get('/api/seller/payouts');
  },

  getVirtualAccount: withLogging(
    'SellerApi.getVirtualAccount',
    withRetry(async () => {
      if (USE_MOCK_DATA) return mockVirtualAccount;
      return ApiClient.get('/api/seller/virtual-account');
    })
  ),
  async dispatchOrder(orderId: string, trackingInfo?: string): Promise<Order> {
    if (USE_MOCK_DATA) {
      const order = mockOrders.find((o) => o.id === orderId);
      if (!order) throw new Error('Order not found');
      return { ...order, status: 'dispatched', trackingInfo };
    }
    return ApiClient.post<Order>(`/api/seller/orders/${orderId}/dispatch`, { trackingInfo });
  },
};