import React from 'react';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { ALMAS_SERVICES } from '@/lib/data/shared';
import { buildWhatsAppUrl } from '@/lib/links';
import { getAlmasServiceArtwork } from './almas-artwork';

/**
 * Atajos de los siete servicios de Almas: ilustración en ratio 1:1, nombre,
 * descripción breve y llamado directo por WhatsApp. Se usa en la home y en
 * Sobre mí para que el sistema visual sea idéntico en ambos lugares.
 */
export function AlmasServicesShortcuts() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {ALMAS_SERVICES.map((service, index) => {
        const artwork = getAlmasServiceArtwork(service.id);
        return (
          <article
            key={service.id}
            data-gsap-reveal
            className="flex flex-col overflow-hidden rounded-[16px] border border-[#DFD8CC] bg-white transition-colors hover:border-[#856632]"
          >
            <div className="relative aspect-square w-full bg-[#FAF7F2] p-4">
              <Image
                src={artwork.src}
                alt={artwork.alt}
                fill
                loading="eager"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                className="object-contain p-4 engraving-knockout"
                referrerPolicy="no-referrer"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 border border-[#856632]/30 px-2.5 py-1 font-data text-[11px] font-semibold text-[#856632]">
                0{index + 1}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2 border-t border-[#DFD8CC] p-5">
              <h3 className="editorial-subheading text-base sm:text-lg text-[#26221C]">
                {service.name}
              </h3>
              <p className="editorial-body text-xs sm:text-sm text-[#56554E] leading-relaxed">
                {service.shortDescription}
              </p>
              <a
                href={buildWhatsAppUrl(service.whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-[#856632] border-b border-[#856632]/45 pb-1 self-start hover:text-[#26221C] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                Consultar una sesión
              </a>
            </div>
          </article>
        );
      })}

      <article
        data-gsap-reveal
        className="flex flex-col justify-between gap-4 rounded-[16px] border border-[#DFD8CC] bg-[#FAF7F2] p-6"
      >
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#856632]">
            Modalidad virtual y presencial
          </p>
          <h3 className="editorial-subheading text-lg text-[#26221C]">
            ¿No sabes por dónde empezar?
          </h3>
          <p className="editorial-body text-sm text-[#56554E] leading-relaxed">
            Cuéntale a Felipe lo que atraviesas y acuerdan la sesión más adecuada para tu momento.
          </p>
        </div>
        <a
          href={buildWhatsAppUrl(
            'Hola Felipe, quisiera orientación para elegir la sesión de Almas en Gratitud más adecuada.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="almas-pill-cta inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap self-start"
        >
          <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
          Consultar una sesión
        </a>
      </article>
    </div>
  );
}
