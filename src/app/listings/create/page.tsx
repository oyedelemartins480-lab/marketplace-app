'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { ListingApi } from '@/services/api/ListingApi';
import { ListingBuilder } from '@/builders/ListingBuilder';
import { AuthHandler } from '@/chain/AuthHandler';
import { ValidationHandler } from '@/chain/ValidationHandler';
import { ErrorHandler } from '@/chain/ErrorHandler';
import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/common/Toast';

export default function CreateListingPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const { user, isLoggedIn, isLoading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.push('/login');
    }
  }, [authLoading, isLoggedIn, router]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

   const numericPrice = Number(price);

    const authHandler = new AuthHandler();
    const validationHandler = new ValidationHandler();
    const errorHandler = new ErrorHandler();
    authHandler.setNext(validationHandler).setNext(errorHandler);

    const chainResult = authHandler.handle({
      sellerId: user?.id,
      title,
      price: numericPrice,
    });

    if (!chainResult.success) {
      setError(chainResult.error ?? 'Something went wrong.');
      return;
    }

setIsLoading(true);
    try {
      const newListing = new ListingBuilder()
        .setTitle(title)
        .setDescription(description)
        .setPrice(numericPrice)
        .setSellerId(user?.id || 'unknown_seller')
        .build();

      await ListingApi.create(newListing);
      showToast('Listing published!', 'success');
      router.push('/seller');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setError(message);
      showToast(message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading || !isLoggedIn) {
    return <div className="max-w-lg mx-auto px-4 py-12 text-gray-500">Loading...</div>;
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Create a Listing</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Vintage Denim Jacket"
        />

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the item's condition, size, etc."
            className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-black min-h[100px]"
          />
        </div>

        <Input
          label="Price (₦)"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="12500"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button type="submit" isLoading={isLoading} className="w-full mt-2">
          Publish Listing
        </Button>
      </form>
    </div>
  );
}
