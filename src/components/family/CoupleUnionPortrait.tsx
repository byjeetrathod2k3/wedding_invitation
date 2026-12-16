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
      {/* Ornate Animated Royal Kundan & Floral Couple Frame */}
      <div className="relative inline-flex items-center justify-center family-portrait-wrap">
        <div className="relative w-[246px] h-[246px] sm:w-[288px] sm:h-[288px] md:w-[316px] md:h-[316px] lg:w-[336px] lg:h-[336px] flex items-center justify-center">
          {/* Layer 0: Subtle Soft Champagne Radiance Behind the Frame */}
          <div
            className={`pointer-events-none absolute inset-[10%] rounded-full z-0 ${
              enableMotion ? 'animate-mandala-core' : ''
            }`}
            style={{
              background:
                'radial-gradient(circle, rgba(229, 197, 120, 0.36) 0%, rgba(184, 148, 82, 0.14) 56%, rgba(251, 246, 235, 0) 76%)',
            }}
            aria-hidden="true"
          />

          {/* Layer 1: Continuous Rotating Filigree Heritage Rings (Clockwise + Counter-Clockwise) */}
          <svg
            viewBox="0 0 360 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute -inset-3 sm:-inset-4 w-[calc(100%+24px)] sm:w-[calc(100%+32px)] h-[calc(100%+24px)] sm:h-[calc(100%+32px)] z-[1]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="coupleAuraGold" x1="24" y1="24" x2="336" y2="336" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF1C6" />
                <stop offset="45%" stopColor="#D6B067" />
                <stop offset="100%" stopColor="#94713C" />
              </linearGradient>
            </defs>

            {/* Outer counter-rotating beaded lotus aura circle */}
            <g className={enableMotion ? 'animate-mandala-mid' : ''}>
              <circle
                cx="180"
                cy="180"
                r="168"
                stroke="url(#coupleAuraGold)"
                strokeWidth="1.2"
                strokeDasharray="3 9"
                strokeOpacity="0.65"
              />
              <circle
                cx="180"
                cy="180"
                r="161"
                stroke="#B89452"
                strokeWidth="0.9"
                strokeDasharray="16 8"
                strokeOpacity="0.45"
              />
              {/* Eight golden ornamental stars around halo */}
              {Array.from({ length: 8 }).map((_, i) => {
                const rad = (i * Math.PI) / 4;
                const x = 180 + Math.cos(rad) * 168;
                const y = 180 + Math.sin(rad) * 168;
                return (
                  <circle
                    key={i}
                    cx={x.toFixed(1)}
                    cy={y.toFixed(1)}
                    r="2.4"
                    fill="#C99B48"
                    fillOpacity="0.82"
                  />
                );
              })}
            </g>

            {/* Inner clockwise rotating delicate scalloped ring */}
            <g className={enableMotion ? 'animate-mandala-outer' : ''}>
              <circle
                cx="180"
                cy="180"
                r="149"
                stroke="url(#coupleAuraGold)"
                strokeWidth="1.4"
                strokeDasharray="10 6 2 6"
                strokeOpacity="0.72"
              />
              {Array.from({ length: 12 }).map((_, i) => {
                const rad = (i * Math.PI) / 6;
                const x = 180 + Math.cos(rad) * 149;
                const y = 180 + Math.sin(rad) * 149;
                return (
                  <circle
                    key={i}
                    cx={x.toFixed(1)}
                    cy={y.toFixed(1)}
                    r="1.9"
                    fill="#781E25"
                    fillOpacity="0.65"
                  />
                );
              })}
            </g>
          </svg>

          {/* Layer 2: Genuine Couple Portrait Centered Cleanly Inside Cutout Opening */}
          <div
            className="family-portrait-mask absolute left-1/2 top-[50.1%] -translate-x-1/2 -translate-y-1/2 w-[55.5%] h-[55.5%] rounded-full overflow-hidden bg-[#F4EADB] z-[5]"
            style={{
              boxShadow: 'inset 0 0 18px rgba(56, 39, 31, 0.22)',
            }}
          >
            <picture>
              <source
                srcSet={`${couple.couplePhoto.webpSmall} 480w, ${couple.couplePhoto.webp} 840w`}
                sizes="(max-width: 640px) 160px, 210px"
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
            {/* Subtle warm inner edge vignette matching antique frame bezel */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                boxShadow: 'inset 0 0 18px rgba(56, 39, 31, 0.22)',
              }}
            />
          </div>

          {/* Layer 3: Royal Kundan, Pearl, Kalash & Jasmine/Rose Circular Overlay Frame */}
          <div className="pointer-events-none select-none absolute inset-0 z-10 flex items-center justify-center">
            <picture className="w-full h-full">
              <source
                srcSet="/assets/ornaments/couple-wedding-frame-480.webp 480w, /assets/ornaments/couple-wedding-frame.webp 840w"
                sizes="(max-width: 640px) 250px, 340px"
                type="image/webp"
              />
              <img
                src="/assets/ornaments/couple-wedding-frame.webp"
                alt=""
                width={840}
                height={840}
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(56,39,31,0.18)]"
              />
            </picture>
          </div>
        </div>
      </div>

      {/* Couple Names flanked by antique gold hairlines */}
      <div className="family-couple-copy mt-1 sm:mt-1.5 flex items-center justify-center gap-3 sm:gap-5 w-full max-w-md px-4">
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
