import React from 'react';
import { MapPin } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { LotusOrnamentSvg } from '../family/LotusOrnamentSvg';

interface VenueAddressProps {
  lang: Language;
}

export const VenueAddress: React.FC<VenueAddressProps> = ({ lang }) => {
  const { venue } = weddingConfig;

  return (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
      <div className="inline-flex items-center gap-2.5 mb-2.5">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F4EADB] border border-[#B89452]/75 shadow-xs">
          <MapPin className="w-4 h-4 text-[#781E25]" aria-hidden="true" />
        </span>
        <span className="text-[11px] font-en-serif uppercase tracking-[0.2em] text-[#B89452] font-semibold">
          {venue.badge[lang]}
        </span>
      </div>

      <h3 className="font-gu-display text-[clamp(1.7rem,2.6vw,2.2rem)] font-bold text-[#38271F] leading-snug">
        {venue.name[lang]}
      </h3>

      <p className="mt-1.5 font-gu-serif text-[clamp(1rem,1.35vw,1.15rem)] text-[#38271F] leading-relaxed">
        {venue.address[lang]}
      </p>

      <div className="my-3.5 w-full flex justify-center lg:justify-start">
        <LotusOrnamentSvg size="sm" showFlanks={true} className="w-40 sm:w-48" />
      </div>

      <p className="w-full font-gu-sans text-xs sm:text-[13px] text-[#756456] bg-[#FBF6EB]/85 border border-[#B89452]/35 rounded-lg px-3.5 py-2 leading-relaxed">
        {venue.directionsNote[lang]}
      </p>
    </div>
  );
};
