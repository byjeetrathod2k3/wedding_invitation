import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MuhuratMotionOptions {
  reducedMotion: boolean;
  isLightweight: boolean;
}

/**
 * Coordinates 6-stage scroll-triggered reveal for શુભ લગ્ન મુહૂર્ત:
 * Backdrop Glow -> Plaque -> Title & Lotus Crest -> Countdown Tiles -> Info Row & Dual CTAs.
 */
export function useMuhuratAnimations(
  sectionRef: RefObject<HTMLElement | null>,
  { reducedMotion, isLightweight: _isLightweight }: MuhuratMotionOptions
) {
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.from('.muhurat-bg-glow', {
        opacity: 0.35,
        duration: 0.65,
        clearProps: 'opacity',
      })
        .from(
          '.muhurat-plaque',
          {
            opacity: 0,
            y: 22,
            duration: 0.78,
            clearProps: 'transform,opacity',
          },
          0.12
        )
        .from(
          '.muhurat-plaque-item',
          {
            opacity: 0,
            y: 10,
            duration: 0.5,
            stagger: 0.045,
            clearProps: 'transform,opacity',
          },
          0.26
        )
        .from(
          '.muhurat-heading',
          {
            opacity: 0,
            y: 16,
            duration: 0.68,
            clearProps: 'transform,opacity',
          },
          0.18
        )
        .from(
          '.muhurat-main-title',
          {
            yPercent: 35,
            opacity: 0,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          0.24
        )
        .from(
          '.muhurat-tile',
          {
            opacity: 0,
            y: 18,
            scale: 0.96,
            duration: 0.6,
            stagger: 0.075,
            clearProps: 'transform,opacity',
          },
          0.36
        )
        .from(
          '.muhurat-fade-item',
          {
            opacity: 0,
            y: 14,
            duration: 0.6,
            clearProps: 'transform,opacity',
          },
          0.5
        );

      const calTrace = root.querySelector<SVGPathElement>('.muhurat-calendar-trace');
      if (calTrace && typeof calTrace.getTotalLength === 'function') {
        const len = calTrace.getTotalLength();
        gsap.set(calTrace, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(
          calTrace,
          {
            strokeDashoffset: 0,
            duration: 0.95,
            ease: 'power2.out',
          },
          0.58
        );
      }
    }, root);

    return () => ctx.revert();
  }, [sectionRef, reducedMotion]);
}
