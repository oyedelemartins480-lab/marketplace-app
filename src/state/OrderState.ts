import { OrderStatus } from '@/types/order';
import { PendingState } from './PendingState';
import { PaidState } from './PaidState';
import { EscrowState } from './EscrowState';
import { DeliveredState } from './DeliveredState';
import { DisputedState } from './DisputedState';

export interface OrderStateHandler {
  status: OrderStatus;
  message: string;
  canConfirmDelivery: boolean;
  canDispute: boolean;
  isFinal: boolean;
}

const DispatchedState: OrderStateHandler = {
  status: 'dispatched',
  message: 'Shipped',
  canConfirmDelivery: true,
  canDispute: true,
  isFinal: false,
};

const CompletedState: OrderStateHandler = {
  status: 'completed',
  message: 'Order closed',
  canConfirmDelivery: false,
  canDispute: false,
  isFinal: true,
};

const CancelledState: OrderStateHandler = {
  status: 'cancelled',
  message: 'Cancelled',
  canConfirmDelivery: false,
  canDispute: false,
  isFinal: true,
};

const stateRegistry: Record<OrderStatus, OrderStateHandler> = {
  pending: PendingState,
  paid: PaidState,
  in_escrow: EscrowState,
  dispatched: DispatchedState,
  delivered: DeliveredState,
  completed: CompletedState,
  disputed: DisputedState,
  cancelled: CancelledState,
};

export const OrderStateResolver = {
  getState(status: OrderStatus): OrderStateHandler {
    return stateRegistry[status];
  },
};