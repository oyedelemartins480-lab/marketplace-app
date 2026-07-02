'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ListingApi } from '@/services/api/ListingApi';
import { Listing } from '@/types/listing';
import RiskBadge from '@/components/listings/RiskBadge';
import RiskModal from '@/components/listings/RiskModal';
import Button from '@/components/common/Button';
import { RiskDisplayStrategy } from '@/strategies/RiskDisplayStrategy';
import { MarketplaceMediator } from '@/mediator/MarketplaceMediator';
import { ReportListingCommand } from '@/commands/ReportListingCommand';
import { useToast } from '@/components/common/Toast';

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  const [showRiskModal, setShowRiskModal] = useState(false);
  const [listing, setListing] = useState<Listing | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (typeof params.id === 'string') {
      ListingApi.getById(params.id)
        .then(setListing)
        .finally(() => setIsLoading(false));
    }
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center text-gray-500">
        Loading...
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center text-gray-500">
        Listing not found.
      </div>
    );
  }
 const riskDisplay = RiskDisplayStrategy.getConfig(listing.riskLevel);
  const handleBuyNow = async () => {
    const result = await MarketplaceMediator.handleBuyNow(listing);
    handleCheckoutResult(result);
  };

  const handleCheckoutResult = (
    result: Awaited<ReturnType<typeof MarketplaceMediator.handleBuyNow>>
  ) => {
    if (result.outcome === 'blocked_by_risk') {
      setShowRiskModal(true);
    } else if (result.outcome === 'checkout_started') {
      if (result.data.checkoutLink && result.data.checkoutLink !== '#') {
        window.location.href = result.data.checkoutLink;
      } else {
        showToast(`Checkout started. Order ID: ${result.data.orderId}`, 'success');
      }
    } else {
      showToast(`Checkout error: ${result.message}`, 'error');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="h-64 bg-gray-100 rounded-xl flex items-center justify-center text-gray-300 mb-6">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      </div>

     <div className="flex items-start justify-between gap-4 mb-2">
        <h1 className="text-2xl font-bold">{listing.title}</h1>
        {riskDisplay.mode !== 'banner' && (
          <RiskBadge riskLevel={listing.riskLevel} riskExplanation={listing.riskExplanation} />
        )}
      </div>

      {riskDisplay.mode === 'banner' && (
        <div className="bg-orange-100 text-orange-800 text-sm font-medium px-4 py-3 rounded-lg mb-4">
          ⚠ {listing.riskExplanation}
        </div>
      )}

      <p className="text-gray-600 mb-4">{listing.description}</p>

      <p className="text-2xl font-bold mb-6">&#8358;{listing.price.toLocaleString()}</p>

      <Button onClick={handleBuyNow} className="w-full sm:w-auto">
        Buy Now
      </Button>

      <RiskModal
        isOpen={showRiskModal}
        riskExplanation={listing.riskExplanation}
      onReport={async () => {
          const command = new ReportListingCommand(listing, 'Flagged as high risk by buyer');
          await command.execute();
          showToast('Report submitted.', 'success');
          setShowRiskModal(false);
        }}
        onGoBack={() => {
          setShowRiskModal(false);
          router.push('/listings');
        }}
        onProceedAnyway={async () => {
          setShowRiskModal(false);
          const result = await MarketplaceMediator.handleProceedAnyway(listing);
          handleCheckoutResult(result);
        }}
      />
    </div>
  );
}
