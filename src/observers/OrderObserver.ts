import { EventBus } from './EventBus';
import { Order } from '@/types/order';

export const ORDER_EVENTS = {
  STATUS_CHANGED: 'order:status_changed',
  DISPUTE_RAISED: 'order:dispute_raised',
} as const;

export const OrderObserver = {
  onStatusChanged(callback: (order: Order) => void) {
    return EventBus.subscribe<Order>(ORDER_EVENTS.STATUS_CHANGED, callback);
  },

  onDisputeRaised(callback: (order: Order) => void) {
    return EventBus.subscribe<Order>(ORDER_EVENTS.DISPUTE_RAISED, callback);
  },

  emitStatusChanged(order: Order) {
    EventBus.publish(ORDER_EVENTS.STATUS_CHANGED, order);
  },

  emitDisputeRaised(order: Order) {
    EventBus.publish(ORDER_EVENTS.DISPUTE_RAISED, order);
  },
};