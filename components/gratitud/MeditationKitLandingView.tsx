import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, HelpCircle, MessageCircle, QrCode } from 'lucide-react';
import { MEDITATION_KIT } from '@/lib/data/shared';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { RadiantSunMotif } from '@/components/almas/SacredGeometry';

export function MeditationKitLandingView() {
  return (
    <main className="flex-1 bg-[#F6F5F0] text-[#2C2C2A]">
      {/* Hero editorial dedicado */}
      <section className="bg-[#29251F] text-[#FAF7F2] border-b border-white/10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <RadiantSunMotif className="w-6 h-6 text-[#C6A56D]" />
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C6A56D]">
                Gratitud Coffee · Edición ritual
              </p>
            </div>
            <h1 className="font-gratitud-display text-4xl sm:text-5xl font-bold leading-[1.06] text-balance">
              {MEDITATION_KIT.name}
            </h1>
            <p className="text-base sm:text-lg text-[#DDD5C7] leading-relaxed max-w-xl">
              {MEDITATION_KIT.subtitle} Una caja pensada para convertir la preparación diaria de tu
              taza en un espacio sereno de atención plena.
            </p>
            <p className="text-xs text-[#C6A56D]">
              {MEDITATION_KIT.commercialStatus} · {MEDITATION_KIT.priceStatus}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(MEDITATION_KIT.whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#29251F] bg-[#C6A56D] hover:bg-[#D8BA86] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                {MEDITATION_KIT.ctaLabel}
              </a>
              <Link
                href={ROUTES.gratitud.meditationKitProduct}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FAF7F2] hover:text-[#C6A56D] underline underline-offset-4"
              >
                Ver ficha de producto
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#342F28]">
              <Image
                src={ASSETS.generated.gratitudMeditationKit}
                alt="Bodegón completo del Meditation Kit de Gratitud Coffee"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contenido del kit */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#444444]/12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600]">
              01. Qué incluye
            </p>
            <h2 className="font-gratitud-display text-2xl sm:text-3xl font-bold text-[#222220] text-balance">
              Siete elementos para acompañar el ritual
            </h2>
            <p className="text-sm text-[#444444] leading-relaxed">
              Composición documentada del prototipo anterior, leída directamente del objeto único de
              producto de Gratitud Coffee mientras se confirma su versión comercial final.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {MEDITATION_KIT.contents.map((item) => (
              <div
                key={item}
                className="p-4 rounded-xl bg-[#F6F5F0] border border-[#444444]/10 flex items-start gap-3"
              >
                <Check className="w-4 h-4 text-[#34483C] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-sm font-medium text-[#222220]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forma de uso */}
      <section className="py-14 sm:py-16 border-b border-[#444444]/12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600] mb-2">
              02. Forma de uso sugerida
            </p>
            <h2 className="font-gratitud-display text-2xl sm:text-3xl font-bold text-[#222220] text-balance">
              Tres momentos simples antes y durante tu taza
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {MEDITATION_KIT.usageSteps.map((step) => (
              <article
                key={step.title}
                className="bg-white rounded-xl border border-[#444444]/12 p-6 space-y-3"
              >
                <h3 className="font-gratitud-display text-lg font-bold text-[#222220]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#444444] leading-relaxed">{step.detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 p-5 rounded-xl bg-white border border-[#444444]/12 flex items-center gap-4">
            <QrCode className="w-6 h-6 text-[#C24600] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#444444]">
              La guía impresa incluye acceso a audio mediante código QR para acompañar la respiración
              y la escucha mientras disfrutas tu preparación.
            </p>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes y CTA */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600]">
              03. Preguntas frecuentes
            </p>
            <h2 className="font-gratitud-display text-2xl font-bold text-[#222220]">
              Información pendiente y alcance actual
            </h2>
            <div className="divide-y divide-[#444444]/12 pt-2">
              {MEDITATION_KIT.faqs.map((faq) => (
                <div key={faq.question} className="py-4 space-y-1.5">
                  <h3 className="text-sm font-bold text-[#222220] flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#C24600] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#444444] leading-relaxed pl-6">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#34483C] text-[#F6F5F0] rounded-2xl p-8 space-y-4">
            <h2 className="font-gratitud-display text-2xl font-bold">
              ¿Quieres consultar sobre el Meditation Kit?
            </h2>
            <p className="text-sm text-[#E4EAE6] leading-relaxed">
              Escríbenos directamente para conocer fechas de lanzamiento, disponibilidad por lote o
              cotizaciones corporativas y de regalo.
            </p>
            <a
              href={buildWhatsAppUrl(MEDITATION_KIT.whatsappContext)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#222220] bg-[#FAF7F2] hover:bg-white rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              {MEDITATION_KIT.ctaLabel}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
