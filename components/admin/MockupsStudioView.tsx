'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Info, Layers } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { BagFinish } from '@/lib/types';
import { ASSETS } from '@/lib/links';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';

export function MockupsStudioView() {
  const { adminCoffees, activeLabel, labelDrafts } = useDemoStore();
  const [selectedCoffeeId, setSelectedCoffeeId] = useState<string>(adminCoffees[0]?.id ?? '');
  const [useActiveEditorLabel, setUseActiveEditorLabel] = useState(false);
  const [finish, setFinish] = useState<BagFinish>('azul-petroleo');

  const selectedCoffee =
    adminCoffees.find((c) => c.id === selectedCoffeeId) ?? adminCoffees[0];

  const displayLabel = useActiveEditorLabel
    ? activeLabel
    : labelDrafts[selectedCoffee.id] ?? labelConfigFromCoffee(selectedCoffee, 'es');

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Controles del mockup */}
        <section className="lg:col-span-5 bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-5">
          <div>
            <h2 className="font-gratitud-display text-lg font-bold text-[#222220]">
              Composición de empaque y etiqueta
            </h2>
            <p className="text-xs text-[#5A5A56] mt-1">
              La etiqueta SVG vive en una capa independiente sobre el empaque limpio con cordón.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="mk-coffee" className="block text-xs font-semibold text-[#444444] mb-1.5">
                Referencia de café
              </label>
              <select
                id="mk-coffee"
                disabled={useActiveEditorLabel}
                value={selectedCoffeeId}
                onChange={(e) => {
                  const id = e.target.value;
                  setSelectedCoffeeId(id);
                  const found = adminCoffees.find((c) => c.id === id);
                  if (found) setFinish(found.recommendedBag);
                }}
                className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg disabled:opacity-50"
              >
                {adminCoffees.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.commercialName} — {c.variety} ({c.presentation})
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#444444] cursor-pointer">
              <input
                type="checkbox"
                checked={useActiveEditorLabel}
                onChange={(e) => setUseActiveEditorLabel(e.target.checked)}
                className="mt-0.5 rounded border-[#444444]/30"
              />
              <span>
                Usar la etiqueta actualmente abierta en el <strong>Editor de Etiquetas SVG</strong> (
                {activeLabel.commercialReference})
              </span>
            </label>

            <div>
              <span className="block text-xs font-semibold text-[#444444] mb-2">
                Acabado del empaque
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { key: 'azul-petroleo', label: 'Azul petróleo' },
                    { key: 'transparente', label: 'Transparente' },
                    { key: 'navidad-rojo', label: 'Navidad (rojo)' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFinish(item.key)}
                    className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                      finish === item.key
                        ? 'bg-[#34483C] text-white border-[#34483C]'
                        : 'bg-[#F8F8F6] text-[#444444] border-[#E4E2DC] hover:border-[#444444]/40'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F8F8F6] border border-[#E4E2DC] text-xs text-[#444444] space-y-2">
            <p className="font-semibold text-[#222220] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
              Arquitectura por capas
            </p>
            <p>
              1. Base fotográfica limpia de estudio (box-pouch con cierre pull-tab, ojal metálico y cordón).
            </p>
            <p>
              2. Capa superior SVG independiente generada desde los datos sanitizados del catálogo y enlazada al cordón.
            </p>
          </div>
        </section>

        {/* Escenario de visualización del mockup */}
        <section className="lg:col-span-7 bg-[#F6F5F0] rounded-xl border border-[#E4E2DC] p-8 sm:p-12 flex flex-col items-center justify-center min-h-[460px]">
          <StudioBagMockup labelConfig={displayLabel} finish={finish} size="lg" />
          <div className="mt-6 text-center space-y-1">
            <p className="font-gratitud-display text-lg font-bold text-[#222220]">
              {displayLabel.commercialReference} · {displayLabel.variety}
            </p>
            <p className="text-xs text-[#5A5A56]">
              Empaque:{' '}
              {finish === 'azul-petroleo'
                ? 'Azul petróleo'
                : finish === 'transparente'
                  ? 'Transparente con granos visibles'
                  : 'Edición especial de Navidad'}
            </p>
          </div>
        </section>
      </div>

      {/* Estado honesto sobre composición fotográfica directa sobre iPhone */}
      <section className="bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
          <div className="space-y-1 text-xs text-[#444444]">
            <h3 className="font-gratitud-display text-base font-bold text-[#222220]">
              Estado de composición fotográfica y originales iPhone de referencia
            </h3>
            <p className="leading-relaxed">
              Las vistas públicas utilizan fotografías limpias de estudio del empaque combinadas
              con la capa SVG independiente en la tarjeta colgante. Las fotografías reales tomadas
              con iPhone muestran el empaque físico original con textos anteriores (CREATOR/FARM) y
              permanecen únicamente como referencia interna para la sesión fotográfica final de
              producción.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          {[
            {
              src: ASSETS.photos.bagAzulRef,
              title: 'Referencia física · Azul petróleo',
              caption: 'Foto iPhone original (solo referencia interna)',
            },
            {
              src: ASSETS.photos.bagTransparenteRefA,
              title: 'Referencia física · Transparente',
              caption: 'Foto iPhone original (solo referencia interna)',
            },
            {
              src: ASSETS.photos.bagNavidadRefA,
              title: 'Referencia física · Edición Navidad',
              caption: 'Foto iPhone original (solo referencia interna)',
            },
          ].map((ref) => (
            <figure key={ref.title} className="rounded-lg border border-[#E4E2DC] overflow-hidden bg-[#F8F8F6]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={ref.src}
                  alt={ref.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="p-3 text-xs">
                <p className="font-semibold text-[#222220]">{ref.title}</p>
                <p className="text-[11px] text-[#5A5A56]">{ref.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
