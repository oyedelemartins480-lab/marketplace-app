import { ListingObserver } from '@/observers/ListingObserver';
import { Listing } from '@/types/listing';

export class ReportListingCommand {
  constructor(private listing: Listing, private reason?: string) {}

  async execute(): Promise<void> {
    console.log(`[Command] Reporting listing ${this.listing.id}`, this.reason ?? '(no reason given)');
    // Phase 17 will wire this to a real backend report endpoint once it exists
    ListingObserver.emitReported(this.listing);
  }
}