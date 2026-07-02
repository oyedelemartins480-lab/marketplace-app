import { OrderApi } from '@/services/api/OrderApi';
import { CheckoutResponse } from '@/types/api';

export class CheckoutCommand {
  constructor(private listingId: string) {}

  async execute(): Promise<CheckoutResponse> {
    console.log(`[Command] Checkout initiated for listing ${this.listingId}`);
    return OrderApi.checkout(this.listingId);
  }
}