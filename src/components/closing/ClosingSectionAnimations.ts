import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates the 8-stage royal closing entrance without blocking readability
 * if JavaScript animation is disabled or reduced-motion is preferred.
 */
export function initClosingSectionAnimations(
  root: HTMLElement,
  enableMotion: boolean
): () => void {
  if (!enableMotion) return () => {};

  const ctx = gsap.context(() => {
    const strokePaths = gsap.utils.toArray<SVGPathElement>('.closing-arch-draw', root);
    strokePaths.forEach((path) => {
      const length = path.getTotalLength ? path.getTotalLength() : 2200;
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: 'top 84%',
        once: true,
      },
      defaults: { ease: 'power3.out' },
    });

    // Stage 1: Architectural frame reveal
    if (strokePaths.length > 0) {
      tl.to(strokePaths, {
        strokeDashoffset: 0,
        duration: 1.05,
        stagger: 0.1,
        ease: 'power2.inOut',
        clearProps: 'strokeDasharray,strokeDashoffset',
      });
    }

    // Stage 2: Florals, lanterns, and bottom brass diyas
    tl.from(
      '[data-closing-floral], [data-closing-lantern]',
      {
        opacity: 0,
        y: 12,
        duration: 0.72,
        stagger: 0.06,
        clearProps: 'transform,opacity',
      },
      0.06
    );

    // Stage 3–7: Subtitle, heading, lotus divider, message, couple names, monogram, dates & CTA buttons
    tl.from(
      '[data-closing-el], [data-closing-divider], [data-closing-monogram], [data-closing-actions]',
      {
        opacity: 0,
        y: 14,
        duration: 0.65,
        stagger: 0.07,
        clearProps: 'transform,opacity',
      },
      0.14
    );

    // Stage 8: Attribution & ornamental bottom heritage border
    tl.from(
      '[data-closing-footer], [data-closing-bottom-border]',
      {
        opacity: 0,
        y: 10,
        duration: 0.6,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      },
      0.38
    );
  }, root);

  return () => ctx.revert();
}
