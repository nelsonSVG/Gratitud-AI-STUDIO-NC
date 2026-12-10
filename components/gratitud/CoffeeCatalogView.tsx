'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, Globe, Search } from 'lucide-react';
import { useCatalogStore } from '@/lib/catalog-store';
import { filterPublicCoffees } from '@/lib/catalog-logic';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import { CoffeeOrderConfigurator } from '@/components/shared/CoffeeOrderConfigurator';
import { ProductAvailabilityBadge } from '@/components/shared/ProductAvailabilityBadge';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';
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
  const { publicCoffees, labelDrafts } = useCatalogStore();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [bagOverride, setBagOverride] = useState<BagFinish | 'auto'>('auto');

  const filterTabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: 'Todos' },
    ...BASE_FILTER_TABS,
  ];

  const filtered = useMemo(
    () => filterPublicCoffees(publicCoffees, query, filter),
    [publicCoffees, query, filter]
  );

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        {/* CABECERA DEL CATÁLOGO CON ILUSTRACIÓN BOTÁNICA */}
        <EditorialSection tone="white" containerClassName="py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 max-w-3xl">
              <SectionKicker>
                Gratitud Coffee · Catálogo
              </SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Nuestros cafés de ultra especialidad y de competencia"
                accentColorClass="text-[#FF6100]"
              />
              <p className="editorial-lead text-base sm:text-xl text-[#56554E] max-w-[54ch]">
                Elige cada referencia en grano entero o molida exactamente para tu técnica
                (Espresso, V60, Origami, Moka, AeroPress, Prensa Francesa o Cold Brew) y envía tu
                solicitud directa a Felipe por WhatsApp.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <VisualArtwork name="solarCoffee" className="w-64 sm:w-80" />
            </div>
          </div>

          {/* Barra de filtros + Buscador + Selector visual de empaque */}
          <div className="mt-10 pt-6 border-t border-[#DDD8CE] flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrar catálogo de cafés">
              {filterTabs.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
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
                  className="w-full bg-transparent border-0 border-b border-[#DDD8CE] py-2 pr-9 text-sm text-[#20201D] placeholder:text-[#56554E]/60 focus:outline-none focus:border-[#FF6100]"
                />
                <Search
                  className="w-4 h-4 text-[#56554E] absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <label className="flex items-center gap-3 text-xs">
                <span className="editorial-meta text-[11px] uppercase text-[#56554E] whitespace-nowrap">
                  Empaque
                </span>
                <select
                  value={bagOverride}
                  onChange={(e) => setBagOverride(e.target.value as BagFinish | 'auto')}
                  className="bg-white border-0 border-b border-[#DDD8CE] py-2 pr-4 text-xs font-semibold text-[#20201D] focus:outline-none focus:border-[#FF6100]"
                >
                  <option value="auto">Recomendado oficial</option>
                  <option value="azul-petroleo">Azul petróleo</option>
                  <option value="transparente">Transparente</option>
                  <option value="navidad-rojo">Rojo (Ed. Navidad)</option>
                </select>
              </label>
            </div>
          </div>
        </EditorialSection>

        {/* GRID DE PRODUCTOS CON FICHA PROPIA + SELECTOR DE GRANO/MOLIENDA */}
        <EditorialSection tone="paper" containerClassName="py-12 lg:py-16">
          {filtered.length === 0 ? (
            <div className="rounded-[20px] border border-[#DDD8CE] bg-white p-12 space-y-4">
              <h2 className="editorial-subheading text-xl text-[#20201D]">
                Sin coincidencias en el catálogo
              </h2>
              <p className="editorial-body text-sm text-[#56554E]">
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
            <div data-reveal-group className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((coffee, idx) => {
                const finish = bagOverride === 'auto' ? coffee.recommendedBag : bagOverride;
                const activeDraft = labelDrafts[coffee.id] ?? labelConfigFromCoffee(coffee, 'es');
                return (
                  <article
                    key={coffee.id}
                    data-gsap-bag
                    className="rounded-[20px] border border-[#DDD8CE] bg-white p-6 flex flex-col justify-between transition-colors hover:border-[#FF6100]/65"
                  >
                    <div className="space-y-4">
                      <Link
                        href={ROUTES.gratitud.coffeePdp(coffee.id)}
                        className="block rounded-[14px] py-5 px-3 bg-[#F8F7F2] flex items-center justify-center group"
                      >
                        <StudioBagMockup
                          labelConfig={activeDraft}
                          finish={finish}
                          size="md"
                          priority={idx < 3}
                          className="transition-transform duration-200 group-hover:-translate-y-1"
                        />
                      </Link>

                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#FF6100]">
                          {coffee.edition || 'Selección de especialidad'}
                        </p>
                        <div className="flex items-baseline justify-between gap-2">
                          <h2 className="editorial-subheading text-2xl uppercase tracking-tight text-[#20201D]">
                            <Link
                              href={ROUTES.gratitud.coffeePdp(coffee.id)}
                              className="hover:text-[#FF6100] transition-colors"
                            >
                              {coffee.commercialName}
                            </Link>
                          </h2>
                          <Link
                            href={ROUTES.gratitud.coffeePdp(coffee.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D3A52] hover:text-[#FF6100] whitespace-nowrap"
                          >
                            Ver ficha
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                          </Link>
                        </div>
                        <div className="flex items-baseline justify-between gap-3 pt-1">
                          {coffee.availability && coffee.availability !== 'available' ? (
                            <ProductAvailabilityBadge availability={coffee.availability} />
                          ) : coffee.priceLabel.startsWith('$') ? (
                            <p className="text-xl font-extrabold tracking-[-0.03em] tabular-nums text-[#20201D]">
                              {coffee.priceLabel}
                            </p>
                          ) : (
                            <p className="text-sm text-[#56554E]">{coffee.priceLabel}</p>
                          )}
                          <p className="text-xs text-[#56554E]">{coffee.presentation}</p>
                        </div>
                        {coffee.availability && coffee.availability !== 'available' && coffee.priceLabel.startsWith('$') && (
                          <p className="text-sm font-semibold tabular-nums text-[#56554E]">{coffee.priceLabel}</p>
                        )}
                        <p className="text-xs font-semibold text-[#20201D]">{coffee.variety}</p>
                        <p className="text-xs text-[#56554E]">{coffee.process}</p>
                      </div>

                      <p className="text-xs sm:text-sm text-[#56554E] pt-3 border-t border-[#DDD8CE]">
                        <span className="font-semibold text-[#20201D] mr-1.5">Notas en taza:</span>
                        {coffee.tastingNotes}
                      </p>

                      {coffee.region && (
                        <p className="text-xs text-[#56554E]">
                          Origen: {[coffee.region, coffee.country].filter(Boolean).join(', ')}
                        </p>
                      )}

                      {coffee.duplicateReviewGroup && (
                        <div className="p-3 rounded-[12px] bg-[#FFF1E8] border border-[#FF6100]/30 text-xs flex items-start gap-2">
                          <AlertCircle
                            className="w-4 h-4 text-[#FF6100] shrink-0 mt-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="text-xs text-[#56554E]">
                            Lote de edición limitada. Consulta disponibilidad antes de pedir.
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-5">
                      {coffee.availability && coffee.availability !== 'available' ? (
                        <div className="rounded-[12px] bg-[#F1EDE4] px-4 py-3">
                          <p className="text-xs text-[#56554E]">
                            {coffee.availability === 'sold_out'
                              ? 'Se agotó por ahora. Escríbenos y te avisamos cuando vuelva.'
                              : 'Todavía no está a la venta. Escríbenos si quieres que te avisemos.'}
                          </p>
                        </div>
                      ) : <CoffeeOrderConfigurator coffee={coffee} variant="compact" />}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="mt-12 flex flex-col justify-between gap-5 border-t border-[var(--color-rule)] pt-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="editorial-subheading text-xl">También en Gratitud Coffee</h2>
              <p className="mt-2 text-sm text-[var(--color-ink-muted)]">Conoce el Meditation Kit o descubre una cata guiada con Felipe.</p>
            </div>
            <div className="flex flex-wrap gap-5 text-sm font-semibold text-[var(--brand-petrol)]">
              <Link href={ROUTES.gratitud.meditationKitLanding} className="py-3 transition-colors hover:text-[var(--brand-orange)]">Meditation Kit</Link>
              <Link href={ROUTES.gratitud.catas} className="py-3 transition-colors hover:text-[var(--brand-orange)]">Explorar catas</Link>
            </div>
          </div>

          {/* Bloque institucional / internacional */}
          <div className="mt-16">
            <CelestialDivider symbol="orbit" />
            <div className="mt-10 rounded-[20px] border border-[#DDD8CE] bg-white p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <SectionKicker>Oficinas, regalos corporativos y consultas del exterior</SectionKicker>
                <EditorialHeadline
                  size="card"
                  before="Cotizaciones a medida y"
                  accent="lotes institucionales"
                  accentStyle="italic"
                  accentColorClass="text-[#0D3A52]"
                />
                <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                  Coordinamos bolsas en grano o molido por volumen para equipos y eventos. Las
                  consultas internacionales se atienden exclusivamente bajo cotización directa con Felipe.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  'Hola Felipe, deseo solicitar una cotización para pedido institucional o consulta internacional de Gratitud Coffee.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="oryzo-pill-cta inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap shrink-0"
              >
                <Globe className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                Solicitar cotización
              </a>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
