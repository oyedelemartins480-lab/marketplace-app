import { RiskLevel } from '@/types/listing';
import { OrderStatus } from '@/types/order';

interface BadgeConfig {
  label: string;
  className: string;
}

export const BadgeFactory = {
  forRiskLevel(riskLevel: RiskLevel): BadgeConfig {
    const configs: Record<RiskLevel, BadgeConfig> = {
      clear: { label: 'Clear', className: 'bg-green-100 text-green-800' },
      caution: { label: 'Caution', className: 'bg-yellow-100 text-yellow-800' },
      suspicious: { label: 'Suspicious', className: 'bg-orange-100 text-orange-800' },
      high_risk: { label: 'High Risk', className: 'bg-red-100 text-red-800' },
    };
    return configs[riskLevel];
  },

  forOrderStatus(status: OrderStatus): BadgeConfig {
    const configs: Record<OrderStatus, BadgeConfig> = {
      pending: { label: 'Waiting for payment', className: 'bg-gray-100 text-gray-700' },
      paid: { label: 'Payment received, seller will ship soon', className: 'bg-blue-100 text-blue-700' },
      in_escrow: { label: 'Funds protected until delivery is confirmed', className: 'bg-purple-100 text-purple-700' },
      dispatched: { label: 'Shipped', className: 'bg-indigo-100 text-indigo-700' },
      delivered: { label: 'Delivered — payment released to seller', className: 'bg-green-100 text-green-700' },
      completed: { label: 'Order closed', className: 'bg-green-100 text-green-800' },
      disputed: { label: 'Under review', className: 'bg-red-100 text-red-700' },
      cancelled: { label: 'Cancelled', className: 'bg-gray-100 text-gray-500' },
    };
    return configs[status];
  },
};