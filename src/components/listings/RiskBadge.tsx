'use client';

import { useState } from 'react';
import { RiskLevel } from '@/types/listing';

interface RiskBadgeProps {
  riskLevel: RiskLevel;
  riskExplanation: string;
}

const badgeStyles: Record<RiskLevel, string> = {
  clear: 'bg-green-100 text-green-800',
  caution: 'bg-yellow-100 text-yellow-800',
  suspicious: 'bg-orange-100 text-orange-800',
  high_risk: 'bg-red-100 text-red-800',
};

const badgeLabels: Record<RiskLevel, string> = {
  clear: 'Clear',
  caution: 'Caution',
  suspicious: 'Suspicious',
  high_risk: 'High Risk',
};

export default function RiskBadge({ riskLevel, riskExplanation }: RiskBadgeProps) {
  const [showPopover, setShowPopover] = useState(false);

  // suspicious is handled as a banner elsewhere, but badge still needs to render somewhere lists use it
  if (riskLevel === 'caution') {
    return (
      <div className="relative inline-block">
        <button
          onClick={() => setShowPopover((prev) => !prev)}
          className={`text-xs font-semibold px-2 py-1 rounded-full ${badgeStyles[riskLevel]}`}
        >
          {badgeLabels[riskLevel]}
        </button>
        {showPopover && (
          <div className="absolute z-10 top-full mt-2 left-0 w-56 bg-white border border-gray-200 shadow-lg rounded-lg p-3 text-sm text-gray-700">
            {riskExplanation}
          </div>
        )}
      </div>
    );
  }

  return (
    <span
      className={`inline-block text-xs font-semibold px-2 py-1 rounded-full ${badgeStyles[riskLevel]}`}
    >
      {badgeLabels[riskLevel]}
    </span>
  );
}