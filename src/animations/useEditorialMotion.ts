import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/security';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies restrained, compositor-only GSAP entrance and scroll reveals
 * inside the given container ref, with complete cleanup and reduced-motion respect.
 */
export function useEditorialMotion(containerRef: RefObject<HTMLElement | null>, deps: unknown[] = []): void {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const heroItems = el.querySelectorAll('[data-anim="hero-stagger"]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const revealItems = el.querySelectorAll('[data-anim="reveal"]');
      revealItems.forEach((node) => {
        gsap.fromTo(
          node,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: node,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
