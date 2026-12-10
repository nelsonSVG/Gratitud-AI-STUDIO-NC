'use client';

import { useEffect } from 'react';

/**
 * Modo presentación para grabar video.
 *
 * Se activa solo con `?demo=1` en la URL, así que no cambia el scroll de
 * los visitantes ni el de las personas que navegan con teclado.
 *
 * Controles:
 * - Flecha abajo: inicia un desplazamiento continuo y suave.
 * - Flecha arriba o Escape: detiene.
 * - Espacio: pausa o reanuda.
 *
 * Velocidad opcional en píxeles por segundo: `?demo=1&velocidad=80`.
 * Por defecto, 60 px/s.
 */
export function PresentationScroll() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.has('demo')) return;

    const parsed = Number(params.get('velocidad'));
    const speed = Number.isFinite(parsed) && parsed > 10 && parsed < 400 ? parsed : 60;

    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    // El encaje por secciones pelea con el desplazamiento continuo.
    root.classList.remove('snap-sections');

    let frame = 0;
    let last = 0;
    let running = false;

    const step = (time: number) => {
      if (!running) return;
      if (!last) last = time;
      const delta = Math.min((time - last) / 1000, 0.05);
      last = time;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = window.scrollY + speed * delta;

      if (next >= max - 1) {
        window.scrollTo({ top: max, behavior: 'instant' });
        running = false;
        return;
      }

      window.scrollTo({ top: next, behavior: 'instant' });
      frame = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (running) return;
      if (window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 1) return;
      running = true;
      last = 0;
      frame = window.requestAnimationFrame(step);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        start();
        return;
      }

      if (event.key === 'ArrowUp' || event.key === 'Escape') {
        event.preventDefault();
        stop();
        return;
      }

      if (event.code === 'Space') {
        event.preventDefault();
        if (running) stop();
        else start();
      }
    };

    window.addEventListener('keydown', onKey);

    return () => {
      stop();
      window.removeEventListener('keydown', onKey);
      root.style.scrollBehavior = previousBehavior;
    };
  }, []);

  return null;
}
