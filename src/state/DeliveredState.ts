import { OrderStateHandler } from './OrderState';

export const DeliveredState: OrderStateHandler = {
  status: 'delivered',
  message: 'Delivered — payment released to seller',
  canConfirmDelivery: false,
  canDispute: false,
  isFinal: false,
};