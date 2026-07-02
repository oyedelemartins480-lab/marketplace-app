import { ApiClient } from './ApiClient';
import { Order } from '@/types/order';
import { CheckoutResponse } from '@/types/api';
import { mockOrders } from '@/mocks/orders';
import { USE_MOCK_DATA } from '@/lib/config';
import { OrderAdapter } from '@/adapters/OrderAdapter';

export const OrderApi = {
  async getById(id: string): Promise<Order | undefined> {
    if (USE_MOCK_DATA) return mockOrders.find((o) => o.id === id);
    const raw = await ApiClient.get<Record<string, unknown>>(`/api/orders/${id}`);
    return OrderAdapter.fromApi(raw);
  },

  async checkout(listingId: string): Promise<CheckoutResponse> {
    if (USE_MOCK_DATA) {
      return { checkoutLink: '#', orderId: 'mock_order_id' };
    }
    return ApiClient.post<CheckoutResponse>('/api/orders/checkout', { listingId });
  },

  async confirmDelivery(orderId: string): Promise<Order> {
    if (USE_MOCK_DATA) {
      const order = mockOrders.find((o) => o.id === orderId);
      if (!order) throw new Error('Order not found');
      return { ...order, status: 'delivered' };
    }
    const raw = await ApiClient.post<Record<string, unknown>>(`/api/orders/${orderId}/confirm-delivery`);
    return OrderAdapter.fromApi(raw);
  },

  async dispute(orderId: string, reason: string): Promise<Order> {
    if (USE_MOCK_DATA) {
      const order = mockOrders.find((o) => o.id === orderId);
      if (!order) throw new Error('Order not found');
      return { ...order, status: 'disputed' };
    }
    const raw = await ApiClient.post<Record<string, unknown>>(`/api/orders/${orderId}/dispute`, { reason });
    return OrderAdapter.fromApi(raw);
  },
};