import Link from 'next/link';
import { ROUTES } from '@/lib/routes';

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center flex flex-col items-center gap-4">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-gray-500">
        We couldn&apos;t find the page you&apos;re looking for.
      </p>
      <Link
        href={ROUTES.listings}
        className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 mt-2"
      >
        Browse Listings
      </Link>
    </div>
  );
}