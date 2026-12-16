import React from 'react';
import { CalendarDays, Download } from 'lucide-react';
import type { Language } from '../../config/weddingConfig';
import {
  buildGoogleCalendarUrl,
  downloadIcsFile,
  getWeddingCalendarEvent,
} from '../../utils/dateUtils';

interface CalendarActionButtonsProps {
  lang: Language;
  align?: 'center' | 'start';
}

/**
 * Reusable functional Google Calendar link and downloadable .ICS invitation actions
 * styled in royal ivory & deep maroon-gold tones with >=44px touch targets.
 */
export const CalendarActionButtons: React.FC<CalendarActionButtonsProps> = ({
  lang,
  align = 'center',
}) => {
  const calendarEvent = getWeddingCalendarEvent(lang);
  const justifyClass =
    align === 'start' ? 'justify-center md:justify-start' : 'justify-center';

  return (
    <div
      className={`flex flex-col xs:flex-row sm:flex-row flex-wrap items-center ${justifyClass} gap-3 sm:gap-4 w-full sm:w-auto`}
    >
      <a
        href={buildGoogleCalendarUrl(calendarEvent)}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative overflow-hidden cursor-pointer inline-flex items-center justify-center gap-2.5 min-h-[44px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-b from-[#FFF9EE] to-[#F3E2BD] text-[#5B0A12] border border-[#E5C578] font-gu-sans text-xs sm:text-sm font-semibold shadow-[0_6px_18px_rgba(20,2,4,0.34),inset_0_1px_0_rgba(255,255,255,0.85)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(20,2,4,0.42)] focus-visible:outline-2 focus-visible:outline-[#FFF1C6]"
      >
        <span
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/55 to-transparent"
          aria-hidden="true"
        />
        <CalendarDays className="relative z-10 w-4 h-4 text-[#8B101A] shrink-0" aria-hidden="true" />
        <span className="relative z-10 whitespace-nowrap">
          {lang === 'gu' ? 'Google કેલેન્ડરમાં ઉમેરો' : 'Add to Google Calendar'}
        </span>
      </a>

      <button
        type="button"
        onClick={() => downloadIcsFile(calendarEvent, 'akash-palak-wedding-2027.ics')}
        className="group relative overflow-hidden cursor-pointer inline-flex items-center justify-center gap-2.5 min-h-[44px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#48070E]/65 text-[#FFF4DE] border border-[#E5C578]/80 font-gu-sans text-xs sm:text-sm font-medium shadow-[0_6px_16px_rgba(16,2,4,0.28)] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:bg-[#780D18]/80 hover:border-[#FFF1C6] focus-visible:outline-2 focus-visible:outline-[#FFF1C6]"
      >
        <span
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#FFF1C6]/20 to-transparent"
          aria-hidden="true"
        />
        <Download className="relative z-10 w-4 h-4 text-[#E5C578] shrink-0" aria-hidden="true" />
        <span className="relative z-10 whitespace-nowrap">
          {lang === 'gu' ? 'ICS ફાઇલ ડાઉનલોડ' : 'Download .ICS File'}
        </span>
      </button>
    </div>
  );
};
