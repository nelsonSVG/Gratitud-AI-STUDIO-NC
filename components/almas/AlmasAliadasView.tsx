'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Compass, MessageCircle, Sparkles } from 'lucide-react';
import { ALMAS_ALIADAS_PILLARS } from '@/lib/data/shared';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function AlmasAliadasView() {
  const [name, setName] = useState('');
  const [discipline, setDiscipline] = useState('');
  const [city, setCity] = useState('Bogotá');
  const [contactHandle, setContactHandle] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedInquiry, setPreparedInquiry] = useState<{
    summary: string;
    whatsappUrl: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !discipline.trim() || !contactHandle.trim() || !message.trim()) {
      setFormError('Completa tu nombre o proyecto, oficio/disciplina, medio de contacto y propuesta.');
      return;
    }
    setFormError('');
    const contextText = [
      `Hola Felipe, envío una propuesta para Almas Aliadas.`,
      `Nombre / proyecto: ${name.trim()}`,
      `Disciplina u oficio: ${discipline.trim()}`,
      `Ciudad: ${city.trim() || 'Por confirmar'}`,
      `Contacto: ${contactHandle.trim()}`,
      `Propuesta: ${message.trim()}`,
    ].join('\n');

    setPreparedInquiry({
      summary: `${name.trim()} · ${discipline.trim()} (${city.trim() || 'Por confirmar'})`,
      whatsappUrl: buildWhatsAppUrl(contextText),
    });
    setName('');
    setDiscipline('');
    setContactHandle('');
    setMessage('');
  };

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#26221C]">
        {/* HERO ALMAS ALIADAS */}
        <EditorialSection tone="ivory" containerClassName="py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionKicker brand="almas">04 · Ecosistema Almas en Gratitud</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Almas Aliadas:"
                accent="red de saberes y oficios"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-lead text-base sm:text-xl text-[#56554E] max-w-xl">
                Una comunidad de terapeutas, facilitadores, practicantes y proyectos afines que
                comparten una visión serena del bienestar, el autoconocimiento y el encuentro en el
                espacio de Gratitud Coffee.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#postular-alianza"
                  className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  Proponer una alianza
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
                <Link
                  href={ROUTES.almas.servicios}
                  className="almas-ghost-btn inline-flex items-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
                >
                  Ver servicios de Felipe
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[460px]">
                <VisualArtwork
                  name="almasAliadasCircle"
                  priority
                  expandable={false}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* PILARES Y MODALIDADES DE COLABORACIÓN */}
        <EditorialSection tone="white" containerClassName="py-16 lg:py-20 space-y-10">
          <CelestialDivider brand="almas" symbol="star" />

          <div className="max-w-3xl space-y-3">
            <SectionKicker brand="almas">Líneas de colaboración</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Formas de tejer"
              accent="acompañamiento compartido"
              accentStyle="italic"
              accentColorClass="text-[#856632]"
            />
            <p className="editorial-body text-sm sm:text-base text-[#56554E]">
              El directorio público de aliados se irá integrando conforme confirmemos colaboraciones
              vigentes con Felipe Trujillo. Mientras tanto, estas son las cuatro puertas abiertas
              para conectar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {ALMAS_ALIADAS_PILLARS.map((pillar, idx) => {
              const pillarArtwork = [
                ASSETS.editorial.almasHolisticEmblemGold,
                ASSETS.editorial.almasLimpiezaBowlGold,
                ASSETS.editorial.almasConstelacionFamiliaGold,
                ASSETS.editorial.almasAliadasCircleGold,
              ][idx] ?? ASSETS.editorial.almasAliadasCircleGold;

              return (
                <article
                  key={pillar.id}
                  data-gsap-reveal
                  className="rounded-[16px] border border-[#DFD8CC] bg-[#FAF7F2] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-6 hover:border-[#856632] transition-colors"
                >
                  <div className="relative w-full aspect-square sm:w-36 sm:h-36 rounded-[14px] bg-white border border-[#856632]/25 shrink-0 overflow-hidden">
                    <Image
                      src={pillarArtwork}
                      alt={`Grabado en dorado #856632 para ${pillar.title}`}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, 144px"
                      className="object-contain p-2.5 engraving-knockout"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-2.5 flex-1">
                    <p className="font-data text-[11px] font-semibold uppercase text-[#856632]">
                      0{idx + 1} · {pillar.discipline}
                    </p>
                    <h2 className="editorial-subheading text-xl text-[#26221C]">{pillar.title}</h2>
                    <p className="editorial-body text-sm text-[#56554E] leading-relaxed">
                      {pillar.description}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD8CC]">
                      <span className="text-[11px] font-medium text-[#56554E]">
                        {pillar.statusLabel}
                      </span>
                      <a
                        href={buildWhatsAppUrl(pillar.whatsappContext)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#856632] hover:text-[#26221C] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                        Conversar con Felipe
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </EditorialSection>

        {/* FORMULARIO DE POSTULACIÓN HACIA WHATSAPP */}
        <EditorialSection
          id="postular-alianza"
          tone="ivory"
          borderBottom={false}
          containerClassName="py-16 lg:py-20"
        >
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <SectionKicker brand="almas">Convocatoria continua</SectionKicker>
              <EditorialHeadline
                size="section"
                before="¿Compartes esta ética"
                accent="de cuidado y presencia?"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                Si acompañas procesos desde el simbolismo, el sonido, las artes manuales, la
                cerámica o el café consciente, arma tu mensaje aquí y envíalo directo por WhatsApp a
                Felipe Trujillo.
              </p>

              <div className="rounded-[16px] border border-[#856632]/25 bg-white p-5 space-y-2 text-xs text-[#56554E]">
                <p className="font-semibold text-[#26221C] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                  Criterio editorial y ético
                </p>
                <p className="leading-relaxed">{FELIPE_PROFILE.disclaimer}</p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[18px] border border-[#DFD8CC] bg-white p-6 sm:p-8">
              {preparedInquiry ? (
                <div className="space-y-4 py-2">
                  <CheckCircle2 className="w-9 h-9 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="editorial-subheading text-2xl text-[#26221C]">
                    Mensaje de alianza listo para enviar
                  </h3>
                  <p className="text-sm text-[#56554E]">
                    Resumen preparado:{' '}
                    <span className="font-semibold text-[#26221C]">{preparedInquiry.summary}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={preparedInquiry.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3 text-sm"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
                      Enviar propuesta por WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setPreparedInquiry(null)}
                      className="almas-ghost-btn px-5 py-3 text-xs sm:text-sm"
                    >
                      Redactar otra propuesta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ally-name"
                      className="block text-xs font-semibold text-[#56554E] mb-1.5"
                    >
                      Nombre o proyecto *
                    </label>
                    <input
                      id="ally-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Taller Tierra Viva"
                      className="w-full rounded-[10px] border border-[#DFD8CC] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#26221C] focus:outline-none focus:border-[#856632]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ally-discipline"
                      className="block text-xs font-semibold text-[#56554E] mb-1.5"
                    >
                      Disciplina u oficio *
                    </label>
                    <input
                      id="ally-discipline"
                      type="text"
                      value={discipline}
                      onChange={(e) => setDiscipline(e.target.value)}
                      placeholder="Ej. Cerámica, sonido, astrología"
                      className="w-full rounded-[10px] border border-[#DFD8CC] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#26221C] focus:outline-none focus:border-[#856632]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ally-city"
                      className="block text-xs font-semibold text-[#56554E] mb-1.5"
                    >
                      Ciudad
                    </label>
                    <input
                      id="ally-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-[10px] border border-[#DFD8CC] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#26221C] focus:outline-none focus:border-[#856632]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ally-contact"
                      className="block text-xs font-semibold text-[#56554E] mb-1.5"
                    >
                      Instagram, web o WhatsApp *
                    </label>
                    <input
                      id="ally-contact"
                      type="text"
                      value={contactHandle}
                      onChange={(e) => setContactHandle(e.target.value)}
                      placeholder="@proyecto"
                      className="w-full rounded-[10px] border border-[#DFD8CC] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#26221C] focus:outline-none focus:border-[#856632]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="ally-message"
                      className="block text-xs font-semibold text-[#56554E] mb-1.5"
                    >
                      Propuesta de colaboración *
                    </label>
                    <textarea
                      id="ally-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Cuéntanos cómo imaginas colaborar con Almas en Gratitud o el espacio en Modelia."
                      className="w-full rounded-[10px] border border-[#DFD8CC] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#26221C] focus:outline-none focus:border-[#856632]"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="sm:col-span-2 text-xs font-semibold text-[#856632]">
                      {formError}
                    </p>
                  )}

                  <div className="sm:col-span-2 pt-1 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#56554E]">
                      <Compass className="w-3.5 h-3.5 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                      Se abre conversación directa por WhatsApp
                    </span>
                    <button
                      type="submit"
                      className="almas-pill-cta px-6 py-3 text-sm whitespace-nowrap"
                    >
                      Preparar propuesta para WhatsApp
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
