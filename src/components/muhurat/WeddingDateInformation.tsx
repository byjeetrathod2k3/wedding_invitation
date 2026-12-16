import React from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';

interface WeddingDateInformationProps {
  lang: Language;
}

export const WeddingDateInformation: React.FC<WeddingDateInformationProps> = ({ lang }) => {
  const { venue } = weddingConfig;

  return (
    <div className="muhurat-fade-item w-full mt-5 sm:mt-6 flex flex-col items-center md:items-start text-center md:text-left">
      {/* Verified Date, Tithi Timezone & Venue Summary Line */}
      <p className="font-gu-sans text-xs sm:text-sm md:text-[15px] text-[#FFF3D9]/90 leading-relaxed">
        {lang === 'gu'
          ? 'તા. ૨૯-૦૧-૨૦૨૭, પોષ વદ ૮ (શુક્રવાર · સાંજે ૬:૩૦ IST) | સ્થળ : રંગોલી ફાર્મ, કઠવાડા, અમદાવાદ'
          : '29 Jan 2027 · 6:30 PM IST · Rangoli Farm, Kathwada, Ahmedabad'}
      </p>

      {/* Subtle Lotus Divider Between Info Line & Venue Directions Pill */}
      <div
        className="my-3.5 sm:my-4 flex items-center justify-center md:justify-start gap-2.5 w-full max-w-[300px]"
        aria-hidden="true"
      >
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C99B48]/70 to-[#C99B48]" />
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 text-[#E8C77B] shrink-0" fill="currentColor">
          <path d="M12 1.5 C13.8 5, 13.8 8.5, 12 11.5 C10.2 8.5, 10.2 5, 12 1.5 Z" />
          <path d="M10.8 11.5 C7.5 10, 6 7, 6.8 4.2 C9 5.5, 10.2 8, 10.8 11.5 Z" fillOpacity="0.7" />
          <path d="M13.2 11.5 C16.5 10, 18 7, 17.2 4.2 C15 5.5, 13.8 8, 13.2 11.5 Z" fillOpacity="0.7" />
        </svg>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C99B48]/70 to-[#C99B48]" />
      </div>

      {/* Compact Royal Venue Directions CTA */}
      <a
        href={venue.googleMapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          lang === 'gu'
            ? 'રંગોલી ફાર્મ — લગ્ન સ્થળનો માર્ગ Google Maps પર જુઓ'
            : 'Open directions to Rangoli Farm on Google Maps'
        }
        className="group relative overflow-hidden cursor-pointer inline-flex items-center justify-center gap-2 min-h-[44px] px-4.5 py-2 rounded-full bg-gradient-to-b from-[#FFF9EE] to-[#F2DFB8] text-[#5B0A12] border border-[#E5C578] font-gu-sans text-xs sm:text-[13px] font-semibold shadow-[0_6px_18px_rgba(20,2,4,0.34),inset_0_1px_0_rgba(255,255,255,0.9)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(20,2,4,0.44)] focus-visible:outline-2 focus-visible:outline-[#FFF1C6]"
      >
        <span
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/60 to-transparent"
          aria-hidden="true"
        />
        <span className="relative z-10 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#781E25]/10 text-[#781E25] shrink-0">
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
        <span className="relative z-10 whitespace-nowrap">
          {lang === 'gu' ? 'લગ્ન સ્થળ — દિશા નિર્દેશ' : 'Venue Directions'}
        </span>
        <ArrowUpRight
          className="relative z-10 w-3.5 h-3.5 text-[#781E25]/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
          aria-hidden="true"
        />
      </a>
    </div>
  );
};
