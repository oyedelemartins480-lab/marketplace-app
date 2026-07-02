import { OrderStateHandler } from './OrderState';

export const EscrowState: OrderStateHandler = {
  status: 'in_escrow',
  message: 'Funds protected until delivery is confirmed',
  canConfirmDelivery: false,
  canDispute: true,
  isFinal: false,
};