'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Revela con una transición suave los elementos marcados con [data-reveal].
 *
 * - Una sola vez por elemento.
 * - CSS e IntersectionObserver: sin GSAP y sin trabajo por frame.
 * - Vuelve a buscar elementos cuando cambia la ruta o el DOM se actualiza,
 *   porque el layout se mantiene montado entre navegaciones.
 * - Si el navegador no soporta el observador, muestra todo de inmediato.
 * - `data-reveal-delay` (ms) permite escalonar bloques hermanos.
 *
 * La clase `reveal-ready` la agrega un script en línea antes del primer
 * pintado. Si algo falla, ese mismo script la retira a los 2,5 segundos.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      document
        .querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group]')
        .forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const tracked = new WeakSet<Element>();
    let frame = 0;

    const reveal = (node: HTMLElement) => {
      const delay = Number(node.dataset.revealDelay ?? 0);
      if (Number.isFinite(delay) && delay > 0) {
        node.style.setProperty('--reveal-delay', `${delay}ms`);
      }

      if (node.hasAttribute('data-reveal-group')) {
        Array.from(node.children).forEach((child, index) => {
          if (!(child instanceof HTMLElement)) return;
          child.style.transitionDelay = `${Math.min(index * 55, 330)}ms`;
        });
      }

      node.classList.add('is-visible');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group]').forEach((node) => {
        if (tracked.has(node)) return;
        tracked.add(node);
        if (node.classList.contains('is-visible')) return;
        observer.observe(node);
      });
    };

    const scheduleScan = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        scan();
      });
    };

    scan();

    const mutations = new MutationObserver(scheduleScan);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
