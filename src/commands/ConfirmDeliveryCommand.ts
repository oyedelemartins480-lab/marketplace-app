import { OrderApi } from '@/services/api/OrderApi';
import { OrderObserver } from '@/observers/OrderObserver';
import { Order } from '@/types/order';

export class ConfirmDeliveryCommand {
  constructor(private orderId: string) {}

  async execute(): Promise<Order> {
    console.log(`[Command] Confirming delivery for order ${this.orderId}`);
    const updatedOrder = await OrderApi.confirmDelivery(this.orderId);
    OrderObserver.emitStatusChanged(updatedOrder);
    return updatedOrder;
  }
}