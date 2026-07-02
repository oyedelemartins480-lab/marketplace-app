import { OrderStateHandler } from './OrderState';

export const DisputedState: OrderStateHandler = {
  status: 'disputed',
  message: 'Under review',
  canConfirmDelivery: false,
  canDispute: false,
  isFinal: false,
};