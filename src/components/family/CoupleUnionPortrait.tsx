import React from 'react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { LotusOrnamentSvg } from './LotusOrnamentSvg';
import { CoupleNameLockup } from '../shared/WeddingAmpersand';

interface CoupleUnionPortraitProps {
  lang: Language;
  enableMotion?: boolean;
}

export const CoupleUnionPortrait: React.FC<CoupleUnionPortraitProps> = ({
  lang,
  enableMotion = true,
}) => {
  const { couple, families } = weddingConfig;

  return (
    <div className="relative flex flex-col items-center text-center">
      {/* Circular heritage frame + symmetrical lower botanical sprays */}
      <div className="relative inline-flex items-center justify-center family-portrait-wrap">
        {/* Left jasmine floral cluster hugging the outer lower arc */}
        <div
          className={`pointer-events-none select-none absolute -bottom-2 -left-12 sm:-left-14 md:-left-16 w-[78px] sm:w-[92px] md:w-[106px] z-20 ${
            enableMotion ? 'animate-toran-sway origin-right' : ''
          }`}
          aria-hidden="true"
        >
          <picture>
            <source srcSet="/assets/ornaments/couple-jasmine-sprig.webp" type="image/webp" />
            <img
              src="/assets/ornaments/couple-jasmine-sprig.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-auto drop-shadow-[0_6px_12px_rgba(56,39,31,0.18)]"
            />
          </picture>
        </div>

        {/* Right mirrored jasmine floral cluster */}
        <div
          className="pointer-events-none select-none absolute -bottom-2 -right-12 sm:-right-14 md:-right-16 w-[78px] sm:w-[92px] md:w-[106px] z-20 -scale-x-100"
          aria-hidden="true"
        >
          <div className={enableMotion ? 'animate-toran-sway origin-right' : ''}>
            <picture>
              <source srcSet="/assets/ornaments/couple-jasmine-sprig.webp" type="image/webp" />
              <img
                src="/assets/ornaments/couple-jasmine-sprig.webp"
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-auto drop-shadow-[0_6px_12px_rgba(56,39,31,0.18)]"
              />
            </picture>
          </div>
        </div>

        {/* Scalloped heritage circular frame around couple portrait */}
        <div className="relative w-[120px] h-[120px] sm:w-[136px] sm:h-[136px] md:w-[152px] md:h-[152px] lg:w-[160px] lg:h-[160px] flex items-center justify-center">
          {/* Outer scalloped antique-gold halo SVG */}
          <svg
            viewBox="0 0 240 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] z-10"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="coupleRingGold" x1="20" y1="20" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D9BF8A" />
                <stop offset="45%" stopColor="#B89452" />
                <stop offset="100%" stopColor="#8E6C34" />
              </linearGradient>
            </defs>
            {/* Outer scalloped floral petals path around circle */}
            <circle
              cx="120"
              cy="120"
              r="112"
              stroke="url(#coupleRingGold)"
              strokeWidth="1.2"
              strokeDasharray="8 6"
              strokeOpacity="0.65"
            />
            <circle
              cx="120"
              cy="120"
              r="105"
              stroke="url(#coupleRingGold)"
              strokeWidth="2.4"
            />
            <circle
              cx="120"
              cy="120"
              r="100.5"
              stroke="#FBF6EB"
              strokeWidth="1.4"
            />
            {/* Cardinal small antique gold bindu accents */}
            <circle cx="120" cy="8" r="2.2" fill="#B89452" />
            <circle cx="120" cy="232" r="2.2" fill="#B89452" />
            <circle cx="8" cy="120" r="2.2" fill="#B89452" />
            <circle cx="232" cy="120" r="2.2" fill="#B89452" />
          </svg>

          {/* Clipped genuine couple portrait */}
          <div className="family-portrait-mask relative w-full h-full rounded-full overflow-hidden border-[3px] border-[#B89452]/80 bg-[#F4EADB] shadow-[0_14px_34px_rgba(56,39,31,0.18)]">
            <picture>
              <source
                srcSet={`${couple.couplePhoto.webpSmall} 480w, ${couple.couplePhoto.webp} 840w`}
                sizes="(max-width: 640px) 150px, 210px"
                type="image/webp"
              />
              <img
                src={couple.couplePhoto.fallback}
                alt={couple.couplePhoto.alt[lang]}
                width={840}
                height={965}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </picture>
            {/* Subtle warm inner edge vignette matching ivory paper */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                boxShadow: 'inset 0 0 18px rgba(56, 39, 31, 0.16)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Couple Names flanked by antique gold hairlines */}
      <div className="family-couple-copy mt-3 sm:mt-3.5 flex items-center justify-center gap-3 sm:gap-5 w-full max-w-md px-4">
        <span className="h-[1px] flex-1 max-w-[68px] sm:max-w-[92px] bg-gradient-to-r from-transparent to-[#B89452]" />
        <h3 className="font-gu-display text-[clamp(1.38rem,2.3vw,1.9rem)] font-bold text-[#781E25] tracking-normal whitespace-nowrap">
          <CoupleNameLockup
            groom={couple.groomShort[lang]}
            bride={couple.brideShort[lang]}
            tone="on-ivory"
          />
        </h3>
        <span className="h-[1px] flex-1 max-w-[68px] sm:max-w-[92px] bg-gradient-to-l from-transparent to-[#B89452]" />
      </div>

      {/* Elders welcome blessing */}
      <p className="family-couple-copy mt-1 sm:mt-1.5 max-w-2xl px-2 font-gu-serif text-[clamp(0.95rem,1.35vw,1.12rem)] text-[#38271F] leading-[1.55]">
        {families.eldersWelcome[lang]}
      </p>

      {/* Diamond heritage separator */}
      <LotusOrnamentSvg
        variant="diamond"
        size="sm"
        showFlanks={true}
        className="family-couple-copy mt-2 sm:mt-2.5 w-48 sm:w-64"
      />
    </div>
  );
};
