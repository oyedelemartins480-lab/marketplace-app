import { Order, OrderStatus } from '@/types/order';

export class OrderBuilder {
  private order: Partial<Order> = {
    id: `ord_${Date.now()}`,
    status: 'pending' as OrderStatus,
    createdAt: new Date().toISOString(),
  };

  setListingId(listingId: string): this {
    this.order.listingId = listingId;
    return this;
  }

  setBuyerId(buyerId: string): this {
    this.order.buyerId = buyerId;
    return this;
  }

  setSellerId(sellerId: string): this {
    this.order.sellerId = sellerId;
    return this;
  }

  setAmount(amount: number): this {
    this.order.amount = amount;
    return this;
  }

  setStatus(status: OrderStatus): this {
    this.order.status = status;
    return this;
  }

  setTrackingInfo(trackingInfo: string): this {
    this.order.trackingInfo = trackingInfo;
    return this;
  }

  build(): Order {
    if (!this.order.listingId || !this.order.buyerId || !this.order.sellerId || !this.order.amount) {
      throw new Error('OrderBuilder: listingId, buyerId, sellerId, and amount are required.');
    }
    return this.order as Order;
  }
}