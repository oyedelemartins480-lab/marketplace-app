'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { mockOrders } from '@/mocks/orders';
import { mockListings } from '@/mocks/listings';
import OrderStatus from '@/components/orders/OrderStatus';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import { OrderStatus as OrderStatusType } from '@/types/order';
import { OrderStateResolver } from '@/state/OrderState';
import { OrderObserver } from '@/observers/OrderObserver';
import { ConfirmDeliveryCommand } from '@/commands/ConfirmDeliveryCommand';

export default function OrderDetailPage() {
  const params = useParams();
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [disputeReason, setDisputeReason] = useState('');

  // local copy so we can simulate status changes without a backend yet
  const [order, setOrder] = useState(() =>
    mockOrders.find((o) => o.id === params.id)
  );

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center text-gray-500">
        Order not found.
      </div>
    );
  }

  const listing = mockListings.find((l) => l.id === order.listingId);

  const currentState = OrderStateResolver.getState(order.status);
  const canConfirmDelivery = currentState.canConfirmDelivery;
  const canDispute = currentState.canDispute;

 const handleConfirmDelivery = async () => {
    if (!order) return;
    const command = new ConfirmDeliveryCommand(order.id);
    try {
      const updated = await command.execute();
      setOrder(updated);
    } catch (err) {
      console.error('Confirm delivery failed:', err);
      // fallback for mock mode since OrderApi.confirmDelivery already returns updated data
      setOrder((prev) => (prev ? { ...prev, status: 'delivered' as OrderStatusType } : prev));
    }
  };

  const handleSubmitDispute = () => {
    if (!disputeReason.trim()) return;
    // Phase 11 will wire this to POST /api/orders/:id/dispute
    setOrder((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, status: 'disputed' as OrderStatusType };
      OrderObserver.emitDisputeRaised(updated);
      OrderObserver.emitStatusChanged(updated);
      return updated;
    });
    setShowDisputeModal(false);
    setDisputeReason('');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold mb-1">Order #{order.id}</h1>
        <p className="text-gray-500 text-sm">{listing?.title ?? 'Unknown listing'}</p>
      </div>

      <div className="border border-gray-200 rounded-xl p-5 bg-white flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Status</span>
          <OrderStatus status={order.status} />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Amount</span>
          <span className="font-medium">&#8358;{order.amount.toLocaleString()}</span>
        </div>
        {order.trackingInfo && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Tracking</span>
            <span className="font-medium">{order.trackingInfo}</span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Placed on</span>
          <span className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {order.status === 'disputed' && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg">
          This order is under review. No release date will be shown until its resolved.
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        {canConfirmDelivery && (
          <Button onClick={handleConfirmDelivery} className="flex-1">
            Confirm Delivery
          </Button>
        )}
        {canDispute && (
          <Button variant="secondary" onClick={() => setShowDisputeModal(true)} className="flex-1">
            Raise a Dispute
          </Button>
        )}
      </div>

      <Modal
        isOpen={showDisputeModal}
        onClose={() => setShowDisputeModal(false)}
        title="Raise a Dispute"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-gray-600">
            Tell us what went wrong with this order. This will hold escrow and flag the order for review.
          </p>
          <textarea
            value={disputeReason}
            onChange={(e) => setDisputeReason(e.target.value)}
            placeholder="Describe the issue..."
            className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-black min-h[100px]"
          />
          <Button variant="danger" onClick={handleSubmitDispute}>
            Submit Dispute
          </Button>
        </div>
      </Modal>
    </div>
  );
}