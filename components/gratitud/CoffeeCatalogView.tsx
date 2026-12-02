'use client';

import React, { useMemo, useState } from 'react';
import { AlertCircle, Globe, MessageCircle, Search } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { filterPublicCoffees } from '@/lib/catalog-logic';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { buildWhatsAppUrl } from '@/lib/links';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  CoffeeSunMandalaArt,
  HolisticPlate,
  OriginMountainSunArt,
} from '@/components/shared/HolisticLineArt';
import { BagFinish } from '@/lib/types';

type FilterTab = 'all' | '250g' | '150g' | 'competencia' | 'hidro-honey' | 'decaf' | 'christmas';

const BASE_FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: '250g', label: '250 g' },
  { key: '150g', label: '150 g Competencia' },
  { key: 'hidro-honey', label: 'HidroHoney' },
  { key: 'decaf', label: 'Decaf' },
  { key: 'christmas', label: 'Christmas Edition' },
];

export function CoffeeCatalogView() {
  const { publicCoffees, labelDrafts } = useDemoStore();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [bagOverride, setBagOverride] = useState<BagFinish | 'auto'>('auto');

  const filterTabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: `Todos (${publicCoffees.length})` },
    ...BASE_FILTER_TABS,
  ];

  const filtered = useMemo(
    () => filterPublicCoffees(publicCoffees, query, filter),
    [publicCoffees, query, filter]
  );

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F6F5F0] text-[#222220]">
        {/* CABECERA LUMINOSA DEL CATÁLOGO */}
        <section className="bg-white border-b border-dashed border-[#D6D1C7]">
          <div className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4 max-w-3xl">
                <p className="oryzo-label text-xs text-[#C24600]">
                  Catálogo demostrativo · Gratitud Coffee
                </p>
                <h1 className="oryzo-display text-4xl sm:text-5xl lg:text-[3.4rem] text-[#222220] text-balance">
                  Nuestros cafés de especialidad
                </h1>
                <p className="oryzo-body-lead text-base sm:text-xl text-[#5A5A56]">
                  Selección fiel a las {publicCoffees.length} referencias del catálogo base. Todos los
                  productos se presentan como ejemplos de portafolio mientras se confirman precios
                  definitivos y existencias.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <HolisticPlate className="w-full sm:w-auto sm:min-w-[230px] px-6 py-5" label="COSECHA Y RITUAL">
                  <CoffeeSunMandalaArt className="w-28 h-28" />
                </HolisticPlate>
              </div>
            </div>

            {/* Filtros + Input underline */}
            <div className="mt-10 pt-6 border-t border-dashed border-[#D6D1C7] flex flex-col xl:flex-row xl:items-end justify-between gap-6">
              <div className="flex flex-wrap items-center gap-2">
                {filterTabs.map((tab) => {
                  const active = filter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setFilter(tab.key)}
                      className={
                        active
                          ? 'oryzo-pill-cta px-4 py-2 text-xs whitespace-nowrap'
                          : 'oryzo-ghost-btn px-4 py-2 text-xs whitespace-nowrap'
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end gap-5">
                <div className="relative w-full sm:w-72">
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar variedad, nota o nombre..."
                    aria-label="Buscar café en el catálogo"
                    className="w-full rounded-none bg-transparent border-0 border-b border-[#D6D1C7] py-2 pr-9 text-sm text-[#222220] placeholder:text-[#5A5A56]/60 focus:outline-none focus:border-[#34483C]"
                  />
                  <Search
                    className="w-4 h-4 text-[#5A5A56] absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <label className="flex items-center gap-3 text-xs">
                  <span className="oryzo-label text-[11px] text-[#5A5A56] whitespace-nowrap">
                    Vista empaque
                  </span>
                  <select
                    value={bagOverride}
                    onChange={(e) => setBagOverride(e.target.value as BagFinish | 'auto')}
                    className="rounded-none bg-white border-0 border-b border-[#D6D1C7] py-2 pr-4 text-xs oryzo-label text-[#222220] focus:outline-none focus:border-[#34483C]"
                  >
                    <option value="auto">RECOMENDADO</option>
                    <option value="azul-petroleo">AZUL PETRÓLEO</option>
                    <option value="transparente">TRANSPARENTE</option>
                    <option value="navidad-rojo">ROJO (SOLO ED. NAVIDAD)</option>
                  </select>
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* GRID LUMINOSO DE REFERENCIAS CON MOCKUPS SOBRE BLANCO */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          {filtered.length === 0 ? (
            <div className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-12 space-y-4">
              <h2 className="oryzo-heading-sm text-xl text-[#222220]">
                Sin coincidencias en el catálogo
              </h2>
              <p className="oryzo-body text-sm text-[#5A5A56]">
                No encontramos referencias que coincidan con tu búsqueda actual.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
                className="oryzo-pill-cta px-5 py-2.5 text-xs"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
              {filtered.map((coffee, idx) => {
                const finish = bagOverride === 'auto' ? coffee.recommendedBag : bagOverride;
                const activeDraft = labelDrafts[coffee.id] ?? labelConfigFromCoffee(coffee, 'es');
                return (
                  <article
                    key={coffee.id}
                    data-gsap-bag
                    className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 flex flex-col justify-between transition-colors hover:border-[#34483C]"
                  >
                    <div>
                      <div className="rounded-[10px] py-5 px-3 flex items-center justify-center mb-5 bg-[#F6F5F0]">
                        <StudioBagMockup
                          labelConfig={activeDraft}
                          finish={finish}
                          size="md"
                          priority={idx < 3}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="oryzo-label text-[11px] text-[#C24600]">
                          {coffee.edition || 'Selección de especialidad'}
                        </span>
                        <span className="font-data oryzo-label text-xs text-[#222220]">
                          {coffee.presentation}
                        </span>
                      </div>

                      <h2 className="oryzo-heading-sm text-2xl text-[#222220] mt-2">
                        {coffee.commercialName}
                      </h2>

                      <dl className="mt-4 pt-4 border-t border-dashed border-[#D6D1C7] space-y-2 text-xs">
                        <div className="flex justify-between gap-3">
                          <dt className="oryzo-label text-[11px] text-[#5A5A56]">Variedad</dt>
                          <dd className="oryzo-label text-[11px] text-[#222220] text-right">
                            {coffee.variety}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="oryzo-label text-[11px] text-[#5A5A56]">Proceso</dt>
                          <dd className="oryzo-body text-xs text-[#222220]/90 text-right">
                            {coffee.process}
                          </dd>
                        </div>
                        {coffee.region && (
                          <div className="flex justify-between gap-3">
                            <dt className="oryzo-label text-[11px] text-[#5A5A56]">Región</dt>
                            <dd className="oryzo-body text-xs text-[#222220]/90 text-right">
                              {[coffee.region, coffee.country].filter(Boolean).join(', ')}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <p className="mt-4 pt-4 border-t border-dashed border-[#D6D1C7] oryzo-body text-xs sm:text-sm text-[#5A5A56]">
                        <span className="oryzo-label text-[10px] text-[#222220] mr-2">Notas:</span>
                        {coffee.tastingNotes}
                      </p>

                      {coffee.duplicateReviewGroup && (
                        <div className="mt-4 p-3 rounded-[12px] bg-[#FAF7F2] border border-dashed border-[#C24600]/40 text-xs flex items-start gap-2">
                          <AlertCircle
                            className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="oryzo-body text-xs text-[#5A5A56]">
                            Referencia en revisión editorial (posible diseño alterno con otra etiqueta
                            Decaf).
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-dashed border-[#D6D1C7] flex items-center justify-between gap-3">
                      <span className="oryzo-legal text-[10px] text-[#5A5A56]">
                        {coffee.priceLabel}
                      </span>
                      <a
                        href={buildWhatsAppUrl(
                          `Hola Gratitud Coffee, quiero consultar disponibilidad y precio de ${coffee.commercialName} (${coffee.variety}, ${coffee.presentation}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="oryzo-pill-cta inline-flex items-center gap-1.5 px-4 py-2 text-xs whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        Consultar
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Solicitudes internacionales e institucionales */}
          <div className="mt-14 rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 max-w-2xl">
              <HolisticPlate className="p-3.5 shrink-0 self-start">
                <OriginMountainSunArt className="w-20 h-20" />
              </HolisticPlate>
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 oryzo-label text-xs text-[#C24600]">
                  <Globe className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  Venta institucional y solicitudes internacionales
                </div>
                <h2 className="oryzo-heading-sm text-2xl text-[#222220]">
                  Cotizaciones a medida para empresas y consultas del exterior
                </h2>
                <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                  Las solicitudes internacionales se gestionan exclusivamente como solicitud de
                  cotización; no implican exportación ni envío internacional garantizado desde este sitio.
                </p>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hola Gratitud Coffee, deseo solicitar una cotización para pedido institucional o consulta internacional.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="oryzo-pill-cta inline-flex items-center justify-center px-6 py-3.5 text-xs whitespace-nowrap shrink-0"
            >
              Solicitar cotización
            </a>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
