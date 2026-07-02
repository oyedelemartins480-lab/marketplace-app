import Link from 'next/link';
import { Listing } from '@/types/listing';
import RiskBadge from './RiskBadge';
import { ROUTES } from '@/lib/routes';

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link
      href={ROUTES.listingDetail(listing.id)}
      className="block border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow bg-white"
    >
      <div className="h-40 bg-gray-100 flex items-center justify-center text-gray-300">
        {listing.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={listing.imageUrl} alt={listing.title} className="w-full h-full object-cover" />
        ) : (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        )}
      </div>

      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 line-clamp-1">{listing.title}</h3>
          <RiskBadge riskLevel={listing.riskLevel} riskExplanation={listing.riskExplanation} />
        </div>

        <p className="text-lg font-bold text-black">
          &#8358;{listing.price.toLocaleString()}
        </p>
      </div>
    </Link>
  );
}