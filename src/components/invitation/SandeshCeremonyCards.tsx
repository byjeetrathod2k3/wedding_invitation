import React from 'react';
import { weddingConfig, type Language } from '../../config/weddingConfig';

interface SandeshCeremonyCardsProps {
  lang: Language;
}

export const SandeshCeremonyCards: React.FC<SandeshCeremonyCardsProps> = ({ lang }) => {
  const featuredCeremonies = weddingConfig.ceremonies.filter((c) => c.confirmed);

  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 text-center">
      {featuredCeremonies.map((ceremony) => (
        <article
          key={ceremony.id}
          className="group rounded-2xl border border-[#B89452]/80 bg-gradient-to-b from-[#FFFDF7] to-[#FAF0DA] shadow-[0_12px_28px_rgba(72,7,14,0.09)] overflow-hidden flex flex-col"
        >
          {/* Framed 16:9 Ceremony Still from Reference Film */}
          <div className="relative w-full aspect-[16/9] bg-[#2D050A] overflow-hidden p-1.5 pb-0 bg-gradient-to-b from-[#F5E7C8] to-[#EAD3A6]">
            <div className="relative w-full h-full rounded-t-xl overflow-hidden border border-[#B89452]/75 shadow-[inset_0_1px_8px_rgba(32,5,8,0.28)]">
              <picture>
                <source
                  type="image/webp"
                  srcSet={ceremony.stillSrcSet}
                  sizes="(max-width: 640px) 92vw, 360px"
                />
                <img
                  src={ceremony.stillFallback}
                  alt={ceremony.title[lang]}
                  width={720}
                  height={405}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </picture>
            </div>
          </div>

          {/* Clean Maroon Date & Time Strip */}
          <div className="bg-gradient-to-r from-[#5E0A12] via-[#781E25] to-[#5E0A12] border-y border-[#E5C578]/75 px-3 py-2 text-[#FBF6EB] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[11px] sm:text-xs font-gu-sans font-medium">
            <span>{ceremony.dateLabel[lang]}</span>
            <span className="text-[#E5C578]" aria-hidden="true">·</span>
            <span>{ceremony.timeLabel[lang]}</span>
          </div>

          {/* Ceremony Heading & Description */}
          <div className="px-3.5 sm:px-4 pt-3 pb-4 flex-1 flex flex-col items-center">
            <div className="flex items-center justify-center gap-2">
              <svg viewBox="0 0 22 10" className="w-4 h-2 text-[#C5A05A]" fill="none" aria-hidden="true">
                <path d="M21 5 C15 5, 13 1.5, 8 2.5 C4 3.5, 2 7.5, 6 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#8B101A]">
                {ceremony.title[lang]}
              </h4>
              <svg viewBox="0 0 22 10" className="w-4 h-2 text-[#C5A05A] -scale-x-100" fill="none" aria-hidden="true">
                <path d="M21 5 C15 5, 13 1.5, 8 2.5 C4 3.5, 2 7.5, 6 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>

            <p className="mt-2 font-gu-serif text-xs sm:text-[13.5px] text-[#35231C] leading-relaxed">
              {ceremony.description[lang]}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
};
