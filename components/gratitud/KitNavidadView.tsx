import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Clock, MapPin, Plus } from 'lucide-react';
import {
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';
import { BrandIcon, BrandPictogram } from '@/components/shared/BrandIcon';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { EngravedDivider } from '@/components/shared/EngravedDivider';
import { KitHeroComposition } from '@/components/gratitud/KitHeroComposition';
import {
  KIT_NAVIDAD,
  formatCop,
  formatCopSpoken,
  getScarcityLine,
} from '@/lib/data/kit-navidad';
import { buildWhatsAppUrl } from '@/lib/links';
import { VENUE } from '@/lib/venue';

const NOTE_ICONS = {
  'Cuerpo cremoso': 'crema',
  Cereza: 'cherry',
  Uva: 'grape',
  Chocolate: 'chocolate',
} as const;

export function KitNavidadView() {
  const price = formatCop(KIT_NAVIDAD.priceCents);
  const priceSpoken = formatCopSpoken(KIT_NAVIDAD.priceCents);

  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="relative overflow-x-clip bg-[#F6F5F0] sm:overflow-x-visible">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:px-12 xl:grid xl:grid-cols-12 xl:gap-0 xl:py-0">
          <div data-reveal className="relative z-20 mx-auto w-full max-w-[620px] text-center xl:col-span-5 xl:col-start-1 xl:max-w-[540px] xl:py-20 xl:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 xl:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6100] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                Kit Navidad
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6100]/30 bg-[#FFF6F0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B34400]">
                {KIT_NAVIDAD.edition}
              </span>
            </div>

            <h1 className="editorial-display mt-4 text-[2.45rem] leading-[1.04] tracking-[-0.02em] text-[#20201D] sm:text-[3.5rem] lg:text-[4.3rem] xl:text-[4.6rem]">
              Esta Navidad, regala una máquina de{' '}
              <span className="editorial-italic font-normal text-[#FF6100]">
                espresso portátil
              </span>
            </h1>

            <p className="editorial-lead mx-auto mt-5 max-w-[48ch] text-lg text-[#56554E] sm:text-xl xl:mx-0">
              Con blend Ancestros de 250 g incluido. Café de especialidad en el trabajo, de viaje o
              en casa.
            </p>
          </div>

          <div className="pointer-events-none relative left-1/2 z-10 aspect-[4/5] w-[118vw] max-w-none -translate-x-1/2 overflow-hidden sm:left-auto sm:mx-auto sm:w-full sm:max-w-[520px] sm:translate-x-0 xl:absolute xl:bottom-[-7rem] xl:right-0 xl:top-0 xl:mx-0 xl:aspect-auto xl:w-[53vw] xl:max-w-[880px] xl:overflow-visible">
            <KitHeroComposition />
          </div>

          <div data-reveal data-reveal-delay="120" className="relative z-20 mx-auto w-full max-w-[620px] text-center xl:col-span-5 xl:col-start-1 xl:max-w-[540px] xl:pb-20 xl:text-left">
            <div className="border-y border-[#E4E2DC] py-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#444444]">
                Por solo
              </p>
              <p
                className="mt-1 font-gratitud-display text-[3.2rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-[#FF6100] tabular-nums sm:text-[4.4rem]"
                aria-label={priceSpoken}
              >
                {price}
              </p>
              <p className="mt-2 text-sm text-[#5A5A56]">
                Incluye máquina de espresso portátil y Blend Ancestros de 250 g
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B34400]">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                {getScarcityLine()}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-[#5A5A56] sm:text-xs sm:whitespace-nowrap">
                La taza de la foto no está incluida. El kit trae la máquina y el café.
              </p>
            </div>

            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center xl:justify-start">
              <a
                href="/pedido/kit-navidad"
                className="oryzo-pill-cta inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-3.5 text-sm"
              >
                Pedir mi kit
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hola, quiero el Kit Navidad con un café distinto a Ancestros. ¿Me ayudan con la cotización?',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#CFC9BD] px-6 py-3.5 text-sm font-semibold text-[#444444] transition-colors hover:bg-[#F6F5F0]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Pedir con otro café
              </a>
            </div>

            <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-[#5A5A56] xl:justify-start">
              <li>Pago contra entrega</li>
              <li aria-hidden="true">·</li>
              <li>Envío a toda Colombia</li>
              <li aria-hidden="true">·</li>
              <li>Recogida en Gratitud Coffee</li>
            </ul>

          </div>
        </div>
      </section>

      {/* QUÉ INCLUYE */}
      <EditorialSection tone="paper" containerClassName="py-12 sm:py-16 xl:pt-40">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Image
              src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/combo-completo.webp"
              alt="Kit Navidad completo: máquina de espresso portátil y bolsa de 250 gramos del blend Ancestros"
              width={1700}
              height={1350}
              sizes="(max-width: 1024px) 94vw, 600px"
              className="mx-auto h-auto w-full max-w-[600px]"
            />
          </div>

          <div className="lg:col-span-6">
            <SectionKicker>Qué incluye</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Dos piezas,"
              accent="un solo ritual"
              className="mt-3 text-[#20201D]"
            />
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#56554E]">
              La máquina y el café llegan juntos, en un solo precio.
            </p>

            <div className="relative mt-8">
              <ul data-reveal-group className="grid grid-cols-2 items-start gap-6 sm:gap-10">
                {KIT_NAVIDAD.includes.map((item, index) => (
                  <li key={item.id} className="flex flex-col items-center text-center">
                    <div className="flex h-[120px] w-full items-center justify-center sm:h-[180px]">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={index === 0 ? 720 : 1426}
                        height={index === 0 ? 1740 : 1103}
                        sizes="(max-width: 640px) 44vw, 180px"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h3 className="mt-3 font-gratitud-display text-sm font-semibold text-[#20201D] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-snug text-[#5A5A56] sm:text-sm sm:leading-relaxed">{item.detail}</p>
                  </li>
                ))}
              </ul>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[60px] z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#FF6100] bg-[#F8F7F2] text-[#FF6100] sm:top-[90px] sm:h-10 sm:w-10"
              >
                <Plus className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 border-t border-[#E4E2DC] pt-6 sm:flex-row sm:justify-start sm:gap-6">
          <p className="text-sm text-[#5A5A56]">
            <span className="font-semibold text-[#20201D]">{price}</span> · las dos piezas del Kit
            Navidad
          </p>
          <a
            href="/pedido/kit-navidad"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#FF6100] px-5 py-2.5 text-sm font-semibold text-[#FF6100] transition-colors hover:bg-[#FFF6F0]"
          >
            Pedir mi kit
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </EditorialSection>

      {/* PARA QUIÉN ES */}
      <EditorialSection tone="white" containerClassName="py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center sm:mx-0 sm:text-left">
          <EditorialHeadline
            size="section"
            before="Café real"
            accent="donde estés"
            className="mt-3 text-[#20201D]"
          />
        </div>

        <div data-reveal-group className="mt-9 grid gap-8 text-center sm:grid-cols-3 sm:text-left">
          {KIT_NAVIDAD.uses.map((use) => (
            <div key={use.id} className="flex flex-col items-center gap-3 sm:items-start">
              <BrandPictogram name={use.pictogram} size={72} title="" />
              <h3 className="editorial-subheading text-lg text-[#20201D]">{use.title}</h3>
              <p className="text-sm leading-relaxed text-[#5A5A56]">{use.detail}</p>
            </div>
          ))}
        </div>
      </EditorialSection>

      {/* CTA INTERMEDIO */}
      <section data-snap="off" className="bg-[#FF6100]">
        <div data-reveal className="mx-auto w-full max-w-[1320px] px-5 py-10 text-center sm:px-8 sm:py-12 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
            Kit Navidad · {KIT_NAVIDAD.edition}
          </p>

          <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
            Por solo
          </p>
          <p
            className="mt-1 font-gratitud-display text-[3.9rem] leading-[0.92] font-extrabold tracking-[-0.045em] tabular-nums text-white sm:text-[5rem] lg:text-[5.6rem]"
            aria-label={priceSpoken}
          >
            {price}
          </p>

          <p className="editorial-italic mt-3 text-2xl font-normal text-white sm:text-3xl lg:text-[2.1rem]">
            el Kit Navidad completo
          </p>

          <p className="mx-auto mt-4 max-w-[46ch] text-sm leading-relaxed text-white/90">
            Incluye máquina de espresso portátil y café Ancestros de 250 g
          </p>
          <p className="mt-1 text-xs text-white/80">{getScarcityLine()}</p>

          <a
            href="/pedido/kit-navidad"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#FF6100] transition-colors hover:bg-[#FFF6F0]"
          >
            Pedir mi kit
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </section>
      <EditorialSection tone="paper" containerClassName="py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[460px]">
              <Image
                src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/taza-notas-ancestros.webp"
                alt="Grabado de una taza con el símbolo Phi rodeada de cerezas, uvas, cacao y ramas de cafeto"
                width={1000}
                height={1000}
                sizes="(max-width: 1024px) 85vw, 460px"
                className="h-auto w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionKicker>El café incluido</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Blend"
              accent="Ancestros"
              className="mt-3 text-[#20201D]"
            />
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#56554E]">
              {KIT_NAVIDAD.coffee.variety}. {KIT_NAVIDAD.coffee.process}. Una taza de cuerpo
              cremoso que funciona igual en espresso que en método filtrado.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {KIT_NAVIDAD.coffee.notes.map((note) => (
                <li
                  key={note}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E4E2DC] bg-white px-3.5 py-2 text-sm text-[#444444]"
                >
                  <BrandIcon
                    name={NOTE_ICONS[note as keyof typeof NOTE_ICONS]}
                    size={20}
                    className="text-[#FF6100]"
                  />
                  {note}
                </li>
              ))}
            </ul>

            <dl className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E4E2DC] bg-white p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A857C]">
                  Presentación
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#20201D]">
                  {KIT_NAVIDAD.coffee.presentation}
                </dd>
              </div>
              <div className="rounded-xl border border-[#E4E2DC] bg-white p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A857C]">
                  Molienda
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#20201D]">
                  En grano o lista para espresso
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </EditorialSection>

      {/* CÓMO SE USA */}
      <EditorialSection tone="white" containerClassName="py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SectionKicker>Cómo se usa</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Tres pasos"
              accent="y listo"
              className="mt-3 text-[#20201D]"
            />

            <ol data-reveal-group className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-4">
              {KIT_NAVIDAD.steps.map((step, index) => (
                <li key={step.title}>
                  <div className="flex items-center gap-3">
                    <span className="font-gratitud-display text-[3.8rem] font-extrabold leading-[0.8] tracking-[-0.05em] text-[#FF6100] tabular-nums sm:text-[4.2rem] lg:text-[4.8rem]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {index < KIT_NAVIDAD.steps.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="hidden h-px flex-1 bg-[#FFD9BF] sm:block"
                      />
                    ) : null}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-[#20201D]">{step.title}</h3>
                    {'optional' in step && step.optional ? (
                      <span className="rounded-full bg-[#FFF1E8] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B34400]">
                        Opcional
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A5A56]">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <Image
              src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/orbita-cafe-artesanal.webp"
              alt="Grabado del Kit Navidad: la máquina de espresso portátil y la bolsa de café entre ramas de cafeto, el sol y la luna"
              width={1000}
              height={1000}
              sizes="(max-width: 1024px) 75vw, 420px"
              className="mx-auto h-auto w-full max-w-[420px]"
            />
          </div>
        </div>
      </EditorialSection>

      {/* ENTREGA */}
      <section className="bg-[#FF6100] text-white">
        <div data-reveal className="mx-auto w-full max-w-[1320px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
              De nuestras manos a las tuyas
            </p>
            <h2 className="editorial-heading mt-3 text-[1.9rem] text-white sm:text-[2.5rem] lg:text-[2.9rem]">
              Tu café,{' '}
              <span className="editorial-italic font-normal text-[#FFE3D1]">a tu manera</span>
            </h2>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-white/85 sm:text-base">
              Elige cómo quieres recibir tu kit. Te confirmamos cada detalle por WhatsApp antes de
              prepararlo.
            </p>
          </div>

          <div data-reveal-group className="mt-9 grid gap-8 text-center md:grid-cols-3 md:gap-10 md:text-left">
            <div>
              <BrandPictogram
                name="delivery"
                size={96}
                title=""
                className="mx-auto block h-20 w-20 brightness-0 invert sm:h-24 sm:w-24 md:mx-0"
              />
              <h3 className="mt-4 text-lg font-semibold text-white">Envío contra entrega</h3>
              <p className="mt-1 text-[13px] font-medium text-[#FFE3D1]">Paga al recibir</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Enviamos a toda Colombia. El costo depende de tu ciudad y lo pagas cuando llega.
              </p>
            </div>

            <div>
              <BrandPictogram
                name="pickup"
                size={96}
                title=""
                className="mx-auto block h-20 w-20 brightness-0 invert sm:h-24 sm:w-24 md:mx-0"
              />
              <h3 className="mt-4 text-lg font-semibold text-white">Recoge en Gratitud</h3>
              <p className="mt-1 text-[13px] font-medium text-[#FFE3D1]">Sin costo</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{VENUE.address}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 md:justify-start">
                <a
                  href={VENUE.mapsSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                >
                  <MapPin className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  Cómo llegar
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hola, quiero recoger mi Kit Navidad en Gratitud Coffee, Cra. 82 #23D-23, Modelia, Bogotá. ¿Me confirman qué día y en qué horario puedo pasar por él?',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Quiero recoger mi kit en Gratitud
                </a>
              </div>
            </div>

            <div>
              <BrandPictogram
                name="order-confirmed"
                size={96}
                title=""
                className="mx-auto block h-20 w-20 brightness-0 invert sm:h-24 sm:w-24 md:mx-0"
              />
              <h3 className="mt-4 text-lg font-semibold text-white">Confirmamos contigo</h3>
              <p className="mt-1 text-[13px] font-medium text-[#FFE3D1]">Atención personal</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Revisamos el pedido, la dirección y la forma de pago antes de despachar.
              </p>
            </div>
          </div>

          <p className="mt-9 border-t border-white/25 pt-5 text-center text-xs text-white/75 md:text-left">
            Pago contra entrega o transferencia. Sin cobros automáticos y sin datos de tarjeta en la
            página.
          </p>
        </div>
      </section>

      {/* PEDIDO */}
      <EditorialSection tone="ivory" id="pedido" containerClassName="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionKicker>Tu pedido</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Pide"
              accent="tu kit"
              className="mt-3 text-[#20201D]"
            />
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#56554E]">
              Elige cantidad, molienda y entrega. Si quieres cambiar el café por otro del
              catálogo, lo ajustamos por WhatsApp antes de despachar.
            </p>
            <div className="mx-auto mt-7 w-full max-w-[520px] lg:mx-0 lg:max-w-none">
              <Image
                src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/combo-completo.webp"
                alt="Kit Navidad completo: máquina de espresso portátil y bolsa de 250 gramos del blend Ancestros"
                width={1700}
                height={1350}
                sizes="(max-width: 1024px) 92vw, 520px"
                className="h-auto w-full"
              />
            </div>

            <dl className="mt-8 grid gap-6 border-t border-[#E4E2DC] pt-6 sm:grid-cols-2 sm:gap-8">
              <div className="flex gap-3.5">
                <BrandPictogram name="delivery" size={44} title="" className="h-11 w-11 shrink-0 self-start" />
                <div>
                  <dt className="text-sm font-bold text-[#20201D]">Envío contra entrega</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#56554E]">
                    A toda Colombia. Pagas el envío al recibir, según tu ciudad.
                  </dd>
                </div>
              </div>
              <div className="flex gap-3.5">
                <BrandPictogram name="pickup" size={44} title="" className="h-11 w-11 shrink-0 self-start" />
                <div>
                  <dt className="text-sm font-bold text-[#20201D]">Recogida sin costo en Gratitud Coffee</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#56554E]">
                    {VENUE.shortAddress}, Bogotá.
                  </dd>
                  <a
                    href={VENUE.mapsSearch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#FF6100] underline underline-offset-4 transition-colors hover:no-underline"
                  >
                    <MapPin className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    Cómo llegar
                  </a>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[26px] border border-[#E4E2DC] bg-white p-6 shadow-[0_18px_50px_rgba(32,32,29,0.06)] sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#8A857C]">Pedido en tres pasos</p>
              <p className="mt-2 font-gratitud-display text-[2.6rem] leading-[0.95] font-extrabold tracking-[-0.04em] tabular-nums text-[#FF6100] sm:text-[3.2rem]">
                {formatCop(KIT_NAVIDAD.priceCents)}
              </p>
              <ol className="mt-5 space-y-2 text-sm text-[#56554E]">
                <li>1. Elige cantidad, molienda, café y entrega.</li>
                <li>2. Suma más café si quieres.</li>
                <li>3. Confirma por WhatsApp con el pedido armado.</li>
              </ol>
              <Link
                href="/pedido/kit-navidad"
                className="oryzo-pill-cta mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 px-6 py-3.5 text-sm"
              >
                Pedir mi kit
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <p className="mt-3 text-xs leading-relaxed text-[#5A5A56]">
                No se cobra en línea. Confirmamos el envío y la forma de pago por WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </EditorialSection>

      {/* FAQ */}
      <EditorialSection tone="paper" containerClassName="py-12 sm:py-16">
        <EngravedDivider className="mb-10" size="compact" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionKicker>Preguntas</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Antes de"
              accent="pedir"
              className="mt-3 text-[#20201D]"
            />
          </div>
          <div className="lg:col-span-8">
            <div data-reveal-group className="divide-y divide-[#E4E2DC] border-y border-[#E4E2DC]">
              {KIT_NAVIDAD.faqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-[#20201D] transition-colors hover:text-[#FF6100]">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="text-xl leading-none text-[#FF6100] transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#5A5A56]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </EditorialSection>

      {/* CIERRE */}
      <EditorialSection tone="ivory" borderBottom={false} containerClassName="py-14 sm:py-18">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/brujula-cafe.webp"
              alt="Grabado de una brújula frente a montañas de café con una taza y el símbolo Phi"
              width={1000}
              height={1000}
              sizes="(max-width: 1024px) 75vw, 400px"
              className="mx-auto h-auto w-full max-w-[400px]"
            />
          </div>
          <div className="lg:col-span-7">
            <SectionKicker>Calidad, sabor y libertad</SectionKicker>
            <EditorialHeadline
              size="section"
              before="El regalo"
              accent="que se usa a diario"
              className="mt-3 text-[#20201D]"
            />
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[#56554E]">
              Si es para ti, empieza mañana. Si es para alguien más, lo enviamos a su puerta.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="/pedido/kit-navidad"
                className="oryzo-pill-cta inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-3.5 text-sm"
              >
                Pedir mi kit
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
              <Link
                href="/cafes"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#CFC9BD] px-6 py-3.5 text-sm font-semibold text-[#444444] transition-colors hover:bg-white"
              >
                Ver los demás cafés
              </Link>
            </div>
          </div>
        </div>
      </EditorialSection>
    </main>
  );
}
