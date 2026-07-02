import { OrderStateHandler } from './OrderState';

export const PendingState: OrderStateHandler = {
  status: 'pending',
  message: 'Waiting for payment',
  canConfirmDelivery: false,
  canDispute: false,
  isFinal: false,
};