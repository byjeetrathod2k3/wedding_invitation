import React from 'react';
import { MandalaSvg } from '../decorative/MandalaSvg';
import { HeritageBottomBorder } from '../closing/HeritageBottomBorder';

interface MuhuratDecorationsProps {
  enableMotion?: boolean;
}

/**
 * Handcrafted environment matching reference image:
 * - Deep royal burgundy & maroon radial vignette with subtle paper texture
 * - Engraved antique-gold upper-left & upper-right corner palace brackets
 * - Photorealistic swinging brass wedding bells suspended on top edges (desktop/tablet)
 * - Soft cropped side mandalas on far left/right edges
 * - Continuous bottom antique-gold heritage floral border
 */
export const MuhuratDecorations: React.FC<MuhuratDecorationsProps> = React.memo(({
  enableMotion = true,
}) => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Controlled Maroon Spotlight over Deep Burgundy Vignette */}
      <div
        className="muhurat-bg-glow absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 54% 46%, #740B16 0%, #570710 56%, #48070E 100%)',
        }}
      />

      {/* Subtle Handmade Texture Blend */}
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-soft-light"
        style={{
          backgroundImage: "url('/assets/textures/antique-cotton-paper.webp')",
          backgroundSize: '480px auto',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Upper-Left & Upper-Right Carved Palace Corner Brackets */}
      <svg
        viewBox="0 0 240 220"
        className="hidden sm:block absolute top-0 left-0 w-[130px] md:w-[175px] lg:w-[215px] h-auto text-[#E5BD65] opacity-85"
        fill="none"
      >
        <path
          d="M0 0 L220 0 C175 18, 130 34, 96 64 C62 94, 28 138, 0 198 Z"
          fill="#650810"
          fillOpacity="0.6"
        />
        <path
          d="M214 2 C164 18, 118 36, 86 68 C54 100, 22 142, 2 194"
          stroke="#E5BD65"
          strokeOpacity="0.72"
          strokeWidth="1.6"
        />
        <path
          d="M192 2 C148 16, 108 32, 78 60 C48 88, 20 128, 2 172"
          stroke="#B88939"
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />
        {/* Subtle corner filigree scroll */}
        <path
          d="M18 18 C48 18, 72 34, 58 58 C44 82, 16 62, 18 18 Z"
          stroke="#E5BD65"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
      </svg>

      <svg
        viewBox="0 0 240 220"
        className="hidden sm:block absolute top-0 right-0 w-[130px] md:w-[175px] lg:w-[215px] h-auto -scale-x-100 text-[#E5BD65] opacity-85"
        fill="none"
      >
        <path
          d="M0 0 L220 0 C175 18, 130 34, 96 64 C62 94, 28 138, 0 198 Z"
          fill="#650810"
          fillOpacity="0.6"
        />
        <path
          d="M214 2 C164 18, 118 36, 86 68 C54 100, 22 142, 2 194"
          stroke="#E5BD65"
          strokeOpacity="0.72"
          strokeWidth="1.6"
        />
        <path
          d="M192 2 C148 16, 108 32, 78 60 C48 88, 20 128, 2 172"
          stroke="#B88939"
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />
        <path
          d="M18 18 C48 18, 72 34, 58 58 C44 82, 16 62, 18 18 Z"
          stroke="#E5BD65"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
      </svg>

      {/* Photorealistic Hanging Brass Bells Under Left & Right Arches (Hidden on compact phones) */}
      <div className="hidden md:block absolute top-[22px] lg:top-[30px] left-[28px] lg:left-[48px] z-[5]">
        <img
          src="/assets/ornaments/muhurat-brass-bell.webp"
          alt=""
          width={148}
          height={420}
          loading="lazy"
          decoding="async"
          className={`w-[36px] lg:w-[44px] h-auto origin-top drop-shadow-[0_10px_16px_rgba(14,1,3,0.65)] ${
            enableMotion ? 'animate-diya-sway' : ''
          }`}
        />
      </div>
      <div className="hidden md:block absolute top-[12px] lg:top-[18px] left-[66px] lg:left-[98px] z-[5]">
        <img
          src="/assets/ornaments/muhurat-brass-bell.webp"
          alt=""
          width={148}
          height={420}
          loading="lazy"
          decoding="async"
          className={`w-[28px] lg:w-[34px] h-auto origin-top drop-shadow-[0_8px_14px_rgba(14,1,3,0.6)] ${
            enableMotion ? 'animate-diya-sway' : ''
          }`}
          style={{ animationDelay: '-1.6s' }}
        />
      </div>

      <div className="hidden md:block absolute top-[22px] lg:top-[30px] right-[28px] lg:right-[48px] z-[5]">
        <img
          src="/assets/ornaments/muhurat-brass-bell.webp"
          alt=""
          width={148}
          height={420}
          loading="lazy"
          decoding="async"
          className={`w-[36px] lg:w-[44px] h-auto origin-top drop-shadow-[0_10px_16px_rgba(14,1,3,0.65)] ${
            enableMotion ? 'animate-diya-sway' : ''
          }`}
          style={{ animationDelay: '-0.8s' }}
        />
      </div>
      <div className="hidden md:block absolute top-[12px] lg:top-[18px] right-[66px] lg:right-[98px] z-[5]">
        <img
          src="/assets/ornaments/muhurat-brass-bell.webp"
          alt=""
          width={148}
          height={420}
          loading="lazy"
          decoding="async"
          className={`w-[28px] lg:w-[34px] h-auto origin-top drop-shadow-[0_8px_14px_rgba(14,1,3,0.6)] ${
            enableMotion ? 'animate-diya-sway' : ''
          }`}
          style={{ animationDelay: '-2.4s' }}
        />
      </div>

      {/* Left & Right Subtle Cropped Edge Mandalas */}
      <div className="hidden sm:block absolute left-0 top-[54%] -translate-y-1/2 -translate-x-1/2 opacity-30 md:opacity-45">
        <MandalaSvg
          variant="on-maroon"
          animate={false}
          opacity={0.28}
          className="w-[240px] h-[240px] md:w-[310px] md:h-[310px] lg:w-[370px] lg:h-[370px]"
        />
      </div>
      <div className="hidden sm:block absolute right-0 top-[54%] -translate-y-1/2 translate-x-1/2 opacity-30 md:opacity-45">
        <MandalaSvg
          variant="on-maroon"
          animate={false}
          opacity={0.28}
          className="w-[240px] h-[240px] md:w-[310px] md:h-[310px] lg:w-[370px] lg:h-[370px]"
        />
      </div>

      {/* Top Subtle Feather Into Section */}
      <div
        className="absolute inset-x-0 top-0 h-8"
        style={{
          background: 'linear-gradient(180deg, rgba(72,7,14,0.4) 0%, transparent 100%)',
        }}
      />

      {/* Continuous Bottom Antique-Gold Heritage Border */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6]">
        <HeritageBottomBorder className="!bg-[#3E050B]" />
      </div>
    </div>
  );
});
MuhuratDecorations.displayName = 'MuhuratDecorations';
