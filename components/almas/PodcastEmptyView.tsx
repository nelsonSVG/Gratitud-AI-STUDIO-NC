import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Headphones, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { LunarCycleMotif, SoundWaveMoonMotif } from './SacredGeometry';

export function PodcastEmptyView() {
  return (
    <main className="flex-1 bg-[#FAF7F2] text-[#29251F] flex items-center">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
        <div className="bg-white rounded-2xl border border-[#29251F]/12 overflow-hidden grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[280px] bg-[#29251F]">
            <Image
              src={ASSETS.generated.almasPodcastMicrofono}
              alt="Micrófono de estudio, lámpara cálida, cuaderno de notas y taza de café para el Podcast Almas en Gratitud"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-6">
            <div className="flex items-center justify-between gap-4">
              <LunarCycleMotif className="w-32 h-8 text-[#856632]" />
              <SoundWaveMoonMotif className="w-9 h-9 text-[#856632]" />
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#856632] flex items-center gap-2">
                <Headphones className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Podcast · Almas en Gratitud
              </p>
              <h1 className="font-almas-display text-3xl sm:text-4xl font-semibold text-[#29251F]">
                Aún no hay episodios publicados
              </h1>
              <p className="text-sm sm:text-base text-[#444444] leading-relaxed">
                Este espacio reunirá conversaciones pausadas sobre filosofía contemporánea,
                espiritualidad cotidiana, tarot simbólico y café compartido. Al no contar todavía con
                grabaciones aportadas, mantenemos la sección en espera sin inventar capítulos ni
                reproductores ficticios.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={ROUTES.almas.servicios}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] bg-[#29251F] hover:bg-[#3A352D] rounded-lg transition-colors"
              >
                Explorar servicios
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hola Felipe, quisiera enterarme cuando se publiquen los primeros episodios del Podcast de Almas en Gratitud.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#29251F] bg-[#FAF7F2] border border-[#29251F]/18 hover:bg-[#EFEAE0] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
                Consultar novedades
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
