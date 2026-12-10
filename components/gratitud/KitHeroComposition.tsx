'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Composición del hero del Kit Navidad.
 *
 * Cinco capas PNG alineadas al mismo frame 4:5. El orden va de atrás hacia
 * adelante. Cada capa se mueve a distinta velocidad para dar profundidad sin
 * deformar los productos.
 *
 * Reglas:
 * - Solo transform y opacity.
 * - Paralaje de scroll únicamente en escritorio ancho.
 * - Puntero solo con mouse fino.
 * - Movimiento reducido: composición estática, sin entrada ni paralaje.
 * - El contenedor no debe capturar clics: lo controla el hero.
 */

const LAYERS = [
  // Orden visual: fondo, productos, taza delante de los productos, órbita frontal.
  { file: '01-orbita-posterior', depth: -8, z: 10, pointer: 2 },
  { file: '03-maquina', depth: -2, z: 30, pointer: 1, priority: true },
  { file: '04-bolsa', depth: -7, z: 40, pointer: 3 },
  { file: '02-taza', depth: -12, z: 45, pointer: 5 },
  { file: '05-orbita-anterior', depth: -18, z: 50, pointer: 7 },
] as const;

const BASE = '/assets/gratitud/productos/kit-navidad/hero';

export function KitHeroComposition() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const layers = Array.from(root.querySelectorAll<HTMLElement>('[data-layer]'));
    const trigger = root.closest('section') ?? root;
    let removePointer: (() => void) | undefined;

    const ctx = gsap.context(() => {
      gsap.from(layers, {
        opacity: 0,
        y: 18,
        scale: 0.99,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.07,
      });
    }, root);

    const wide = window.matchMedia('(min-width: 1280px)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

    // En movil el recorrido se reduce para no invadir el texto ni el precio.
    const depthFactor = wide.matches ? 1 : 0.35;
    layers.forEach((layer) => {
      const depth = Number(layer.dataset.depth ?? 0) * depthFactor;
      gsap.to(layer, {
        yPercent: depth,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    });

    if (wide.matches && fine.matches) {
      const movers = layers.map((layer) => ({
        x: gsap.quickTo(layer, 'x', { duration: 0.6, ease: 'power2.out' }),
        y: gsap.quickTo(layer, 'y', { duration: 0.6, ease: 'power2.out' }),
        strength: Number(layer.dataset.pointer ?? 2),
      }));

      const onMove = (event: PointerEvent) => {
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;
        movers.forEach((mover) => {
          mover.x(nx * mover.strength * 2);
          mover.y(ny * mover.strength);
        });
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      removePointer = () => window.removeEventListener('pointermove', onMove);
    }

    return () => {
      removePointer?.();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="Composición del Kit Navidad: máquina de espresso portátil, bolsa de café Ancestros de 250 gramos y una taza de espresso rodeados por granos de café en órbita"
      className="relative h-full w-full"
    >
      {LAYERS.map((layer) => (
        <div
          key={layer.file}
          data-layer
          data-depth={layer.depth}
          data-pointer={layer.pointer}
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ zIndex: layer.z }}
        >
          <Image
            src={`${BASE}/${layer.file}.webp`}
            alt=""
            fill
            sizes="(max-width: 1279px) 92vw, 54vw"
            quality={90}
            priority={'priority' in layer ? layer.priority : false}
            className="object-contain"
          />
        </div>
      ))}
    </div>
  );
}
