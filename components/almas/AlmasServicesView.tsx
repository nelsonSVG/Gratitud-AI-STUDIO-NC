import React from 'react';
import Image from 'next/image';
import { MessageCircle, ShieldAlert } from 'lucide-react';
import { ALMAS_SERVICES } from '@/lib/data/shared';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ASSETS, buildWhatsAppUrl } from '@/lib/links';
import { HolisticMotifIcon, RadiantSunMotif, SacredCircleMotif } from './SacredGeometry';

export function AlmasServicesView() {
  return (
    <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
      <section className="border-b border-[#29251F]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <RadiantSunMotif className="w-7 h-7 text-[#856632]" />
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#856632]">
                Acompañamiento espiritual · Almas en Gratitud
              </p>
            </div>
            <h1 className="font-almas-display text-3xl sm:text-4xl font-semibold text-[#29251F] text-balance">
              Servicios para revisión y consulta
            </h1>
            <p className="text-sm sm:text-base text-[#444444] max-w-2xl leading-relaxed">
              Siete líneas de acompañamiento guiadas por Felipe Trujillo. No se publican tarifas
              fijas, duraciones ni promesas de resultados en esta etapa; cada consulta se acuerda
              directamente según tu momento y necesidad.
            </p>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#29251F]/14 flex items-start gap-3 max-w-2xl">
              <ShieldAlert className="w-5 h-5 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <p className="text-xs text-[#444444] leading-relaxed">{FELIPE_PROFILE.disclaimer}</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#29251F]/12 bg-[#FAF7F2]">
              <Image
                src={ASSETS.generated.almasSesionesEspiritual}
                alt="Mesa de acompañamiento espiritual con tarot, cuarzo, símbolo solar y taza de café"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-4">
          {ALMAS_SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="bg-white rounded-2xl border border-[#29251F]/12 p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-8 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#FAF7F2] border border-[#29251F]/12 flex items-center justify-center shrink-0 mt-1">
                  <HolisticMotifIcon motifId={service.motifId} className="w-7 h-7 text-[#856632]" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#856632]">
                    <span className="font-data font-semibold">0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.modalityNote}</span>
                    {service.featuredIn2027Cycle && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#C24600]">Incluido en ciclo 2027</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-almas-display text-2xl font-semibold text-[#29251F]">
                    {service.name}
                  </h2>
                  <p className="text-sm text-[#444444] leading-relaxed max-w-2xl">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col sm:items-end justify-between gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-[#29251F]/10">
                <div className="text-xs text-[#5A5A56] sm:text-right space-y-0.5">
                  <p>{service.priceStatus}</p>
                  <p>{service.durationStatus}</p>
                </div>
                <a
                  href={buildWhatsAppUrl(service.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] bg-[#29251F] hover:bg-[#3A352D] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                  Consultar una sesión
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="bg-[#29251F] text-[#FAF7F2] rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <SacredCircleMotif className="w-10 h-10 text-[#C6A56D] shrink-0" />
              <div>
                <h2 className="font-almas-display text-2xl font-semibold">
                  ¿No sabes qué modalidad elegir?
                </h2>
                <p className="text-sm text-[#DDD5C7] mt-1 max-w-xl">
                  Escríbenos con una breve descripción de lo que atraviesas para orientar la sesión
                  más adecuada.
                </p>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hola Felipe, quisiera orientación para saber qué sesión de Almas en Gratitud se ajusta mejor a mi momento.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#29251F] bg-[#C6A56D] hover:bg-[#D8BA86] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Consultar una sesión
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
