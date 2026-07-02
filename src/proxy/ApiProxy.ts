import { ListingApi } from '@/services/api/ListingApi';
import { Listing } from '@/types/listing';

class ApiProxyClass {
  private listingsCache: Listing[] | null = null;
  private cacheTimestamp: number = 0;
  private cacheTtlMs: number = 30_000; // 30 seconds

  async getListings(forceRefresh = false): Promise<Listing[]> {
    const isCacheValid =
      this.listingsCache !== null && Date.now() - this.cacheTimestamp < this.cacheTtlMs;

    if (!forceRefresh && isCacheValid) {
      console.log('[ApiProxy] returning cached listings');
      return this.listingsCache as Listing[];
    }

    console.log('[ApiProxy] cache miss — fetching fresh listings');
    const listings = await ListingApi.getAll();
    this.listingsCache = listings;
    this.cacheTimestamp = Date.now();
    return listings;
  }

  invalidateListingsCache(): void {
    this.listingsCache = null;
  }
}

export const ApiProxy = new ApiProxyClass();