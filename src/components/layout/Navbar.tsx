'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { ROUTES } from '@/lib/routes';
import { OrderObserver } from '@/observers/OrderObserver';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const { user, isLoggedIn, isLoading, logout } = useAuth();

  useEffect(() => {
    const unsubscribe = OrderObserver.onStatusChanged((order) => {
      console.log(`[Navbar heard it] Order ${order.id} changed to "${order.status}"`);
    });
    return unsubscribe;
  }, []);

  return (
    <nav className="w-full border-b border-gray-200 bg-white sticky top-0 z-40 text-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href={ROUTES.home} className="text-xl font-bold text-black">
          Truvend
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href={ROUTES.listings} className="text-gray-700 hover:text-black">
            Browse
          </Link>
          <Link href={ROUTES.seller} className="text-gray-700 hover:text-black">
            Sell
          </Link>

          {isLoading ? null : isLoggedIn ? (
            <>
              <span className="text-gray-500 hidden sm:inline">
                {user?.user_metadata?.full_name || user?.email}
              </span>
              <button
                onClick={logout}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link href={ROUTES.login} className="text-gray-700 hover:text-black">
                Login
              </Link>
              <Link
                href={ROUTES.signup}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}