'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface GsapScrollScopeProps {
  children: React.ReactNode;
  className?: string;
}

export function GsapScrollScope({ children, className }: GsapScrollScopeProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scopeRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const parallaxEls = root.querySelectorAll<HTMLElement>('[data-gsap-parallax]');
      parallaxEls.forEach((el) => {
        const speed = Number.parseFloat(el.dataset.gsapParallax || '14');
        const clamped = Number.isFinite(speed) ? Math.min(Math.max(speed, -30), 30) : 14;
        gsap.fromTo(
          el,
          { yPercent: -clamped * 0.45 },
          {
            yPercent: clamped * 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      const revealEls = root.querySelectorAll<HTMLElement>('[data-gsap-reveal]');
      revealEls.forEach((el) => {
        const delay = Number.parseFloat(el.dataset.gsapDelay || '0');
        gsap.fromTo(
          el,
          { y: 20, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: Number.isFinite(delay) ? delay : 0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              once: true,
            },
          }
        );
      });

      const bagEls = root.querySelectorAll<HTMLElement>('[data-gsap-bag]');
      bagEls.forEach((el, idx) => {
        gsap.fromTo(
          el,
          { y: 16, scale: 0.98 },
          {
            y: 0,
            scale: 1,
            duration: 0.55,
            delay: (idx % 4) * 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: true,
            },
          }
        );
      });

      const spinEls = root.querySelectorAll<HTMLElement>('[data-gsap-spin]');
      spinEls.forEach((el) => {
        gsap.to(el, {
          rotation: 360,
          duration: 54,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      });
    }, scopeRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
