import { RiskLevel } from '@/types/listing';

export type RiskDisplayMode = 'badge' | 'badge_popover' | 'banner' | 'blocking_modal';

interface RiskDisplayConfig {
  mode: RiskDisplayMode;
  blocksCheckout: boolean;
}

const strategies: Record<RiskLevel, RiskDisplayConfig> = {
  clear: { mode: 'badge', blocksCheckout: false },
  caution: { mode: 'badge_popover', blocksCheckout: false },
  suspicious: { mode: 'banner', blocksCheckout: false },
  high_risk: { mode: 'blocking_modal', blocksCheckout: true },
};

export const RiskDisplayStrategy = {
  getConfig(riskLevel: RiskLevel): RiskDisplayConfig {
    return strategies[riskLevel];
  },
};