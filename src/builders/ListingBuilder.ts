import { Listing, RiskLevel } from '@/types/listing';

export class ListingBuilder {
  private listing: Partial<Listing> = {
    id: `lst_${Date.now()}`,
    riskScore: 0,
    riskLevel: 'clear' as RiskLevel,
    riskExplanation: 'This listing has not been reviewed yet.',
    createdAt: new Date().toISOString(),
  };

  setTitle(title: string): this {
    this.listing.title = title;
    return this;
  }

  setDescription(description: string): this {
    this.listing.description = description;
    return this;
  }

  setPrice(price: number): this {
    this.listing.price = price;
    return this;
  }

  setImageUrl(imageUrl: string): this {
    this.listing.imageUrl = imageUrl;
    return this;
  }

  setSellerId(sellerId: string): this {
    this.listing.sellerId = sellerId;
    return this;
  }

  build(): Listing {
    if (!this.listing.title || !this.listing.price || !this.listing.sellerId) {
      throw new Error('ListingBuilder: title, price, and sellerId are required.');
    }
    return this.listing as Listing;
  }
}