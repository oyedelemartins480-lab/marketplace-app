'use client';

import Modal from '@/components/common/Modal';
import Button from '@/components/common/Button';

interface RiskModalProps {
  isOpen: boolean;
  riskExplanation: string;
  onReport: () => void;
  onGoBack: () => void;
  onProceedAnyway: () => void;
}

export default function RiskModal({
  isOpen,
  riskExplanation,
  onReport,
  onGoBack,
  onProceedAnyway,
}: RiskModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onGoBack} title="⚠ High Risk Listing">
      <div className="flex flex-col gap-4">
        <p className="text-gray-700">{riskExplanation}</p>
        <p className="text-sm text-gray-500">
          This listing has been flagged as high risk. Please review carefully before proceeding.
        </p>

        <div className="flex flex-col gap-2 mt-2">
          <Button variant="danger" onClick={onReport}>
            Report Listing
          </Button>
          <Button variant="secondary" onClick={onGoBack}>
            Go Back
          </Button>
          <Button variant="ghost" onClick={onProceedAnyway}>
            Proceed Anyway
          </Button>
        </div>
      </div>
    </Modal>
  );
}
