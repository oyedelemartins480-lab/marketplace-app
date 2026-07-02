import { EventBus } from './EventBus';
import { Listing } from '@/types/listing';

export const LISTING_EVENTS = {
  CREATED: 'listing:created',
  REPORTED: 'listing:reported',
} as const;

export const ListingObserver = {
  onCreated(callback: (listing: Listing) => void) {
    return EventBus.subscribe<Listing>(LISTING_EVENTS.CREATED, callback);
  },

  onReported(callback: (listing: Listing) => void) {
    return EventBus.subscribe<Listing>(LISTING_EVENTS.REPORTED, callback);
  },

  emitCreated(listing: Listing) {
    EventBus.publish(LISTING_EVENTS.CREATED, listing);
  },

  emitReported(listing: Listing) {
    EventBus.publish(LISTING_EVENTS.REPORTED, listing);
  },
};