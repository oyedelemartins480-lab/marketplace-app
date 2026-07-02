import { OrderStatus as OrderStatusType } from '@/types/order';
import { BadgeFactory } from '@/factories/BadgeFactory';

interface OrderStatusProps {
  status: OrderStatusType;
}

export default function OrderStatus({ status }: OrderStatusProps) {
  const badge = BadgeFactory.forOrderStatus(status);

  return (
    <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${badge.className}`}>
      {badge.label}
    </span>
  );
}