import React from 'react';
import { ExternalLink } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { CalendarActionButtons } from '../shared/CalendarActionButtons';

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

      {/* Subtle Lotus Divider Between Info Line & Action Buttons */}
      <div className="my-3.5 sm:my-4 flex items-center justify-center md:justify-start gap-2.5 w-full max-w-[320px]" aria-hidden="true">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C99B48]/70 to-[#C99B48]" />
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 text-[#E8C77B] shrink-0" fill="currentColor">
          <path d="M12 1.5 C13.8 5, 13.8 8.5, 12 11.5 C10.2 8.5, 10.2 5, 12 1.5 Z" />
          <path d="M10.8 11.5 C7.5 10, 6 7, 6.8 4.2 C9 5.5, 10.2 8, 10.8 11.5 Z" fillOpacity="0.7" />
          <path d="M13.2 11.5 C16.5 10, 18 7, 17.2 4.2 C15 5.5, 13.8 8, 13.2 11.5 Z" fillOpacity="0.7" />
        </svg>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C99B48]/70 to-[#C99B48]" />
      </div>

      {/* Primary Google Calendar & .ICS Download Buttons */}
      <CalendarActionButtons lang={lang} align="start" />

      {/* Unobtrusive Venue Maps Link */}
      <a
        href={venue.googleMapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 min-h-[44px] px-2 text-xs font-gu-sans text-[#E8C77B]/90 hover:text-[#FFF4DE] underline-offset-4 hover:underline transition-colors"
      >
        <span>{lang === 'gu' ? 'Google મેપ પર સ્થળ જુઓ' : 'View Venue on Google Maps'}</span>
        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
};
