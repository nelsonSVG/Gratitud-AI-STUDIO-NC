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
  { file: '01-orbita-posterior', depth: -8, z: 10, pointer: 10, float: { duration: 8, delay: -1, soft: false } },
  { file: '03-maquina', depth: -2, z: 30, pointer: 5, priority: true },
  { file: '04-bolsa', depth: -7, z: 40, pointer: 8 },
  { file: '02-taza', depth: -12, z: 45, pointer: 12, float: { duration: 7, delay: -3, soft: true } },
  { file: '05-orbita-anterior', depth: -18, z: 50, pointer: 18, float: { duration: 6.5, delay: -2, soft: false } },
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
    const wideQuery = window.matchMedia('(min-width: 1280px)');
    const isWide = wideQuery.matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const section = (root.closest('section') ?? root) as HTMLElement;

    // En escritorio el recorrido acompana la salida del hero completo.
    // En movil se ancla a la composicion para que el efecto se vea mientras pasa.
    const trigger = isWide ? section : root;
    const start = isWide ? 'top top' : 'top bottom';
    let removePointer: (() => void) | undefined;

    const ctx = gsap.context(() => {
      gsap.from(layers, {
        opacity: 0,
        y: 24,
        scale: 0.97,
        duration: 0.78,
        ease: 'power3.out',
        stagger: 0.08,
      });
    }, root);

    // Profundidad al hacer scroll. En movil se exagera un poco porque la
    // composicion es mas pequena y el recorrido se nota menos.
    const depthFactor = isWide ? 1 : 1.5;
    layers.forEach((layer) => {
      const depth = Number(layer.dataset.depth ?? 0) * depthFactor;
      gsap.to(layer, {
        yPercent: depth,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start,
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    });

    // En movil la composicion entra con un zoom suave mientras aparece.
    if (!isWide) {
      gsap.fromTo(
        root,
        { scale: 0.94 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'center 60%',
            scrub: 0.5,
          },
        },
      );
    }

    // Seguimiento del puntero sobre la composicion, solo con mouse fino.
    // La composicion no captura clics: se escucha en la seccion y se filtra
    // por el rectangulo de la imagen.
    if (fine.matches) {
      const movers = layers.map((layer) => ({
        x: gsap.quickTo(layer, 'x', { duration: 0.55, ease: 'power2.out' }),
        y: gsap.quickTo(layer, 'y', { duration: 0.55, ease: 'power2.out' }),
        strength: Number(layer.dataset.pointer ?? 4),
      }));

      const onMove = (event: PointerEvent) => {
        const rect = root.getBoundingClientRect();
        const inside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;
        if (!inside) return;

        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;

        movers.forEach((mover) => {
          mover.x(nx * mover.strength * 2);
          mover.y(ny * mover.strength * 1.4);
        });
      };

      const onLeave = () => {
        movers.forEach((mover) => {
          mover.x(0);
          mover.y(0);
        });
      };

      section.addEventListener('pointermove', onMove, { passive: true });
      section.addEventListener('pointerleave', onLeave);
      removePointer = () => {
        section.removeEventListener('pointermove', onMove);
        section.removeEventListener('pointerleave', onLeave);
      };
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
      {LAYERS.map((layer) => {
        const float = 'float' in layer ? layer.float : null;

        return (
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
              className={`object-contain ${float ? (float.soft ? 'hero-float-soft' : 'hero-float') : ''}`}
              style={
                float
                  ? { animationDuration: `${float.duration}s`, animationDelay: `${float.delay}s` }
                  : undefined
              }
            />
          </div>
        );
      })}
    </div>
  );
}
