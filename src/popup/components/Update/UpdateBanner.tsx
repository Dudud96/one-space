import React from 'react';
import { Sparkles, ArrowRight, X } from 'lucide-react';
import './UpdateBanner.css';

interface UpdateBannerProps {
  version: string;
  onOpenDetails: () => void;
  onDismiss: () => void;
}

export const UpdateBanner: React.FC<UpdateBannerProps> = ({
  version,
  onOpenDetails,
  onDismiss,
}) => {
  return (
    <div className="update-banner fade-in">
      <div className="update-banner__content" onClick={onOpenDetails}>
        <div className="update-banner__pill">
          <Sparkles size={12} strokeWidth={2.4} />
          <span>Update v{version}</span>
        </div>
        <p className="update-banner__text">
          Pembaruan ONE SPACE tersedia. <strong>Klik untuk pasang</strong>
        </p>
        <div className="update-banner__action">
          <span>Lihat</span>
          <ArrowRight size={12} strokeWidth={2.2} />
        </div>
      </div>

      <button
        className="update-banner__close"
        onClick={(e) => {
          e.stopPropagation();
          onDismiss();
        }}
        title="Tutup banner ini"
        aria-label="Tutup"
      >
        <X size={13} strokeWidth={2.2} />
      </button>
    </div>
  );
};
