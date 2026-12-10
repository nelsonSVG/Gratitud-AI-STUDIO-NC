import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MessageCircle } from 'lucide-react';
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
    <EditorialSection tone="ivory" ariaLabelledBy="home-kit-navidad" containerClassName="py-12 sm:py-14 lg:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#FF6100] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              Kit Navidad
            </span>
            <span className="inline-flex items-center rounded-full border border-[#FF6100]/30 bg-[#FFF6F0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B34400]">
              {KIT_NAVIDAD.edition}
            </span>
          </div>

          <h2
            id="home-kit-navidad"
            className="editorial-heading mt-3 text-[1.95rem] text-[#20201D] sm:text-[2.65rem] lg:text-[3.05rem]"
          >
            Lleva tu combo{' '}
            <span className="editorial-italic font-normal text-[#FF6100]">
              de Navidad
            </span>
          </h2>

          <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[#56554E]">
            Máquina de espresso portátil y blend Ancestros de 250 g. El regalo que se usa todos los
            días.
          </p>

          <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
            <p
              className="font-gratitud-display text-[2.6rem] font-extrabold leading-none tracking-[-0.03em] text-[#444444] tabular-nums sm:text-[3.1rem]"
              aria-label={priceSpoken}
            >
              {price}
            </p>
            <p className="pb-1 text-xs leading-snug text-[#8A857C]">
              Incluye máquina y café
              <br />
              Envío contra entrega
            </p>
          </div>

          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B34400]">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            {getScarcityLine()}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={KIT_NAVIDAD.route}
              className="oryzo-pill-cta inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-3.5 text-sm"
            >
              Pedir mi combo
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
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Pedir con otro café
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative mx-auto w-full max-w-[600px] lg:max-w-[760px] lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,97,0,0.14),transparent_68%)] blur-3xl"
            />
            <Image
              src="/assets/gratitud/productos/kit-navidad/combo-completo.webp"
              alt="Kit Navidad: máquina de espresso portátil y bolsa de 250 gramos del blend Ancestros"
              width={1700}
              height={1350}
              sizes="(max-width: 1024px) 92vw, 760px"
              className="relative h-auto w-full drop-shadow-[0_30px_70px_rgba(32,32,29,0.16)]"
            />
          </div>
        </div>
      </div>
    </EditorialSection>
  );
}
