import React from 'react';

interface RoyalClosingBackgroundProps {
  className?: string;
}

/**
 * Rich royal burgundy-maroon radial backdrop with subtle silk damask relief
 * and a soft top feather blending seamlessly out of the preceding ivory Venue chapter.
 */
export const RoyalClosingBackground: React.FC<RoyalClosingBackgroundProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Base Royal Burgundy -> Crimson Ambient Hearth Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 64% at 50% 44%, rgba(148, 28, 40, 0.94) 0%, rgba(120, 13, 24, 0.98) 44%, rgba(72, 7, 14, 1) 100%)',
        }}
      />

      {/* Barely Visible Handcrafted Silk Damask Weave Texture */}
      <div
        className="absolute inset-0 opacity-[0.065]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 24px 24px, rgba(229, 197, 120, 0.45) 1px, transparent 1.2px),
            radial-gradient(circle at 0px 0px, rgba(255, 241, 198, 0.35) 0.8px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Subtle Side Wing Mughal Damask Silhouettes (Desktop/Tablet) */}
      <svg
        viewBox="0 0 1200 620"
        preserveAspectRatio="xMidYMid slice"
        className="hidden sm:block absolute inset-0 w-full h-full opacity-[0.055]"
        fill="none"
      >
        <g stroke="#E5C578" strokeWidth="1.2">
          <circle cx="58" cy="310" r="110" strokeDasharray="4 6" />
          <circle cx="58" cy="310" r="76" />
          <path d="M58 190 Q96 250 58 310 Q20 250 58 190 Z" />
          <path d="M58 430 Q96 370 58 310 Q20 370 58 430 Z" />
          <circle cx="1142" cy="310" r="110" strokeDasharray="4 6" />
          <circle cx="1142" cy="310" r="76" />
          <path d="M1142 190 Q1180 250 1142 310 Q1104 250 1142 190 Z" />
          <path d="M1142 430 Q1180 370 1142 310 Q1104 370 1142 430 Z" />
        </g>
      </svg>

      {/* Seamless Top Edge Feather Transitioning Cleanly from Ivory Venue Chapter */}
      <div
        className="absolute inset-x-0 top-0 h-8"
        style={{
          background:
            'linear-gradient(180deg, rgba(251, 246, 235, 0.14) 0%, rgba(184, 148, 82, 0.10) 24%, rgba(72, 7, 14, 0) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px opacity-55"
        style={{
          background:
            'linear-gradient(90deg, transparent 4%, #B89452 28%, #E5C578 50%, #B89452 72%, transparent 96%)',
        }}
      />

      {/* Warm Central Hearth Luminance Halo */}
      <div
        className="absolute inset-x-0 top-[10%] bottom-[16%] mx-auto max-w-3xl blur-3xl opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(229, 197, 120, 0.28) 0%, rgba(148, 28, 40, 0.12) 48%, transparent 74%)',
        }}
      />
    </div>
  );
};
