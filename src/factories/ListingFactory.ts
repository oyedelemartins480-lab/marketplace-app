import { Listing, RiskLevel } from '@/types/listing';

interface CreateListingInput {
  title: string;
  description?: string;
  price: number;
  imageUrl?: string;
  sellerId: string;
}

export const ListingFactory = {
  create(input: CreateListingInput): Listing {
    return {
      id: `lst_${Date.now()}`,
      title: input.title,
      description: input.description ?? '',
      price: input.price,
      imageUrl: input.imageUrl ?? '',
      sellerId: input.sellerId,
      riskScore: 0,
      riskLevel: 'clear' as RiskLevel, // new listings start clear until AI Engine scores them
      riskExplanation: 'This listing has not been reviewed yet.',
      createdAt: new Date().toISOString(),
    };
  },
};
