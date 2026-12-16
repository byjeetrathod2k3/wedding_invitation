import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MuhuratMotionOptions {
  reducedMotion: boolean;
  isLightweight: boolean;
}

/**
 * Orchestrates 6-stage scroll-triggered reveal for શુભ મુહૂર્ત:
 * Heading -> Plaque + Gold Stroke Draw -> Staggered Countdown Tiles -> Venue & Buttons -> Floor Bowls.
 */
export function useMuhuratAnimations(
  sectionRef: RefObject<HTMLElement | null>,
  { reducedMotion, isLightweight }: MuhuratMotionOptions
) {
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const strokeTargets = Array.from(
        root.querySelectorAll<SVGGeometryElement>('.muhurat-plaque-stroke, .muhurat-tile-stroke')
      );

      if (!isLightweight) {
        strokeTargets.forEach((path) => {
          const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 0;
          if (len > 0) {
            gsap.set(path, {
              strokeDasharray: len,
              strokeDashoffset: len,
            });
          }
        });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 76%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.from('.muhurat-bg-glow', {
        opacity: 0.35,
        duration: 0.7,
        clearProps: 'opacity',
      })
        .from(
          '.muhurat-heading',
          {
            opacity: 0,
            y: 18,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          0.08
        )
        .from(
          '.muhurat-main-title',
          {
            yPercent: 40,
            opacity: 0,
            duration: 0.75,
            clearProps: 'transform,opacity',
          },
          0.14
        )
        .from(
          '.muhurat-plaque',
          {
            opacity: 0,
            y: 26,
            duration: 0.8,
            clearProps: 'transform,opacity',
          },
          0.22
        )
        .from(
          '.muhurat-plaque-item',
          {
            opacity: 0,
            y: 12,
            duration: 0.55,
            stagger: 0.055,
            clearProps: 'transform,opacity',
          },
          0.36
        )
        .from(
          '.muhurat-tile',
          {
            opacity: 0,
            y: 20,
            scale: 0.96,
            duration: 0.65,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          0.42
        )
        .from(
          '.muhurat-fade-item',
          {
            opacity: 0,
            y: 14,
            duration: 0.65,
            stagger: 0.09,
            clearProps: 'transform,opacity',
          },
          0.56
        )
        .from(
          '.muhurat-floor-decor',
          {
            opacity: 0,
            y: 16,
            duration: 0.75,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          0.62
        );

      if (!isLightweight && strokeTargets.length > 0) {
        tl.to(
          strokeTargets,
          {
            strokeDashoffset: 0,
            duration: 1.15,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'strokeDasharray,strokeDashoffset',
          },
          0.25
        );
      }

      // Hand-draw golden highlight ring cleanly around Jan 29 & pop the heart badge
      const calTrace = root.querySelector<SVGPathElement>('.muhurat-calendar-trace');
      const calHeart = root.querySelector<SVGSVGElement>('.muhurat-calendar-heart');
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
          0.6
        );
      }
      if (calHeart) {
        tl.fromTo(
          calHeart,
          { opacity: 0, scale: 0.35, transformOrigin: 'center center' },
          {
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: 'back.out(1.7)',
          },
          1.1
        );
      }
    }, root);

    return () => ctx.revert();
  }, [sectionRef, reducedMotion, isLightweight]);
}
