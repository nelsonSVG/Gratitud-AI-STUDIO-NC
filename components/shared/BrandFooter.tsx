import React from 'react';
import Link from 'next/link';
import { Instagram, Lock, MapPin, MessageCircle } from 'lucide-react';
import { BrandId } from '@/lib/types';
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import {
  ASSETS,
  ROUTES,
  SOCIAL,
  SVG_PARTNER_URL,
  buildWhatsAppUrl,
} from '@/lib/links';

interface BrandFooterProps {
  brandName: string;
  brandId?: BrandId;
  variant?: 'light' | 'dark' | 'admin';
}

const GRATITUD_LINKS = [
  { label: 'Cafés', href: ROUTES.gratitud.cafes },
  { label: 'Catas', href: ROUTES.gratitud.catas },
  { label: 'El espacio', href: ROUTES.gratitud.espacio },
  { label: 'Agenda', href: ROUTES.gratitud.agenda },
  { label: 'Meditation Kit', href: ROUTES.gratitud.meditationKitLanding },
];

const ALMAS_LINKS = [
  { label: 'Felipe', href: ROUTES.almas.felipe },
  { label: 'Servicios', href: ROUTES.almas.servicios },
  { label: 'Experiencias', href: ROUTES.almas.experiencias },
  { label: 'Formación', href: ROUTES.almas.formacion },
  { label: 'Podcast', href: ROUTES.almas.podcast },
];

const BRAND_COPY = {
  gratitud: {
    logo: ASSETS.logos.gratitud,
    tagline: 'Café para encontrarnos',
    description:
      'Microlotes colombianos de especialidad, catas guiadas y un refugio tranquilo en Modelia, Bogotá.',
    surface: 'border-[#DDD8CE] bg-white text-[#20201D]',
    rule: 'border-[#DDD8CE]',
    instagram: SOCIAL.gratitudInstagram,
    whatsapp: buildWhatsAppUrl(
      'Hola Felipe, quisiera información sobre los cafés y experiencias de Gratitud Coffee.'
    ),
    sibling: { label: 'Almas en Gratitud', href: ROUTES.almas.home },
  },
  almas: {
    logo: ASSETS.logos.almas,
    tagline: 'Acompañamiento espiritual y formación',
    description:
      'Reflexión filosófica, tarot terapéutico, constelaciones y formación simbólica guiada por Felipe Trujillo.',
    surface: 'border-[#DFD8CC] bg-white text-[#26221C]',
    rule: 'border-[#DFD8CC]',
    instagram: SOCIAL.almasInstagram,
    whatsapp: buildWhatsAppUrl(
      'Hola Felipe, quisiera información sobre una sesión en Almas en Gratitud.'
    ),
    sibling: { label: 'Gratitud Coffee', href: ROUTES.gratitud.home },
  },
} as const;

export function BrandFooter({ brandName, brandId, variant = 'light' }: BrandFooterProps) {
  const year = new Date().getFullYear();
  const isAdmin = variant === 'admin';

  if (isAdmin || !brandId) {
    return (
      <footer className="mt-auto px-5 pb-8 pt-10">
        <div className="mx-auto max-w-[1320px] border-t border-[#E4E2DC] pt-5 text-center text-[11px] font-medium uppercase tracking-[0.1em] text-[#8A857C]">
          © {year} {brandName}. All Rights Reserved. | Built by{' '}
          <a
            href={SVG_PARTNER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#C24600] transition-colors hover:text-[#8F3300]"
          >
            SVG
          </a>
        </div>
      </footer>
    );
  }

  const copy = BRAND_COPY[brandId];
  const links = brandId === 'almas' ? ALMAS_LINKS : GRATITUD_LINKS;

  return (
    <footer className="mt-12 px-5 pb-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        <VisualArtwork
          name={brandId === 'almas' ? 'holisticHorizonGold' : 'lunarMountains'}
          expandable={false}
          className="visual-footer-landscape"
        />
        <div className={`relative overflow-hidden rounded-[22px] border px-6 py-9 sm:px-10 sm:py-11 ${copy.surface}`}>
          <div className="flex flex-col gap-9 xl:flex-row xl:items-start xl:justify-between">
            <div className="max-w-sm space-y-3">
              <img
                src={copy.logo}
                alt={brandName}
                className="h-8 w-auto object-contain sm:h-9"
                referrerPolicy="no-referrer"
              />
              <p className="editorial-italic text-base text-[#C24600]">
                {copy.tagline}
              </p>
              <p className="editorial-body max-w-[38ch] text-xs sm:text-sm text-[#56554E]">
                {copy.description}
              </p>
            </div>

            <nav
              aria-label={`Navegación del pie de página de ${brandName}`}
              className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-xs font-semibold text-[#56554E] sm:flex sm:flex-wrap sm:gap-x-8"
            >
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-[#20201D] whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={copy.sibling.href}
                prefetch={false}
                className="transition-colors hover:text-[#C24600] whitespace-nowrap"
              >
                {copy.sibling.label}
              </Link>
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={copy.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram de ${brandName}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD8CE] text-[#56554E] transition-colors hover:border-[#C24600] hover:text-[#C24600]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={copy.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp de ${brandName}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD8CE] text-[#56554E] transition-colors hover:border-[#C24600] hover:text-[#C24600]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            className={`mt-9 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-xs font-medium text-[#6B6862] ${copy.rule}`}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
              Modelia, Bogotá · Atención directa por WhatsApp
            </span>
            <Link
              href={ROUTES.admin.home}
              prefetch={false}
              aria-label="Acceso equipo"
              title="Acceso equipo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full opacity-50 transition-opacity hover:opacity-100"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-6 text-center text-[10px] font-medium uppercase tracking-[0.12em] text-[#8A857C]">
            © {year} {brandName}. All Rights Reserved. | Built by{' '}
            <a
              href={SVG_PARTNER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C24600] transition-colors hover:text-[#8F3300]"
            >
              SVG
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
