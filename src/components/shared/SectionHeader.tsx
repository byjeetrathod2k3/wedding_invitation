import React from 'react';
import { OrnamentalDivider } from '../decorative/OrnamentalDivider';

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  tone?: 'on-ivory' | 'on-maroon';
  dividerTone?: 'gold' | 'maroon' | 'ivory';
  align?: 'center' | 'left';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  tone = 'on-ivory',
  dividerTone = tone === 'on-maroon' ? 'ivory' : 'gold',
  align = 'center',
}) => {
  const eyebrowColor = tone === 'on-maroon' ? 'text-[#DCC18A]' : 'text-[#8B101A]';
  const headingColor = tone === 'on-maroon' ? 'text-[#FAF5E8]' : 'text-[#35231C]';
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignment}`} data-reveal>
      {eyebrow && (
        <p className={`text-sm sm:text-base font-gu-sans font-medium ${eyebrowColor} mb-1.5`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-gu-display font-semibold leading-tight ${headingColor}`}
        style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
      >
        {heading}
      </h2>
      <OrnamentalDivider tone={dividerTone} className={align === 'center' ? '' : '!justify-start'} />
    </div>
  );
};
