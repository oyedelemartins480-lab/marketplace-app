'use client';

import { useEffect, useState } from 'react';
import ListingCard from '@/components/listings/ListingCard';
import { ApiProxy } from '@/proxy/ApiProxy';
import { Listing } from '@/types/listing';
import Loading from '@/components/common/Loading';

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    ApiProxy.getListings()
      .then(setListings)
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Browse Listings</h1>

      {isLoading ? (
        <Loading label="Loading listings..." />
      ) : listings.length === 0 ? (
        <p className="text-gray-500">No listings available right now.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
}