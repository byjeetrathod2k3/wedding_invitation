import React from 'react';

interface MuhuratSectionHeadingProps {
  subtitle: string;
  heading: string;
}

export const MuhuratSectionHeading: React.FC<MuhuratSectionHeadingProps> = ({
  subtitle,
  heading,
}) => {
  return (
    <header className="muhurat-heading flex flex-col items-center text-center mb-8 sm:mb-11">
      {/* Top Minimal Golden Lotus Crest */}
      <div className="flex items-center justify-center gap-3 w-44 sm:w-56 mb-2.5" aria-hidden="true">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C99B48]/85 muhurat-line-draw" />
        <span className="h-1 w-1 rounded-full bg-[#E8C77B]" />
        <svg viewBox="0 0 48 30" className="w-8 h-5 sm:w-9 sm:h-6 text-[#E8C77B] shrink-0" fill="none">
          <path
            d="M24 3 C27 9, 27 15, 24 21 C21 15, 21 9, 24 3 Z"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <path
            d="M22.5 21 C16 18.5, 12.5 13, 13.5 7.5 C18 9.5, 21 14, 22.5 21 Z"
            fill="currentColor"
            fillOpacity="0.65"
          />
          <path
            d="M25.5 21 C32 18.5, 35.5 13, 34.5 7.5 C30 9.5, 27 14, 25.5 21 Z"
            fill="currentColor"
            fillOpacity="0.65"
          />
          <path
            d="M20.5 22 C13 22.5, 7 19, 4 14 C9.5 13.5, 15 16.5, 20.5 22 Z"
            fill="currentColor"
            fillOpacity="0.48"
          />
          <path
            d="M27.5 22 C35 22.5, 41 19, 44 14 C38.5 13.5, 33 16.5, 27.5 22 Z"
            fill="currentColor"
            fillOpacity="0.48"
          />
          <path d="M16 25 C20 23.2, 28 23.2, 32 25" stroke="#E8C77B" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
        <span className="h-1 w-1 rounded-full bg-[#E8C77B]" />
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C99B48]/85 muhurat-line-draw" />
      </div>

      {/* Subtitle Flanked by Thin Gold Rules */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 mb-2 px-4">
        <span className="h-[1px] w-7 sm:w-12 bg-[#C99B48]/75 muhurat-line-draw" aria-hidden="true" />
        <p className="font-gu-sans text-xs sm:text-sm md:text-[15px] text-[#E8C77B] font-medium tracking-wide">
          {subtitle}
        </p>
        <span className="h-[1px] w-7 sm:w-12 bg-[#C99B48]/75 muhurat-line-draw" aria-hidden="true" />
      </div>

      {/* Main Heading (`શુભ મુહૂર્ત`) */}
      <div className="overflow-hidden py-1">
        <h2 className="muhurat-main-title font-gu-display text-[clamp(2.1rem,4.8vw,3.85rem)] font-bold text-[#FFF3D9] leading-[1.18] drop-shadow-[0_4px_18px_rgba(24,3,6,0.55)]">
          {heading}
        </h2>
      </div>

      {/* Bottom Scrollwork Filigree Divider */}
      <div className="mt-2.5 flex items-center justify-center gap-2.5 w-48 sm:w-64" aria-hidden="true">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C99B48]/80 muhurat-line-draw" />
        <svg viewBox="0 0 64 14" className="w-12 h-3 text-[#E8C77B] shrink-0" fill="none">
          <path
            d="M4 7 H18 C22 7, 25 2, 28 4.5 C31 7, 26 11, 32 7 C38 3, 33 7, 36 9.5 C39 12, 42 7, 46 7 H60"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="32" cy="7" r="1.8" fill="currentColor" />
        </svg>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C99B48]/80 muhurat-line-draw" />
      </div>
    </header>
  );
};
