import { RiskLevel } from '@/types/listing';
import { RiskDisplayStrategy } from './RiskDisplayStrategy';

type CheckoutAction = 'proceed' | 'show_warning_modal';

export const CheckoutStrategy = {
  getAction(riskLevel: RiskLevel): CheckoutAction {
    const config = RiskDisplayStrategy.getConfig(riskLevel);
    return config.blocksCheckout ? 'show_warning_modal' : 'proceed';
  },
};