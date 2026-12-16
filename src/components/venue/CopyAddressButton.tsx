import React from 'react';
import { Check, Copy } from 'lucide-react';
import { type Language } from '../../config/weddingConfig';

interface CopyAddressButtonProps {
  lang: Language;
  copied: boolean;
  onClick: () => void;
}

export const CopyAddressButton: React.FC<CopyAddressButtonProps> = ({
  lang,
  copied,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="venue-action-btn cursor-pointer inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-full text-[#781E25] border border-[#B89452]/50 bg-[#FBF6EB]/75 font-gu-sans text-xs font-medium transition-colors hover:bg-[#F4EADB] hover:border-[#B89452] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781E25]"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#687A4C]" aria-hidden="true" />
          <span>{lang === 'gu' ? 'સરનામું કૉપી થયું' : 'Address Copied'}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-[#B89452]" aria-hidden="true" />
          <span>{lang === 'gu' ? 'સરનામું કૉપી કરો' : 'Copy Address'}</span>
        </>
      )}
    </button>
  );
};
