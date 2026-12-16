import React from 'react';
import { weddingConfig, type Language } from '../../config/weddingConfig';

interface RoyalCalendarPlaqueProps {
  lang: Language;
}

/**
 * Heritage Gujarati architectural wedding date plaque matching the cusped-arch
 * cream handmade paper aesthetic with live verified wedding date metadata.
 */
export const RoyalCalendarPlaque: React.FC<RoyalCalendarPlaqueProps> = React.memo(({ lang }) => {
  const { mainDayCard, vikramSamvat } = weddingConfig;

  const weekdayOnly =
    lang === 'gu'
      ? mainDayCard.weekday.gu.split('·')[0].trim()
      : mainDayCard.weekday.en.split('·')[0].trim();

  const ceremonyTimeLine =
    lang === 'gu'
      ? mainDayCard.weekday.gu.split('·')[1]?.trim() || 'સાંજે ૬:૩૦ કલાકે'
      : mainDayCard.weekday.en.split('·')[1]?.trim() || '6:30 PM IST (Hasta Melap)';

  return (
    <div
      className="muhurat-plaque relative w-full max-w-[318px] sm:max-w-[336px] lg:max-w-[356px] mx-auto"
      style={{ colorScheme: 'only light', forcedColorAdjust: 'none' }}
    >
      {/* Lightweight zero-blur radial ambient glow behind plaque */}
      <div
        className="pointer-events-none absolute -inset-8 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 68% 64% at 50% 48%, rgba(232, 199, 123, 0.24) 0%, rgba(232, 199, 123, 0) 74%)',
        }}
        aria-hidden="true"
      />

      <div className="relative px-7 pt-10 pb-8 sm:px-9 sm:pt-12 sm:pb-10 text-center text-[#760E19]">
        {/* Mughal/Gujarati Cusped Palace Plaque SVG Surface + Double Gold Rim */}
        <svg
          viewBox="0 0 340 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          style={{ filter: 'drop-shadow(0 20px 38px rgba(18, 2, 4, 0.56))', colorScheme: 'only light' }}
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="plaqueIvoryBg" x1="0" y1="0" x2="0" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFBF0" />
              <stop offset="55%" stopColor="#FFF4DE" />
              <stop offset="100%" stopColor="#F5E5C5" />
            </linearGradient>
            <linearGradient id="plaqueGoldRim" x1="0" y1="0" x2="340" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2D898" />
              <stop offset="45%" stopColor="#C99B48" />
              <stop offset="100%" stopColor="#E8C77B" />
            </linearGradient>
          </defs>
          {/* Outer cusped plaque path */}
          <path
            d="M 170 5 C 194 26, 232 34, 258 58 C 288 64, 326 88, 326 126 L 326 382 C 326 400, 312 414, 294 414 L 46 414 C 28 414, 14 400, 14 382 L 14 126 C 14 88, 52 64, 82 58 C 108 34, 146 26, 170 5 Z"
            fill="url(#plaqueIvoryBg)"
            stroke="url(#plaqueGoldRim)"
            strokeWidth="3.2"
            vectorEffect="non-scaling-stroke"
            className="muhurat-plaque-stroke"
          />
          {/* Inner hairline gold border */}
          <path
            d="M 170 15 C 192 34, 228 42, 252 64 C 280 70, 315 92, 315 127 L 315 379 C 315 393, 304 404, 290 404 L 50 404 C 36 404, 25 393, 25 379 L 25 127 C 25 92, 60 70, 88 64 C 112 42, 148 34, 170 15 Z"
            stroke="#C99B48"
            strokeOpacity="0.65"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Subtle Embossed Shoulder Blush Blossom Vignette */}
        <svg
          viewBox="0 0 36 36"
          className="pointer-events-none absolute top-[18%] left-[12%] w-6 h-6 text-[#C96B70]/75"
          fill="none"
          aria-hidden="true"
        >
          <path d="M18 18 C12 12, 8 15, 10 21 C12 24, 16 22, 18 18 Z" fill="currentColor" fillOpacity="0.55" />
          <path d="M18 18 C14 10, 20 7, 23 12 C24 15, 20 17, 18 18 Z" fill="#C99B48" fillOpacity="0.45" />
          <path d="M18 18 C22 24, 17 29, 13 26 C11 23, 15 20, 18 18 Z" fill="#647A45" fillOpacity="0.6" />
        </svg>
        <svg
          viewBox="0 0 36 36"
          className="pointer-events-none absolute top-[18%] right-[12%] w-6 h-6 -scale-x-100 text-[#C96B70]/75"
          fill="none"
          aria-hidden="true"
        >
          <path d="M18 18 C12 12, 8 15, 10 21 C12 24, 16 22, 18 18 Z" fill="currentColor" fillOpacity="0.55" />
          <path d="M18 18 C14 10, 20 7, 23 12 C24 15, 20 17, 18 18 Z" fill="#C99B48" fillOpacity="0.45" />
          <path d="M18 18 C22 24, 17 29, 13 26 C11 23, 15 20, 18 18 Z" fill="#647A45" fillOpacity="0.6" />
        </svg>

        {/* Plaque Typography & Verified Date Details */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Top Plaque Lotus Ornament */}
          <div className="flex items-center justify-center gap-2 w-28 mb-2" aria-hidden="true">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C99B48]" />
            <svg viewBox="0 0 32 20" className="w-6 h-4 text-[#C99B48]" fill="currentColor">
              <path d="M16 2 C18 6, 18 10, 16 14 C14 10, 14 6, 16 2 Z" />
              <path d="M14.5 14 C10 12, 8 8, 9 4.5 C12 6.5, 14 9.5, 14.5 14 Z" fillOpacity="0.72" />
              <path d="M17.5 14 C22 12, 24 8, 23 4.5 C20 6.5, 18 9.5, 17.5 14 Z" fillOpacity="0.72" />
            </svg>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C99B48]" />
          </div>

          <p className="muhurat-plaque-item font-en-serif text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-semibold text-[#760E19]/85">
            THE WEDDING DAY
          </p>

          <p className="muhurat-plaque-item mt-0.5 font-en-display text-base sm:text-lg font-semibold text-[#C99B48]">
            {mainDayCard.monthEn}
          </p>

          {/* Large Gujarati Wedding Day Numeral (૨૯) */}
          <div className="muhurat-plaque-item my-2 sm:my-3 flex items-center justify-center">
            <span className="font-gu-display text-[4.4rem] sm:text-[5.2rem] font-bold text-[#780D18] leading-none drop-shadow-[0_2px_0_rgba(255,255,255,0.65)]">
              {lang === 'gu' ? mainDayCard.dayNumeralGu : mainDayCard.dayNumeralEn}
            </span>
          </div>

          {/* Heritage Scalloped Pill holding Weekday (શુક્રવાર) */}
          <div className="muhurat-plaque-item inline-flex items-center justify-center rounded-full bg-[#F7E8C9] border border-[#C99B48]/75 px-5 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <span className="font-gu-serif text-sm sm:text-[15px] font-bold text-[#48070E]">
              {weekdayOnly}
            </span>
          </div>

          <p className="muhurat-plaque-item mt-2 font-gu-sans text-xs sm:text-[13px] font-semibold text-[#760E19]">
            {ceremonyTimeLine}
          </p>

          {/* Thin Filigree Divider */}
          <div className="muhurat-plaque-item my-2.5 flex items-center justify-center gap-1.5 w-32" aria-hidden="true">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C99B48]/75" />
            <span className="w-1.5 h-1.5 rotate-45 border border-[#C99B48]" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C99B48]/75" />
          </div>

          {/* Hindu Calendar & Tithi */}
          <p className="muhurat-plaque-item font-gu-serif text-xs sm:text-[13.5px] font-semibold text-[#48070E]">
            <span className="text-[#C99B48] mx-1.5" aria-hidden="true">❈</span>
            {vikramSamvat[lang]}
            <span className="text-[#C99B48] mx-1.5" aria-hidden="true">❈</span>
          </p>

          {/* Compact January 2027 Interactive Date Grid with Hand-Drawn Golden Halo onto 28–29 */}
          <div className="muhurat-plaque-item relative mt-3 w-full max-w-[258px] rounded-xl border border-[#C99B48]/45 bg-[#FFFDF8]/90 px-3 py-2.5 shadow-[inset_0_1px_6px_rgba(197,160,90,0.08)]">
            <div className="grid grid-cols-7 gap-0.5 border-b border-[#C99B48]/25 pb-1.5 mb-1.5 text-[10px] font-gu-sans font-bold text-[#8C6429]">
              {(lang === 'gu'
                ? ['ર', 'સો', 'મં', 'બુ', 'ગુ', 'શુ', 'શ']
                : ['S', 'M', 'T', 'W', 'T', 'F', 'S']
              ).map((d, i) => (
                <span key={i} className="text-center leading-none">
                  {d}
                </span>
              ))}
            </div>

            <div className="relative grid grid-cols-7 gap-y-1 gap-x-0.5 text-[10.5px] font-gu-sans items-center">
              {/* Jan 1, 2027 is Friday -> 5 leading empty cells (Sun-Thu) */}
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={`pad-${i}`} className="w-[24px] h-[24px] mx-auto" aria-hidden="true" />
              ))}
              {Array.from({ length: 31 }, (_, idx) => {
                const day = idx + 1;
                const isPreFestivity = day === 28;
                const isMainWedding = day === 29;
                const guDigits = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
                const label =
                  lang === 'gu'
                    ? String(day)
                        .split('')
                        .map((c) => guDigits[Number(c)] ?? c)
                        .join('')
                    : String(day);

                return (
                  <span
                    key={day}
                    className={`relative z-10 mx-auto inline-flex items-center justify-center w-[24px] h-[24px] rounded-full tabular-nums leading-none transition-colors ${
                      isMainWedding
                        ? 'bg-[#780D18] text-[#FFF4DE] font-bold shadow-[0_3px_10px_rgba(120,13,24,0.36)]'
                        : isPreFestivity
                        ? 'bg-[#C99B48]/24 text-[#780D18] font-bold border border-[#C99B48]/75'
                        : 'text-[#5B3D34]/85'
                    }`}
                  >
                    {label}
                    {isMainWedding && (
                      <>
                        {/* Hand-drawn Champagne Gold Ring Hugging ONLY Cell ૨૯ */}
                        <svg
                          viewBox="0 0 36 36"
                          className="pointer-events-none absolute -inset-[4px] w-[32px] h-[32px] overflow-visible"
                          aria-hidden="true"
                        >
                          <path
                            className="muhurat-calendar-trace"
                            d="M 18 2.5 C 27.5 2.5, 33.5 9, 33.5 18 C 33.5 27.5, 27 33.5, 18 33.5 C 8.5 33.5, 2.5 27, 2.5 18 C 2.5 9.5, 9 3.5, 19.5 3"
                            fill="none"
                            stroke="#C99B48"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                        <svg
                          viewBox="0 0 24 24"
                          className="muhurat-calendar-heart pointer-events-none absolute -top-2 -right-2 w-3.5 h-3.5 drop-shadow-[0_2px_4px_rgba(72,7,14,0.4)]"
                          aria-hidden="true"
                        >
                          <path
                            d="M12 20.5 C5 15, 2 10.5, 4.5 6.8 C6.5 4, 10 4.5, 12 7.5 C14 4.5, 17.5 4, 19.5 6.8 C22 10.5, 19 15, 12 20.5 Z"
                            fill="#A31422"
                            stroke="#FFF4DE"
                            strokeWidth="1.5"
                          />
                        </svg>
                      </>
                    )}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Confirmed Start Date Note */}
          <p className="muhurat-plaque-item mt-2.5 font-gu-sans text-[11px] sm:text-xs text-[#5B3D34]">
            {mainDayCard.festivitiesNote[lang]}
          </p>

          {/* Bottom Plaque Lotus & Botanical Accent */}
          <div className="mt-3 flex items-center justify-center gap-2" aria-hidden="true">
            <svg viewBox="0 0 120 26" className="w-28 h-6 text-[#C99B48]" fill="none">
              <path
                d="M12 18 C22 14, 34 14, 44 18 M76 18 C86 14, 98 14, 108 18"
                stroke="#647A45"
                strokeWidth="1.1"
                strokeLinecap="round"
                opacity="0.75"
              />
              <circle cx="28" cy="14" r="3" fill="#D57B7E" fillOpacity="0.68" />
              <circle cx="92" cy="14" r="3" fill="#D57B7E" fillOpacity="0.68" />
              <path d="M60 3 C63 9, 63 14, 60 19 C57 14, 57 9, 60 3 Z" fill="currentColor" fillOpacity="0.45" stroke="currentColor" strokeWidth="1" />
              <path d="M58 19 C51 17, 48 12, 49 7 C53 9, 56 13, 58 19 Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="0.95" />
              <path d="M62 19 C69 17, 72 12, 71 7 C67 9, 64 13, 62 19 Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="0.95" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
});
RoyalCalendarPlaque.displayName = 'RoyalCalendarPlaque';
