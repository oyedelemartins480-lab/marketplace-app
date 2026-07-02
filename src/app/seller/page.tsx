'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { SellerApi } from '@/services/api/SellerApi';
import { ListingApi } from '@/services/api/ListingApi';
import { Order } from '@/types/order';
import { Listing } from '@/types/listing';
import OrderStatus from '@/components/orders/OrderStatus';

interface Payout {
  id: string;
  amount: number;
  status: string;
  date: string;
}

interface VirtualAccount {
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export default function SellerDashboardPage() {
  const { isLoggedIn, isLoading } = useAuth();
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [virtualAccount, setVirtualAccount] = useState<VirtualAccount | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  // redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.push('/login');
    }
  }, [isLoading, isLoggedIn, router]);

  // fetch dashboard data once logged in
  useEffect(() => {
    if (!isLoggedIn) return;
    Promise.all([
      SellerApi.getOrders(),
      SellerApi.getPayouts(),
      SellerApi.getVirtualAccount(),
      ListingApi.getAll(),
    ])
      .then(([ordersData, payoutsData, accountData, listingsData]) => {
        setOrders(ordersData);
        setPayouts(payoutsData as Payout[]);
        setVirtualAccount(accountData as VirtualAccount);
        setListings(listingsData);
      })
      .finally(() => setDataLoading(false));
  }, [isLoggedIn]);

  if (isLoading || !isLoggedIn || dataLoading) {
    return <div className="max-w-5xl mx-auto px-4 py-12 text-gray-500">Loading...</div>;
  }

  const getListingTitle = (listingId: string) =>
    listings.find((l) => l.id === listingId)?.title ?? 'Unknown listing';

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-bold mb-1">Seller Dashboard</h1>
        <p className="text-gray-500 text-sm">Manage your orders, payouts, and virtual account.</p>
      </div>

      {/* Virtual Account */}
      <section>
        <h2 className="text-lg font-semibold mb-3">Virtual Account</h2>
        {!virtualAccount ? (
          <p className="text-gray-500 text-sm">No virtual account found.</p>
        ) : (
          <div className="border border-gray-200 rounded-xl p-4 bg-white flex flex-col gap-1">
            <p className="text-sm text-gray-500">Bank</p>
            <p className="font-medium">{virtualAccount.bankName}</p>
            <p className="text-sm text-gray-500 mt-2">Account Number</p>
            <p className="font-medium">{virtualAccount.accountNumber}</p>
            <p className="text-sm text-gray-500 mt-2">Account Name</p>
            <p className="font-medium">{virtualAccount.accountName}</p>
          </div>
        )}
      </section>

      {/* Orders */}
      <section>
        <h2 className="text-lg font-semibold mb-3">Orders</h2>
        {orders.length === 0 ? (
          <p className="text-gray-500 text-sm">No orders yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-gray-200 rounded-xl p-4 bg-white flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-medium">{getListingTitle(order.listingId)}</p>
                  <p className="text-sm text-gray-500">
                    &#8358;{order.amount.toLocaleString()}
                  </p>
                </div>
                <OrderStatus status={order.status} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Payouts */}
      <section>
        <h2 className="text-lg font-semibold mb-3">Payout History</h2>
        {payouts.length === 0 ? (
          <p className="text-gray-500 text-sm">No payouts yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {payouts.map((payout) => (
              <div
                key={payout.id}
                className="border border-gray-200 rounded-xl p-4 bg-white flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-medium">&#8358;{payout.amount.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(payout.date).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    payout.status === 'paid'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {payout.status === 'paid' ? 'Paid' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}