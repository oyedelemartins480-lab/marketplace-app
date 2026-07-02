import { OrderStateHandler } from './OrderState';

export const PaidState: OrderStateHandler = {
  status: 'paid',
  message: 'Payment received, seller will ship soon',
  canConfirmDelivery: false,
  canDispute: true,
  isFinal: false,
};