import { DispatchOrderCommand } from '@/commands/DispatchOrderCommand';
import { Order } from '@/types/order';

type DispatchResult =
  | { outcome: 'success'; order: Order }
  | { outcome: 'error'; message: string };

export const SellerMediator = {
  async handleDispatch(orderId: string, trackingInfo?: string): Promise<DispatchResult> {
    try {
      const command = new DispatchOrderCommand(orderId, trackingInfo);
      const order = await command.execute();
      return { outcome: 'success', order };
    } catch (err) {
      return {
        outcome: 'error',
        message: err instanceof Error ? err.message : 'Dispatch failed.',
      };
    }
  },
};