export type RiskLevel = 'clear' | 'caution' | 'suspicious' | 'high_risk';

export interface Listing {
  id: string;
  title: string;
  description?: string;
  price: number;
  imageUrl?: string;
  sellerId: string;
  riskScore: number;       // 0–100, comes pre-calculated from backend
  riskLevel: RiskLevel;
  riskExplanation: string;
  createdAt: string;
}
