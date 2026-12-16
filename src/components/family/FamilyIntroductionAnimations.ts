import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FamilyMotionOptions {
  reducedMotion: boolean;
  isLightweight: boolean;
}

/**
 * Coordinates GSAP ScrollTrigger entrance & stroke-drawing choreography
 * for Section 06 (Family Introduction), adapting seamlessly across
 * desktop (paired lateral panel reveal) and tablet/mobile (vertical reveal).
 */
export function useFamilyIntroductionMotion(
  sectionRef: RefObject<HTMLElement | null>,
  { reducedMotion, isLightweight }: FamilyMotionOptions
) {
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Prepare SVG draw-on paths cleanly (skip heavy stroke math in lightweight mode)
      const strokePaths = Array.from(
        root.querySelectorAll<SVGGeometryElement>(
          '.family-draw-stroke, .family-arch-stroke, .family-card-stroke'
        )
      );

      if (!isLightweight) {
        strokePaths.forEach((path) => {
          const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 0;
          if (len > 0) {
            gsap.set(path, {
              strokeDasharray: len,
              strokeDashoffset: len,
            });
          }
        });
      }

      // Header, lotus crest, portrait reveal & couple welcome choreography
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      introTl
        .from('.family-floral-corner', {
          opacity: 0,
          scale: 0.94,
          duration: 0.9,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        })
        .from(
          '.family-heading-group',
          {
            opacity: 0,
            y: 20,
            duration: 0.75,
            clearProps: 'transform,opacity',
          },
          '<0.12'
        )
        .from(
          '.family-portrait-wrap',
          {
            opacity: 0,
            scale: 0.92,
            duration: 0.85,
            clearProps: 'transform,opacity',
          },
          '<0.14'
        )
        .from(
          '.family-couple-copy',
          {
            opacity: 0,
            y: 16,
            duration: 0.7,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '<0.18'
        );

      if (!isLightweight && strokePaths.length > 0) {
        introTl.to(
          '.family-arch-stroke, .family-draw-stroke',
          {
            strokeDashoffset: 0,
            duration: 1.25,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'strokeDasharray,strokeDashoffset',
          },
          0.1
        );
      }

      // Desktop & Tablet Landscape (>= 768px): gentle balanced left/right entrance
      mm.add('(min-width: 768px)', () => {
        const cardsTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.family-cards-grid',
            start: 'top 84%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        });

        cardsTl
          .from('.family-card-left', {
            opacity: 0,
            x: -24,
            duration: 0.85,
            clearProps: 'transform,opacity',
          })
          .from(
            '.family-card-right',
            {
              opacity: 0,
              x: 24,
              duration: 0.85,
              clearProps: 'transform,opacity',
            },
            '<'
          );

        if (!isLightweight) {
          cardsTl.to(
            '.family-card-stroke',
            {
              strokeDashoffset: 0,
              duration: 1.05,
              stagger: 0.08,
              ease: 'power2.inOut',
              clearProps: 'strokeDasharray,strokeDashoffset',
            },
            '<0.14'
          );
        }

        cardsTl.from(
          '.family-card-reveal',
          {
            opacity: 0,
            y: 10,
            duration: 0.45,
            stagger: 0.03,
            clearProps: 'transform,opacity',
          },
          0.18
        );
      });

      // Mobile (< 768px): vertical upward entrance without horizontal shift (no overflow risk)
      mm.add('(max-width: 767px)', () => {
        const mobileCards = gsap.utils.toArray<HTMLElement>('.family-card');
        mobileCards.forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            y: 22,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          });
        });

        if (!isLightweight) {
          gsap.to('.family-card-stroke', {
            strokeDashoffset: 0,
            duration: 0.9,
            clearProps: 'strokeDasharray,strokeDashoffset',
            scrollTrigger: {
              trigger: '.family-cards-grid',
              start: 'top 88%',
              once: true,
            },
          });
        }
      });
    }, root);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [sectionRef, reducedMotion, isLightweight]);
}
