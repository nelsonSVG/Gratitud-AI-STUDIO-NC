import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { EditorialSection } from '@/components/shared/EditorialSystem';
import {
  KIT_NAVIDAD,
  formatCop,
  formatCopSpoken,
  getScarcityLine,
} from '@/lib/data/kit-navidad';
import { buildWhatsAppUrl } from '@/lib/links';

/**
 * Sección de la oferta de temporada, inmediatamente debajo del hero.
 * Una sola franja, una sola ilustración, un solo precio. El detalle vive en
 * /regalos/kit-navidad.
 */
export function HomeKitNavidadSection() {
  const price = formatCop(KIT_NAVIDAD.priceCents);
  const priceSpoken = formatCopSpoken(KIT_NAVIDAD.priceCents);

  return (
    <EditorialSection
      tone="ivory"
      ariaLabelledBy="home-kit-navidad"
      containerClassName="py-12 sm:py-14 lg:py-16"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* En mobile la imagen abre la sección; en escritorio va a la derecha. */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="relative mx-auto w-full max-w-[460px] sm:max-w-[560px] lg:ml-auto lg:max-w-[760px]">
            <Image
              src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/combo-completo.webp"
              alt="Kit Navidad: máquina de espresso portátil y bolsa de 250 gramos del blend Ancestros"
              width={1700}
              height={1350}
              sizes="(max-width: 1024px) 92vw, 760px"
              className="relative h-auto w-full"
            />
          </div>
        </div>

        <div className="order-2 text-center lg:order-1 lg:col-span-5 lg:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <span className="inline-flex items-center rounded-full bg-[#FF6100] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              Kit Navidad
            </span>
            <span className="inline-flex items-center rounded-full border border-[#FF6100]/30 bg-[#FFF6F0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B34400]">
              {KIT_NAVIDAD.edition}
            </span>
          </div>

          <h2
            id="home-kit-navidad"
            className="editorial-heading mt-4 text-[2.2rem] leading-[1.05] text-[#20201D] sm:text-[2.7rem] lg:text-[3.05rem]"
          >
            Lleva tu{' '}
            <span className="editorial-italic font-normal text-[#FF6100]">Kit Navidad</span>
          </h2>

          <p className="mx-auto mt-4 max-w-[48ch] text-base leading-relaxed text-[#56554E] sm:text-lg lg:mx-0">
            Una máquina de espresso portátil y blend Ancestros de 250 g. El regalo que se usa todos
            los días.
          </p>

          <div className="mt-6 border-y border-[#E4E2DC] py-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#444444]">
              Por solo
            </p>
            <p
              className="mt-1 font-gratitud-display text-[3.1rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-[#FF6100] tabular-nums sm:text-[3.6rem]"
              aria-label={priceSpoken}
            >
              {price}
            </p>
            <p className="mt-2 text-sm text-[#5A5A56]">
              Incluye máquina de espresso portátil y café Ancestros de 250 g
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B34400]">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              {getScarcityLine()}
            </p>
          </div>

          <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
            <Link
              href={KIT_NAVIDAD.route}
              className="oryzo-pill-cta inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-3.5 text-sm"
            >
              Pedir mi kit
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl(
                'Hola, quiero el Kit Navidad con un café distinto a Ancestros. ¿Me ayudan con la cotización?',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#CFC9BD] px-6 py-3.5 text-sm font-semibold text-[#444444] transition-colors hover:bg-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Pedir con otro café
            </a>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-[#8A857C]">
            Pago contra entrega · Envío a toda Colombia · Recogida en Gratitud Coffee
          </p>
        </div>
      </div>
    </EditorialSection>
  );
}
