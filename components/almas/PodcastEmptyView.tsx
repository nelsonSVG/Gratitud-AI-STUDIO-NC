import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Headphones, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function PodcastEmptyView() {
  return (
    <GsapScrollScope className="flex-1 flex flex-col">
      <main className="flex-1 bg-[#FAF7F2] text-[#26221C] flex items-center">
        <EditorialSection tone="ivory" borderBottom={false} containerClassName="py-12 lg:py-20">
          <div className="rounded-[16px] border border-[#DFD8CC] bg-white overflow-hidden grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-8 sm:p-12 bg-[#FAF7F2] flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-[#856632]/25">
              <div className="relative aspect-square w-full max-w-[380px] rounded-[18px] bg-white border border-[#856632]/25 p-4">
                <Image
                  src={ASSETS.editorial.lineartPodcastSoulGold}
                  alt="Ilustración line art en dorado #856632 de micrófono de estudio rodeado por ondas acústicas y luna creciente"
                  fill
                  priority
                  sizes="380px"
                  className="object-contain p-3 engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-12 flex flex-col justify-center space-y-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#856632]">
                <Headphones className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                <span>Podcast · Almas en Gratitud</span>
              </div>

              <SectionKicker brand="almas">Interiormente · Audio y palabra</SectionKicker>

              <EditorialHeadline
                as="h1"
                size="section"
                before="Aún no hay"
                accent="episodios publicados"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />

              <p className="editorial-lead text-base sm:text-lg text-[#56554E]">
                Este espacio reunirá conversaciones pausadas sobre filosofía contemporánea,
                espiritualidad cotidiana, tarot simbólico y café compartido. Al no contar todavía
                con grabaciones aportadas, mantenemos la sección en espera sin inventar capítulos
                ni reproductores ficticios.
              </p>

              <CelestialDivider brand="almas" symbol="star" />

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <Link
                  href={ROUTES.almas.servicios}
                  className="almas-pill-cta inline-flex items-center justify-center px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  Explorar servicios
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera enterarme cuando se publiquen los primeros episodios del Podcast de Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-ghost-btn inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                  Consultar novedades
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
