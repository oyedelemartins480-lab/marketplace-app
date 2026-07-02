import { Order } from '@/types/order';

export const mockOrders: Order[] = [
  {
    id: 'ord_001',
    listingId: 'lst_001',
    buyerId: 'usr_200',
    sellerId: 'usr_101',
    amount: 12500,
    status: 'in_escrow',
    createdAt: '2026-06-28T10:00:00Z',
  },
  {
    id: 'ord_002',
    listingId: 'lst_002',
    buyerId: 'usr_201',
    sellerId: 'usr_102',
    amount: 380000,
    status: 'dispatched',
    trackingInfo: 'GIG-04492211',
    createdAt: '2026-06-29T12:00:00Z',
  },
];
export const mockPayouts = [
  {
    id: 'pay_001',
    amount: 12500,
    status: 'paid',
    date: '2026-06-29T10:00:00Z',
  },
  {
    id: 'pay_002',
    amount: 380000,
    status: 'pending',
    date: '2026-06-30T15:00:00Z',
  },
];

export const mockVirtualAccount = {
  bankName: 'Nomba MFB',
  accountNumber: '9012345678',
  accountName: 'Truvend Seller - John Doe',
};