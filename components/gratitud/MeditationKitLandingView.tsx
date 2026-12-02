import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, HelpCircle, MessageCircle, QrCode } from 'lucide-react';
import { MEDITATION_KIT } from '@/lib/data/shared';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { RadiantSunMotif } from '@/components/almas/SacredGeometry';
import {
  HolisticPlate,
  MeditationKitAltarArt,
  RitualStepIllustration,
} from '@/components/shared/HolisticLineArt';

export function MeditationKitLandingView() {
  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F6F5F0] text-[#222220]">
        {/* HERO LUMINOSO EDITORIAL DEDICADO */}
        <section className="relative bg-white border-b border-dashed border-[#D6D1C7]">
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center absolute right-3 top-1/2 -translate-y-1/2 z-10 select-none [writing-mode:vertical-rl]"
          >
            <span className="oryzo-label text-[10px] tracking-[0.2em] text-[#5A5A56] whitespace-nowrap">
              MEDITATION KIT · EDICIÓN RITUAL
            </span>
          </div>

          <div className="w-full px-5 sm:px-8 lg:px-14 py-14 lg:py-20 grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-4 space-y-5">
              <HolisticPlate className="inline-flex px-5 py-4" label="RITUAL DE PRESENCIA">
                <MeditationKitAltarArt className="w-28 h-24" />
              </HolisticPlate>
              <div className="flex items-center gap-2.5">
                <RadiantSunMotif className="w-5 h-5 text-[#FF6100]" />
                <p className="oryzo-label text-xs text-[#C24600]">
                  Gratitud Coffee · Edición ritual
                </p>
              </div>
              <h1 className="oryzo-display text-4xl sm:text-5xl lg:text-[3.4rem] text-[#222220] text-balance">
                {MEDITATION_KIT.name}
              </h1>
              <p className="oryzo-legal text-[10px] text-[#5A5A56]">
                {MEDITATION_KIT.commercialStatus} · {MEDITATION_KIT.priceStatus}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-[#ECEAE2]">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.gratitudMeditationKit}
                    alt="Bodegón completo del Meditation Kit de Gratitud Coffee"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <p className="oryzo-body-lead text-lg sm:text-[21px] text-[#5A5A56]">
                {MEDITATION_KIT.subtitle} Una caja pensada para convertir la preparación diaria de
                tu taza en un espacio sereno de atención plena.
              </p>
              <div className="flex flex-wrap items-center gap-[18px]">
                <a
                  href={buildWhatsAppUrl(MEDITATION_KIT.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-pill-cta inline-flex items-center gap-2 px-6 py-3 text-xs whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  {MEDITATION_KIT.ctaLabel}
                </a>
                <Link
                  href={ROUTES.gratitud.meditationKitProduct}
                  className="oryzo-label inline-flex items-center gap-1.5 text-xs text-[#C24600] border-b border-[#FF6100]/60 pb-1 hover:text-[#222220] hover:border-[#222220] transition-colors"
                >
                  Ver ficha de producto
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 01. CONTENIDO DEL KIT */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 border-b border-dashed border-[#D6D1C7] bg-[#F6F5F0]">
          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-[18px] items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="oryzo-label text-xs text-[#C24600]">01. Qué incluye</p>
              <h2 className="oryzo-heading text-3xl sm:text-[2.35rem] text-[#222220] text-balance">
                Siete elementos para acompañar el ritual
              </h2>
              <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                Composición documentada del prototipo anterior, leída directamente del objeto único
                de producto de Gratitud Coffee mientras se confirma su versión comercial final.
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-[18px]">
              {MEDITATION_KIT.contents.map((item) => (
                <div
                  key={item}
                  className="p-5 rounded-[12px] bg-white border border-dashed border-[#D6D1C7] flex items-start gap-3"
                >
                  <Check className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span className="oryzo-label text-xs text-[#222220]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02. FORMA DE USO */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 border-b border-dashed border-[#D6D1C7] bg-white">
          <div data-gsap-reveal className="max-w-2xl mb-10 space-y-2">
            <p className="oryzo-label text-xs text-[#C24600]">02. Forma de uso sugerida</p>
            <h2 className="oryzo-heading text-3xl sm:text-[2.35rem] text-[#222220] text-balance">
              Tres momentos simples antes y durante tu taza
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-[18px]">
            {MEDITATION_KIT.usageSteps.map((step, idx) => (
              <article
                key={step.title}
                data-gsap-reveal
                className="rounded-[12px] bg-[#F6F5F0] border border-dashed border-[#D6D1C7] p-6 space-y-4"
              >
                <div className="inline-flex rounded-[12px] bg-white border border-dashed border-[#FF6100]/35 p-2.5">
                  <RitualStepIllustration stepIndex={idx} className="w-16 h-16" />
                </div>
                <h3 className="oryzo-heading-sm text-xl text-[#222220]">{step.title}</h3>
                <p className="oryzo-body text-sm text-[#5A5A56]">{step.detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-[18px] p-6 rounded-[12px] bg-[#FAF7F2] border border-dashed border-[#D6D1C7] flex items-center gap-4">
            <QrCode className="w-6 h-6 text-[#C24600] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <p className="oryzo-body text-sm text-[#5A5A56]">
              La guía impresa incluye acceso a audio mediante código QR para acompañar la respiración
              y la escucha mientras disfrutas tu preparación.
            </p>
          </div>
        </section>

        {/* 03. PREGUNTAS FRECUENTES Y CONSULTA */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 bg-[#F6F5F0]">
          <div className="grid lg:grid-cols-12 gap-[18px] items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="oryzo-label text-xs text-[#C24600]">03. Preguntas frecuentes</p>
              <h2 className="oryzo-heading-sm text-2xl sm:text-3xl text-[#222220]">
                Información pendiente y alcance actual
              </h2>
              <div className="divide-y divide-dashed divide-[#D6D1C7] border-t border-b border-dashed border-[#D6D1C7] bg-white rounded-[12px] px-6">
                {MEDITATION_KIT.faqs.map((faq) => (
                  <div key={faq.question} className="py-5 space-y-2">
                    <h3 className="oryzo-label text-xs text-[#222220] flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#C24600] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      {faq.question}
                    </h3>
                    <p className="oryzo-body text-sm text-[#5A5A56] pl-6">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 space-y-5">
              <h2 className="oryzo-heading-sm text-2xl text-[#222220]">
                ¿Quieres consultar sobre el Meditation Kit?
              </h2>
              <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                Escríbenos directamente para conocer fechas de lanzamiento, disponibilidad por lote o
                cotizaciones corporativas y de regalo.
              </p>
              <a
                href={buildWhatsAppUrl(MEDITATION_KIT.whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className="oryzo-pill-cta inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-xs"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                {MEDITATION_KIT.ctaLabel}
              </a>
            </div>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
