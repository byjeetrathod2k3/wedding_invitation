import React from 'react';

export type AmpersandTone = 'on-dark' | 'on-ivory';
export type AmpersandSize = 'display' | 'compact' | 'inline';

interface WeddingAmpersandProps {
  tone?: AmpersandTone;
  size?: AmpersandSize;
  spaced?: boolean;
  className?: string;
}

/**
 * Reusable upright Cormorant Garamond editorial serif ampersand for couple-name lockups.
 * Enforces unified optical baseline, proportional scale (88–94%), equal spacing on
 * both sides, and accessible contrast (`#D4AF67` on dark/maroon, `#A67C38` on ivory).
 */
export const WeddingAmpersand: React.FC<WeddingAmpersandProps> = ({
  tone = 'on-dark',
  size = 'display',
  spaced = true,
  className = '',
}) => {
  return (
    <span
      className={[
        'wedding-ampersand',
        `wedding-ampersand--${tone}`,
        `wedding-ampersand--${size}`,
        spaced ? 'wedding-ampersand--spaced' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      &amp;
    </span>
  );
};

interface CoupleNameLockupProps {
  groom: string;
  bride: string;
  tone?: AmpersandTone;
  size?: AmpersandSize;
  className?: string;
  nameClassName?: string;
  ampersandClassName?: string;
}

/**
 * Standardized couple-name lockup guaranteeing optical alignment, non-breaking
 * couple pairing, and balanced breathing room around `<WeddingAmpersand />`.
 */
export const CoupleNameLockup: React.FC<CoupleNameLockupProps> = ({
  groom,
  bride,
  tone = 'on-dark',
  size = 'display',
  className = '',
  nameClassName = '',
  ampersandClassName = '',
}) => {
  return (
    <span className={`inline whitespace-nowrap ${className}`.trim()}>
      <span className={nameClassName || undefined}>{groom}</span>
      <WeddingAmpersand tone={tone} size={size} className={ampersandClassName} />
      <span className={nameClassName || undefined}>{bride}</span>
    </span>
  );
};
