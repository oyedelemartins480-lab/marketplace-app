import { ApiClient } from './ApiClient';
import { Listing } from '@/types/listing';
import { mockListings } from '@/mocks/listings';
import { USE_MOCK_DATA } from '@/lib/config';
import { ListingAdapter } from '@/adapters/ListingAdapter';

export const ListingApi = {
  async getAll(): Promise<Listing[]> {
    if (USE_MOCK_DATA) return mockListings;
    const raw = await ApiClient.get<Record<string, unknown>[]>('/api/listings');
    return ListingAdapter.fromApiList(raw);
  },

  async getById(id: string): Promise<Listing | undefined> {
    if (USE_MOCK_DATA) return mockListings.find((l) => l.id === id);
    const raw = await ApiClient.get<Record<string, unknown>>(`/api/listings/${id}`);
    return ListingAdapter.fromApi(raw);
  },

  async create(payload: Partial<Listing>): Promise<Listing> {
    if (USE_MOCK_DATA) {
      throw new Error('Cannot create listings in mock mode.');
    }
    const raw = await ApiClient.post<Record<string, unknown>>('/api/listings', payload);
    return ListingAdapter.fromApi(raw);
  },

  async update(id: string, payload: Partial<Listing>): Promise<Listing> {
    if (USE_MOCK_DATA) {
      throw new Error('Cannot update listings in mock mode.');
    }
    const raw = await ApiClient.put<Record<string, unknown>>(`/api/listings/${id}`, payload);
    return ListingAdapter.fromApi(raw);
  },

  async delete(id: string): Promise<void> {
    if (USE_MOCK_DATA) {
      throw new Error('Cannot delete listings in mock mode.');
    }
    return ApiClient.delete<void>(`/api/listings/${id}`);
  },
};