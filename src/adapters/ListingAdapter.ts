import { Listing, RiskLevel } from '@/types/listing';
import { ApiResponseAdapter } from './ApiResponseAdapter';

export const ListingAdapter = {
  fromApi(raw: Record<string, unknown>): Listing {
    return {
      id: ApiResponseAdapter.field(raw, ['id'], ''),
      title: ApiResponseAdapter.field(raw, ['title'], 'Untitled listing'),
      description: ApiResponseAdapter.field(raw, ['description'], ''),
      price: ApiResponseAdapter.field(raw, ['price'], 0),
      imageUrl: ApiResponseAdapter.field(raw, ['imageUrl', 'image_url', 'photo_url'], ''),
      sellerId: ApiResponseAdapter.field(raw, ['sellerId', 'seller_id'], ''),
      riskScore: ApiResponseAdapter.field(raw, ['riskScore', 'risk_score'], 0),
      riskLevel: ApiResponseAdapter.field<RiskLevel>(raw, ['riskLevel', 'risk_level'], 'clear'),
      riskExplanation: ApiResponseAdapter.field(
        raw,
        ['riskExplanation', 'risk_explanation'],
        'No explanation provided.'
      ),
      createdAt: ApiResponseAdapter.field(raw, ['createdAt', 'created_at'], new Date().toISOString()),
    };
  },

  fromApiList(rawList: Record<string, unknown>[]): Listing[] {
    return rawList.map((raw) => ListingAdapter.fromApi(raw));
  },
};