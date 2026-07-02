import { Listing } from '@/types/listing';
import { CheckoutStrategy } from '@/strategies/CheckoutStrategy';
import { CheckoutCommand } from '@/commands/CheckoutCommand';
import { CheckoutResponse } from '@/types/api';

type BuyNowResult =
  | { outcome: 'blocked_by_risk' }
  | { outcome: 'checkout_started'; data: CheckoutResponse }
  | { outcome: 'error'; message: string };

export const MarketplaceMediator = {
  async handleBuyNow(listing: Listing): Promise<BuyNowResult> {
    const action = CheckoutStrategy.getAction(listing.riskLevel);

    if (action === 'show_warning_modal') {
      return { outcome: 'blocked_by_risk' };
    }

    try {
      const command = new CheckoutCommand(listing.id);
      const data = await command.execute();
      return { outcome: 'checkout_started', data };
    } catch (err) {
      return {
        outcome: 'error',
        message: err instanceof Error ? err.message : 'Checkout failed.',
      };
    }
  },

  async handleProceedAnyway(listing: Listing): Promise<BuyNowResult> {
    // buyer already saw the high_risk warning modal and chose to continue
    try {
      const command = new CheckoutCommand(listing.id);
      const data = await command.execute();
      return { outcome: 'checkout_started', data };
    } catch (err) {
      return {
        outcome: 'error',
        message: err instanceof Error ? err.message : 'Checkout failed.',
      };
    }
  },
};