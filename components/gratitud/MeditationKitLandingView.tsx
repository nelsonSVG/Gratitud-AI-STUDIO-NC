'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, HelpCircle, MessageCircle, QrCode, ShoppingBag } from 'lucide-react';
import { MEDITATION_KIT } from '@/lib/data/shared';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { useCatalogStore } from '@/lib/catalog-store';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function MeditationKitLandingView() {
  const { addToOrderBag, setIsBagOpen } = useCatalogStore();
  const [added, setAdded] = useState(false);

  const handleAddKit = () => {
    addToOrderBag({
      productType: 'meditation-kit',
      productId: MEDITATION_KIT.id,
      title: MEDITATION_KIT.name,
      subtitle: 'Edición ritual de 7 elementos',
      presentation: 'Caja ritual',
      quantity: 1,
    });
    setAdded(true);
    setIsBagOpen(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        {/* HERO EDITORIAL DEDICADO — FOTOGRAFÍA PROTAGONISTA */}
        <EditorialSection tone="paper" containerClassName="py-12 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionKicker>Gratitud Coffee · Edición ritual</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Meditation Kit:"
                accent="despierta en presencia"
                accentStyle="italic"
                accentColorClass="text-[#C24600]"
              />
              <p className="editorial-lead text-base sm:text-xl text-[#56554E]">
                {MEDITATION_KIT.subtitle} Una caja pensada para convertir la preparación diaria de
                tu taza en un espacio sereno de atención plena.
              </p>
              <p className="text-xs font-medium text-[#56554E]">
                {MEDITATION_KIT.commercialStatus} · {MEDITATION_KIT.priceStatus}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={buildWhatsAppUrl(MEDITATION_KIT.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  {MEDITATION_KIT.ctaLabel}
                </a>
                <button
                  type="button"
                  onClick={handleAddKit}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 text-[#0D3A52]" strokeWidth={2} aria-hidden="true" />
                      En tu pedido
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                      Agregar al pedido
                    </>
                  )}
                </button>
              </div>

              <div>
                <Link
                  href={ROUTES.gratitud.meditationKitProduct}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-1 hover:text-[#C24600] hover:border-[#C24600] transition-colors"
                >
                  Ver ficha de producto
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full max-w-[520px] mx-auto lg:ml-auto rounded-[18px] overflow-hidden border border-[#DDD8CE] bg-[#EFECE3]">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-105">
                  <Image
                    src={ASSETS.editorial.photoMeditationKit}
                    alt="Taza de cerámica artesanal, granos de café, salvia blanca, palo santo, cuarzo y libreta bajo luz natural"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 01. CONTENIDO DEL KIT — ILUSTRACIÓN LINE-ART CENTRADA INTRODUCIENDO LA SECCIÓN */}
        <EditorialSection tone="white" containerClassName="py-16 lg:py-20">
          <div className="flex flex-col items-center text-center mb-12 space-y-4">
            <div className="w-56 sm:w-64 mx-auto">
              <VisualArtwork
                name="meditation"
                expandable={false}
                className="w-full"
              />
            </div>
          </div>

          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <SectionKicker>01. Qué incluye</SectionKicker>
              <EditorialHeadline
                size="section"
                before="Siete elementos para"
                accent="acompañar el ritual"
                accentStyle="italic"
                accentColorClass="text-[#0D3A52]"
              />
              <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                Composición documentada del kit de Gratitud Coffee. Escríbenos para confirmar
                disponibilidad, precio y versión comercial vigente.
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {MEDITATION_KIT.contents.map((item) => (
                <div
                  key={item}
                  className="p-5 rounded-[14px] bg-[#F8F7F2] border border-[#DDD8CE] flex items-start gap-3"
                >
                  <Check className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#20201D]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </EditorialSection>

        {/* 02. FORMA DE USO */}
        <EditorialSection tone="paper" containerClassName="py-16 lg:py-20">
          <div data-gsap-reveal className="max-w-2xl mb-10 space-y-2">
            <SectionKicker>02. Forma de uso sugerida</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Tres momentos simples"
              accent="antes y durante tu taza"
              accentStyle="italic"
              accentColorClass="text-[#C24600]"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {MEDITATION_KIT.usageSteps.map((step, idx) => {
              const stepArtwork = [
                ASSETS.editorial.gratitudTarotKitOrange,
                ASSETS.editorial.catasBotanicalBranch,
                ASSETS.editorial.lineartPodcastSoul,
              ][idx] ?? ASSETS.editorial.lineartMeditationLarge;

              return (
                <article
                  key={step.title}
                  data-gsap-reveal
                  className="rounded-[16px] bg-white border border-[#DDD8CE] overflow-hidden flex flex-col"
                >
                  <div className="relative h-48 w-full bg-[#FAF7F2] flex items-center justify-center p-4 border-b border-[#DDD8CE]">
                    <Image
                      src={stepArtwork}
                      alt={step.title}
                      fill
                      loading="eager"
                      sizes="360px"
                      className="object-contain p-3 engraving-knockout"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="editorial-subheading text-xl text-[#20201D]">{step.title}</h3>
                    <p className="editorial-body text-sm text-[#56554E]">{step.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 p-6 rounded-[16px] bg-white border border-[#DDD8CE] flex items-center gap-4">
            <QrCode className="w-6 h-6 text-[#C24600] shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <p className="editorial-body text-sm text-[#56554E]">
              La guía impresa incluye acceso a audio mediante código QR para acompañar la respiración
              y la escucha mientras disfrutas tu preparación.
            </p>
          </div>
        </EditorialSection>

        {/* 03. PREGUNTAS FRECUENTES Y CONSULTA */}
        <EditorialSection tone="white" borderBottom={false} containerClassName="py-16 lg:py-20">
          <div className="mb-10">
            <CelestialDivider symbol="sun-moon" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <SectionKicker>03. Preguntas frecuentes</SectionKicker>
              <EditorialHeadline
                size="section"
                before="Información actual"
                accent="y alcance del lanzamiento"
                accentStyle="italic"
                accentColorClass="text-[#0D3A52]"
              />
              <div className="divide-y divide-[#DDD8CE] border border-[#DDD8CE] bg-[#F8F7F2] rounded-[16px] px-6">
                {MEDITATION_KIT.faqs.map((faq) => (
                  <div key={faq.question} className="py-5 space-y-2">
                    <h3 className="text-sm font-semibold text-[#20201D] flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#C24600] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                      {faq.question}
                    </h3>
                    <p className="editorial-body text-sm text-[#56554E] pl-6">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[16px] border border-[#DDD8CE] bg-[#F8F7F2] p-6 sm:p-8 space-y-5">
              <h2 className="editorial-subheading text-2xl text-[#20201D]">
                ¿Quieres consultar sobre el Meditation Kit?
              </h2>
              <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                Escríbenos directamente para conocer fechas de lanzamiento, disponibilidad por lote o
                cotizaciones corporativas y de regalo.
              </p>
              <div className="space-y-3">
                <a
                  href={buildWhatsAppUrl(MEDITATION_KIT.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-pill-cta inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-sm"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  {MEDITATION_KIT.ctaLabel}
                </a>
                <button
                  type="button"
                  onClick={handleAddKit}
                  className="oryzo-ghost-btn inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-sm"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  Agregar al pedido con tus cafés
                </button>
              </div>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
