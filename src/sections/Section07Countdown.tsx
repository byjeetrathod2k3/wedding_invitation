import React, { useEffect, useRef, useState } from 'react';
import { type Language } from '../config/weddingConfig';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { MuhuratDecorations } from '../components/muhurat/MuhuratDecorations';
import { MuhuratSectionHeading } from '../components/muhurat/MuhuratSectionHeading';
import { RoyalCalendarPlaque } from '../components/muhurat/RoyalCalendarPlaque';
import { LiveWeddingCountdown } from '../components/muhurat/LiveWeddingCountdown';
import { WeddingDateInformation } from '../components/muhurat/WeddingDateInformation';
import { useMuhuratAnimations } from '../components/muhurat/MuhuratAnimations';

interface Section07CountdownProps {
  lang: Language;
}

export const Section07Countdown: React.FC<Section07CountdownProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const perf = usePerformanceTier();

  useMuhuratAnimations(sectionRef, {
    reducedMotion: perf.reducedMotion,
    isLightweight: perf.tier === 'lightweight',
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => setIsInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: '140px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="countdown"
      ref={sectionRef}
      aria-label={lang === 'gu' ? 'શુભ મુહૂર્ત' : 'Shubh Muhurat'}
      className="relative overflow-x-clip bg-[#48070E] text-[#FFF3D9] pt-12 pb-22 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 px-4 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Clean Royal Maroon Depth, Viewport-Gated Edge Mandalas & Lower Brass Floral Bowls */}
      <MuhuratDecorations
        enableMotion={isInView && !perf.reducedMotion && perf.tier !== 'lightweight'}
      />

      <div className="relative z-10 max-w-[1220px] mx-auto">
        <MuhuratSectionHeading
          subtitle={lang === 'gu' ? 'શુભ ઘડીની પ્રતીક્ષા' : 'Auspicious Wedding Timing'}
          heading={lang === 'gu' ? 'શુભ મુહૂર્ત' : 'The Wedding Date'}
        />

        {/* Balanced 2-column Desktop / Tablet Landscape Composition -> Centered Mobile Vertical Stack */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 sm:gap-11 lg:gap-14 max-w-[1100px] mx-auto">
          <div className="md:col-span-5 flex justify-center">
            <RoyalCalendarPlaque lang={lang} />
          </div>

          <div className="md:col-span-7 flex flex-col items-center md:items-start">
            <LiveWeddingCountdown lang={lang} reducedMotion={perf.reducedMotion} />
            <WeddingDateInformation lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
};
