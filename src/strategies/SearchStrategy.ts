import { Listing } from '@/types/listing';

export type SearchMode = 'title' | 'price_range';

export const SearchStrategy = {
  byTitle(listings: Listing[], query: string): Listing[] {
    const lower = query.trim().toLowerCase();
    if (!lower) return listings;
    return listings.filter((l) => l.title.toLowerCase().includes(lower));
  },

  byPriceRange(listings: Listing[], min: number, max: number): Listing[] {
    return listings.filter((l) => l.price >= min && l.price <= max);
  },
};