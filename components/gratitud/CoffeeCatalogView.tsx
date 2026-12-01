'use client';

import React, { useMemo, useState } from 'react';
import { AlertCircle, Globe, MessageCircle, Search } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { filterPublicCoffees } from '@/lib/catalog-logic';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { buildWhatsAppUrl } from '@/lib/links';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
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
    <main className="flex-1 bg-[#F6F5F0] text-[#2C2C2A]">
      <section className="border-b border-[#444444]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600] mb-2">
            Catálogo demostrativo · Gratitud Coffee
          </p>
          <h1 className="font-gratitud-display text-3xl sm:text-4xl font-bold text-[#222220] text-balance">
            Nuestros cafés de especialidad
          </h1>
          <p className="text-sm sm:text-base text-[#444444] mt-3 max-w-2xl leading-relaxed">
            Selección fiel a las {publicCoffees.length} referencias del catálogo base. Todos los productos se presentan
            como ejemplos de portafolio mientras se confirman precios definitivos y existencias.
          </p>

          {/* Barra de búsqueda y filtros */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 bg-[#F6F5F0] p-1 rounded-lg border border-[#444444]/12">
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    filter === tab.key
                      ? 'bg-[#34483C] text-[#F6F5F0]'
                      : 'text-[#444444] hover:text-[#222220]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-[#5A5A56] absolute left-3 top-1/2 -translate-y-1/2"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar variedad, nota o nombre..."
                  aria-label="Buscar café en el catálogo"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-[#F6F5F0] border border-[#444444]/20 rounded-lg focus:outline-none focus:border-[#C24600]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-[#444444]">
                <span className="whitespace-nowrap">Vista empaque:</span>
                <select
                  value={bagOverride}
                  onChange={(e) => setBagOverride(e.target.value as BagFinish | 'auto')}
                  className="px-2.5 py-2 text-xs bg-[#F6F5F0] border border-[#444444]/20 rounded-lg"
                >
                  <option value="auto">Recomendado</option>
                  <option value="azul-petroleo">Azul petróleo</option>
                  <option value="transparente">Transparente</option>
                  <option value="navidad-rojo">Rojo (solo ed. Navidad)</option>
                </select>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de productos */}
      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#444444]/12 p-10 text-center">
              <p className="font-semibold text-[#222220]">
                No encontramos referencias que coincidan con tu búsqueda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#34483C] rounded-lg"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((coffee, idx) => {
                const finish = bagOverride === 'auto' ? coffee.recommendedBag : bagOverride;
                const activeDraft = labelDrafts[coffee.id] ?? labelConfigFromCoffee(coffee, 'es');
                return (
                  <article
                    key={coffee.id}
                    className="bg-white rounded-xl border border-[#444444]/12 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="bg-[#F6F5F0] rounded-lg py-5 px-3 flex items-center justify-center mb-5">
                        <StudioBagMockup
                          labelConfig={activeDraft}
                          finish={finish}
                          size="md"
                          priority={idx < 3}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 text-xs text-[#5A5A56]">
                        <span>{coffee.edition || 'Selección de especialidad'}</span>
                        <span className="font-data font-semibold text-[#222220]">
                          {coffee.presentation}
                        </span>
                      </div>

                      <h2 className="font-gratitud-display text-xl font-bold text-[#222220] mt-1">
                        {coffee.commercialName}
                      </h2>

                      <dl className="mt-3 space-y-1.5 text-xs text-[#444444]">
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#5A5A56]">Variedad</dt>
                          <dd className="font-semibold text-right">{coffee.variety}</dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#5A5A56]">Proceso</dt>
                          <dd className="text-right">{coffee.process}</dd>
                        </div>
                        {coffee.region && (
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#5A5A56]">Región</dt>
                            <dd className="text-right">
                              {[coffee.region, coffee.country].filter(Boolean).join(', ')}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <p className="mt-3 pt-3 border-t border-[#444444]/10 text-xs italic text-[#444444]">
                        Notas: {coffee.tastingNotes}
                      </p>

                      {coffee.duplicateReviewGroup && (
                        <div className="mt-3 p-2.5 rounded-lg bg-[#FFF1E8] text-[#8F3300] text-[11px] flex items-start gap-2">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                          <span>
                            Referencia en revisión editorial (posible diseño alterno con otra etiqueta Decaf).
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#444444]/12 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#5A5A56]">{coffee.priceLabel}</span>
                      <a
                        href={buildWhatsAppUrl(
                          `Hola Gratitud Coffee, quiero consultar disponibilidad y precio de ${coffee.commercialName} (${coffee.variety}, ${coffee.presentation}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#34483C] hover:bg-[#27372D] rounded-lg transition-colors whitespace-nowrap"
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
          <div className="mt-12 bg-white rounded-2xl border border-[#444444]/12 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C24600]">
                <Globe className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Venta institucional y solicitudes internacionales
              </div>
              <h2 className="font-gratitud-display text-xl font-bold text-[#222220]">
                Cotizaciones a medida para empresas y consultas del exterior
              </h2>
              <p className="text-sm text-[#444444] leading-relaxed">
                Las solicitudes internacionales se gestionan exclusivamente como solicitud de
                cotización; no implican exportación ni envío internacional garantizado desde este sitio.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hola Gratitud Coffee, deseo solicitar una cotización para pedido institucional o consulta internacional.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#C24600] hover:bg-[#A63B00] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Solicitar cotización
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
