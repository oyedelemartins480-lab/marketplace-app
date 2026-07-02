import { SellerApi } from '@/services/api/SellerApi';
import { OrderObserver } from '@/observers/OrderObserver';
import { Order } from '@/types/order';

export class DispatchOrderCommand {
  constructor(private orderId: string, private trackingInfo?: string) {}

  async execute(): Promise<Order> {
    console.log(`[Command] Dispatching order ${this.orderId}`);
    const updatedOrder = await SellerApi.dispatchOrder(this.orderId, this.trackingInfo);
    OrderObserver.emitStatusChanged(updatedOrder);
    return updatedOrder;
  }
}