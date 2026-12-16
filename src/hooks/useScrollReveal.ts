import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function useSectionReveal(
  sectionRef: RefObject<HTMLElement | null>,
  selector = '[data-reveal]'
): void {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>(selector, root);
      if (targets.length === 0) return;

      gsap.from(targets, {
        y: 18,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [sectionRef, selector, reducedMotion]);
}
