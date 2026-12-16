import React from 'react';
import { Check, Share2 } from 'lucide-react';
import { type Language } from '../../config/weddingConfig';

interface ShareLocationButtonProps {
  lang: Language;
  copied: boolean;
  onClick: () => void;
}

export const ShareLocationButton: React.FC<ShareLocationButtonProps> = ({
  lang,
  copied,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="venue-action-btn cursor-pointer inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#FFF9EF] text-[#38271F] border border-[#B89452] font-gu-sans text-xs sm:text-sm font-medium shadow-xs transition-colors hover:bg-[#F4EADB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781E25]"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-[#687A4C]" aria-hidden="true" />
          <span>{lang === 'gu' ? 'લિંક કૉપી થઈ' : 'Link Copied'}</span>
        </>
      ) : (
        <>
          <Share2 className="w-4 h-4 text-[#781E25]" aria-hidden="true" />
          <span>{lang === 'gu' ? 'સ્થાન શેર કરો' : 'Share Pin'}</span>
        </>
      )}
    </button>
  );
};
