'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useCatalogStore } from '@/lib/catalog-store';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { ROUTES } from '@/lib/links';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { CoffeeOrderConfigurator } from '@/components/shared/CoffeeOrderConfigurator';
import {
  CelestialDivider,
  EditorialBreadcrumbs,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

function getRitualStoryForCoffee(variety: string, edition?: string): string {
  if (edition?.toLowerCase().includes('christmas')) {
    return 'Una edición de temporada pensada para mesas celebradas sin prisa: vibrante en fruta roja, floral en aroma y acogedora en cacao dulce.';
  }
  if (edition?.toLowerCase().includes('competencia')) {
    return 'Microlote en presentación de 150 g orientado a métodos de precisión como V60 u Origami, donde cada vertido revela capas aromáticas limpias y persistentes.';
  }
  if (edition?.toLowerCase().includes('decaf')) {
    return 'Ideal para el ritual de la tarde o la meditación nocturna cuando buscas todo el carácter sensorial del café de especialidad sin cafeína.';
  }
  if (variety.toLowerCase().includes('pink bourbon') || edition?.toLowerCase().includes('blend')) {
    return 'Nuestro encuentro de orígenes en bolsa transparente: cuerpo cremoso y equilibrio dulce diseñado para acompañar conversaciones diarias en casa o en oficina.';
  }
  return 'Tostado para revelar la expresión limpia del origen y acompañar tus mañanas de lectura, respiración o encuentro con una taza memorable.';
}

export function CoffeePdpView({ slug }: { slug: string }) {
  const { publicCoffees, labelDrafts } = useCatalogStore();

  const coffee = useMemo(
    () => publicCoffees.find((item) => item.id === slug),
    [publicCoffees, slug]
  );

  const relatedCoffees = useMemo(
    () => publicCoffees.filter((item) => item.id !== slug).slice(0, 3),
    [publicCoffees, slug]
  );

  if (!coffee) {
    return (
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        <EditorialSection tone="paper" borderBottom={false} containerClassName="py-20 text-center space-y-5">
          <SectionKicker>Catálogo · Gratitud Coffee</SectionKicker>
          <EditorialHeadline
            as="h1"
            size="section"
            before="No encontramos ese microlote"
            accent="en la selección actual"
            accentStyle="italic"
          />
          <p className="editorial-body text-base text-[#56554E] max-w-md mx-auto">
            Puedes volver al catálogo para explorar nuestros cafés en grano o molido.
          </p>
          <div>
            <Link
              href={ROUTES.gratitud.cafes}
              className="oryzo-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-sm"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              Volver al catálogo
            </Link>
          </div>
        </EditorialSection>
      </main>
    );
  }

  const activeDraft = labelDrafts[coffee.id] ?? labelConfigFromCoffee(coffee, 'es');

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        <EditorialSection tone="paper" containerClassName="py-10 lg:py-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <EditorialBreadcrumbs
              items={[
                { label: 'Gratitud Coffee', href: ROUTES.gratitud.home },
                { label: 'Cafés', href: ROUTES.gratitud.cafes },
                { label: coffee.commercialName },
              ]}
            />
            <Link
              href={ROUTES.gratitud.cafes}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#56554E] hover:text-[#FF6100]"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              Todos los cafés
            </Link>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Galería / Mockup oficial de estudio */}
            <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-24">
              <div className="relative rounded-[24px] border border-[#DDD8CE] bg-white p-8 sm:p-12 flex flex-col items-center justify-center">
                <StudioBagMockup
                  labelConfig={activeDraft}
                  finish={coffee.recommendedBag}
                  size="lg"
                  priority
                />
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-b border-[#DDD8CE] py-5">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#56554E]">
                    Variedad
                  </dt>
                  <dd className="editorial-subheading text-sm text-[#20201D] mt-1">{coffee.variety}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#56554E]">
                    Presentación
                  </dt>
                  <dd className="font-data text-sm font-semibold text-[#20201D] mt-1">
                    {coffee.presentation}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#56554E]">
                    Origen
                  </dt>
                  <dd className="editorial-subheading text-sm text-[#20201D] mt-1">
                    {coffee.region ? `${coffee.region}, ${coffee.country ?? 'Colombia'}` : 'Colombia'}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Información persuasiva + Configurador de molienda y WhatsApp Felipe */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <SectionKicker>
                  {coffee.edition || 'Microlote de especialidad'} · {coffee.priceLabel}
                </SectionKicker>
                <EditorialHeadline
                  as="h1"
                  size="section"
                  before={coffee.commercialName.toUpperCase()}
                  accent={coffee.variety}
                  accentStyle="italic"
                  accentColorClass="text-[#FF6100]"
                />
                <p className="editorial-lead text-base sm:text-lg text-[#56554E]">
                  {getRitualStoryForCoffee(coffee.variety, coffee.edition)}
                </p>
              </div>

              <div className="space-y-3 py-5 border-t border-b border-[#DDD8CE]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#56554E]">
                    Perfil sensorial en taza
                  </p>
                  <p className="editorial-subheading text-base text-[#20201D] mt-1">
                    {coffee.tastingNotes}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#56554E]">
                    Beneficio y proceso
                  </p>
                  <p className="editorial-body text-sm text-[#56554E] mt-1">{coffee.process}</p>
                </div>
              </div>

              {coffee.comingSoon ? (
                <div className="rounded-[16px] border border-[#DDD8CE] bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FF6100]">Disponible próximamente</p>
                  <p className="mt-2 text-sm text-[#56554E]">
                    Este café todavía no está a la venta. Escríbenos por WhatsApp si quieres que te avisemos cuando llegue.
                  </p>
                </div>
              ) : <CoffeeOrderConfigurator coffee={coffee} variant="full" />}
              <div className="flex items-start gap-3 text-xs text-[#56554E] pt-1">
                <Sparkles className="w-4 h-4 text-[#FF6100] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                <p>
                  ¿No sabes qué técnica elegir o quieres combinarlo con el{' '}
                  <Link href={ROUTES.gratitud.meditationKitLanding} className="font-semibold text-[#0D3A52] underline underline-offset-4 hover:text-[#FF6100]">
                    Meditation Kit
                  </Link>
                  ? Felipe te orienta directamente al abrir tu solicitud por WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* Referencias relacionadas */}
        <EditorialSection tone="white" borderBottom={false} containerClassName="py-14 lg:py-20">
          <CelestialDivider symbol="orbit" />
          <div className="pt-10 space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-2">
                <SectionKicker>Sigue explorando</SectionKicker>
                <EditorialHeadline
                  size="card"
                  before="Otros perfiles para"
                  accent="tu barra en casa"
                  accentStyle="italic"
                />
              </div>
              <Link
                href={ROUTES.gratitud.cafes}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D3A52] hover:text-[#FF6100]"
              >
                Ver todos
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-3 gap-8">
              {relatedCoffees.map((rel) => (
                <Link
                  key={rel.id}
                  href={ROUTES.gratitud.coffeePdp(rel.id)}
                  className="group block text-center space-y-2"
                >
                  <div className="py-5 px-3 rounded-[16px] bg-[#F8F7F2] flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-1">
                    <StudioBagMockup
                      labelConfig={labelDrafts[rel.id] ?? labelConfigFromCoffee(rel, 'es')}
                      finish={rel.recommendedBag}
                      size="sm"
                    />
                  </div>
                  <h3 className="editorial-subheading text-lg uppercase tracking-tight text-[#20201D] group-hover:text-[#FF6100]">
                    {rel.commercialName}
                  </h3>
                  <p className="text-xs text-[#56554E]">
                    {rel.variety} · {rel.presentation}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
