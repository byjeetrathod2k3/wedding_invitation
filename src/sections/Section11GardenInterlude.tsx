import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { OrnamentalDivider } from '../components/decorative/OrnamentalDivider';
import { CinematicLighting } from '../components/lighting/CinematicLighting';
import { SeamlessVideo } from '../components/shared/SeamlessVideo';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';

gsap.registerPlugin(ScrollTrigger);

interface Section11GardenInterludeProps {
  lang: Language;
}

export const Section11GardenInterlude: React.FC<Section11GardenInterludeProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const isMobileViewport = useIsMobileViewport();

  const perf = usePerformanceTier();
  const { gardenFilm } = weddingConfig.media;

  useEffect(() => {
    const root = sectionRef.current;
    const media = mediaWrapRef.current;
    if (!root || !media || perf.reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { scale: 1.07, y: -14 },
        {
          scale: 1,
          y: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.from('[data-garden-reveal]', {
        opacity: 0,
        y: 18,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 72%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [perf.reducedMotion]);

  const videoSrc = isMobileViewport ? gardenFilm.mobileMp4 : gardenFilm.desktopMp4;
  const posterSrc = isMobileViewport ? gardenFilm.mobilePoster : gardenFilm.desktopPoster;

  return (
    <section
      id="garden"
      ref={sectionRef}
      aria-label={lang === 'gu' ? 'મંગલ ઉદ્યાન દર્શન' : 'Royal Wedding Garden'}
      className="relative min-h-[70svh] sm:min-h-[80svh] flex items-end sm:items-center justify-center overflow-hidden bg-[#240609] py-16 sm:py-20 px-5 sm:px-8"
    >
      {/* Living Banyan & Palace Sanctuary Walkthrough Film (Seamless Crossfade Loop) */}
      <div
        ref={mediaWrapRef}
        className="pointer-events-none absolute inset-0 w-full h-full will-change-transform"
      >
        <SeamlessVideo
          src={videoSrc}
          poster={posterSrc}
          enableVideo={perf.enableVideo}
          playMode="viewport"
          preload="metadata"
          alt={
            lang === 'gu'
              ? 'પરંપરાગત દીવાઓ અને ફૂલોથી સજાયેલ મંગલ લગ્ન ઉદ્યાન'
              : 'Illuminated heritage palace wedding courtyard and banyan sanctuary'
          }
        />
      </div>

      {/* Edge-less Twilight Vignette & Invisible Radial Spotlight Behind Text (Zero Box Borders) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 56%, rgba(28, 4, 8, 0.56) 0%, rgba(28, 4, 8, 0.28) 54%, transparent 100%), linear-gradient(180deg, rgba(244, 234, 219, 0.28) 0%, transparent 16%, transparent 82%, rgba(251, 246, 235, 0.34) 100%)',
        }}
        aria-hidden="true"
      />
      <CinematicLighting variant="twilight-ember" />

      {/* Direct Video-Integrated Editorial Gujarati Typography (Zero Card Container) */}
      <div className="relative z-10 max-w-2xl mx-auto text-center px-2 sm:px-4">
        <p
          data-garden-reveal
          className="font-gu-sans text-xs sm:text-sm font-semibold text-[#E5C578] drop-shadow-[0_2px_10px_rgba(0,0,0,0.68)]"
        >
          {lang === 'gu' ? '॥ મંગલ ઉદ્યાન દર્શન ॥' : 'THE SANCTUARY COURTYARD'}
        </p>

        <h2
          data-garden-reveal
          className="mt-2.5 font-gu-display font-bold text-[#FBF6EB] leading-[1.22] drop-shadow-[0_4px_22px_rgba(0,0,0,0.72)]"
          style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.75rem)' }}
        >
          {lang === 'gu'
            ? 'ફૂલો, દીવાઓ અને મંગળ મંત્રોની સાક્ષીએ...'
            : 'Beneath Lanterns, Banyan Shade & Sacred Chants'}
        </h2>

        <div data-garden-reveal>
          <OrnamentalDivider tone="ivory" className="!my-3.5 sm:!my-4 opacity-90" />
        </div>

        <p
          data-garden-reveal
          className="font-gu-serif text-sm sm:text-lg text-[#F4EADB]/95 leading-[1.75] max-w-xl mx-auto drop-shadow-[0_2px_14px_rgba(0,0,0,0.72)]"
        >
          {lang === 'gu'
            ? 'ગલગોટાના તોરણ અને શરણાઈના મધુર સૂર વચ્ચે જ્યાં આકાશ અને પલક સાત જન્મના બંધનમાં જોડાશે.'
            : 'Where floral garlands, brass lamps, and ancestral blessings unite Akash and Palak in lifelong harmony.'}
        </p>
      </div>
    </section>
  );
};
