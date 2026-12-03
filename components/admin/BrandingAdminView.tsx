'use client';

import React from 'react';
import Image from 'next/image';
import { VISUAL_ARTWORK } from '@/lib/visual-assets';
import { ASSETS } from '@/lib/links';

const BRAND_SWATCHES = [
  {
    name: 'Naranja Gratitud',
    hex: '#FF6100',
    token: '--brand-orange',
    usage: 'Naranja único de Gratitud Coffee: textos, botones, iconos, bordes, símbolo Phi y line-art. Los botones usan texto blanco por decisión de marca.',
  },
  {
    name: 'Dorado Almas',
    hex: '#856632',
    token: '--almas-gold',
    usage: 'Todas las ilustraciones line-art, divisores y acentos de Almas en Gratitud y Almas Aliadas.',
  },
  {
    name: 'Gris Logos Oficial',
    hex: '#444444',
    token: '--brand-gray',
    usage: 'Gris complementario oficial de los logos de Gratitud Coffee y Almas en Gratitud.',
  },
  {
    name: 'Azul Petróleo Bolsas',
    hex: '#0D3A52',
    token: '--brand-petrol',
    usage: 'Empaque azul petróleo y fondo focal de Catas (con line-art en blanco #FFFFFF).',
  },
  {
    name: 'Papel Gratitud',
    hex: '#F8F7F2',
    token: '--color-canvas',
    usage: 'Superficie principal de Gratitud Coffee y fondo del favicon oficial.',
  },
  {
    name: 'Marfil Almas',
    hex: '#FAF7F2',
    token: '--color-canvas-almas',
    usage: 'Superficie cálida principal de Almas en Gratitud.',
  },
  {
    name: 'Noche Cálida',
    hex: '#221E19',
    token: '--almas-night',
    usage: 'Fondo oscuro para experiencias 2027 y bloques focales de Almas (con dorado #C6A56D).',
  },
  {
    name: 'Tinta Carbón',
    hex: '#20201D',
    token: '--color-ink',
    usage: 'Titulares y texto principal sobre fondos claros.',
  },
];

const SYSTEM_RULES = [
  {
    title: 'Color en componentes y enlaces',
    detail:
      'Gratitud Coffee usa #FF6100, sin naranjas quemados ni duraznos alternativos. Almas usa #856632 sobre claro y #C6A56D sobre noche cálida. Cada enlace entre marcas conserva el color de la marca de destino. Los estados hover usan brillo o tinta neutra, no otro acento.',
  },
  {
    title: 'Color por marca en ilustraciones',
    detail:
      'Gratitud Coffee usa siempre #FF6100 sobre fondos claros y #FFFFFF sobre azul petróleo (#0D3A52). Almas en Gratitud usa siempre #856632 sobre marfil/blanco y #C6A56D sobre noche cálida.',
  },
  {
    title: 'Favicon y símbolo Phi (φ)',
    detail:
      'El favicon oficial (app/icon.svg) y la taza del Hero del Buda usan el símbolo oficial Phi de BRANDING/SVG/SIMBOLO 3.svg en #FF6100.',
  },
  {
    title: 'Tipografía unificada',
    detail:
      'Titulares con Archivo (700) + acento Bodoni Moda italic o Dancing Script; lectura en Source Sans 3. Nunca mezclar estilos sin jerarquía.',
  },
  {
    title: 'Proporción fotográfica 1:1',
    detail:
      'Las fotografías editoriales de secciones, catas y tarjetas destacadas usan relación 1:1 para equilibrar presencia frente al line-art.',
  },
];

export function BrandingAdminView() {
  const artworks = Object.entries(VISUAL_ARTWORK);

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-[#E4E2DC] bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E2DC] pb-4">
          <div>
            <h2 className="editorial-subheading text-lg text-[#222220]">
              Paleta oficial y tokens CSS
            </h2>
            <p className="text-xs text-[#5A5A56] mt-0.5">
              Definidos en app/globals.css y documentados en handoff/sistema-visual.md
            </p>
          </div>
          <div className="flex items-center gap-3">
            <img
              src={ASSETS.logos.simbolo}
              alt="Símbolo oficial Phi"
              className="w-8 h-8 object-contain"
              referrerPolicy="no-referrer"
            />
            <img
              src={ASSETS.logos.gratitud}
              alt="Logo Gratitud Coffee"
              className="h-6 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <img
              src={ASSETS.logos.almas}
              alt="Logo Almas en Gratitud"
              className="h-6 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BRAND_SWATCHES.map((swatch) => (
            <div
              key={swatch.hex}
              className="rounded-xl border border-[#E4E2DC] bg-[#F8F8F6] overflow-hidden flex flex-col"
            >
              <div
                className="h-16 w-full border-b border-[#E4E2DC]"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="p-3.5 space-y-1 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#222220]">{swatch.name}</p>
                  <code className="font-data text-[11px] font-semibold text-[#444444]">
                    {swatch.hex}
                  </code>
                </div>
                <p className="font-data text-[10px] text-[#6E6D66]">{swatch.token}</p>
                <p className="text-[11px] text-[#5A5A56] leading-snug pt-1">{swatch.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-[#E4E2DC] bg-white p-6 space-y-4">
        <h2 className="editorial-subheading text-lg text-[#222220]">
          Reglas de coherencia visual
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {SYSTEM_RULES.map((rule) => (
            <div
              key={rule.title}
              className="rounded-xl border border-[#E4E2DC] bg-[#F8F8F6] p-4 space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-[#222220]">{rule.title}</h3>
              <p className="text-xs text-[#5A5A56] leading-relaxed">{rule.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-[#E4E2DC] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="editorial-subheading text-lg text-[#222220]">
            Catálogo de ilustraciones line-art ({artworks.length})
          </h2>
          <span className="text-xs text-[#5A5A56]">Fuente: lib/visual-assets.ts</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {artworks.map(([key, item]) => (
            <div
              key={key}
              className="rounded-xl border border-[#E4E2DC] bg-[#F8F8F6] p-4 flex flex-col gap-3"
            >
              <div
                className={`relative aspect-square w-full rounded-lg border border-[#E4E2DC] overflow-hidden ${
                  key === 'catasCuppingWhite' ? 'bg-[#0D3A52]' : 'bg-white'
                }`}
              >
                {item.src ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    unoptimized
                    sizes="280px"
                    className={`object-contain p-3 ${
                      key === 'catasCuppingWhite' ? '' : 'engraving-knockout'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                ) : null}
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <code className="font-data text-xs font-semibold text-[#222220]">{key}</code>
                  <span className="font-data text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#E4E2DC] text-[#444444]">
                    {item.promptId}
                  </span>
                </div>
                <p className="text-[11px] text-[#5A5A56] leading-snug">{item.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
