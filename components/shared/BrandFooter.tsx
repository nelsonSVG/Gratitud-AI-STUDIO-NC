import React from 'react';
import Link from 'next/link';
import { Instagram, Lock, MapPin, MessageCircle } from 'lucide-react';
import { BrandId } from '@/lib/types';
import {
  ASSETS,
  PRODUCTION_DOMAINS,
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
      'Café de especialidad, catas y un espacio para encontrarnos en Modelia, Bogotá.',
    surface: 'border-[#D8D2C7] bg-white text-[#222220]',
    rule: 'border-[#E4E0D8]',
    accent: '#FF6100',
    instagram: SOCIAL.gratitudInstagram,
    whatsapp: buildWhatsAppUrl(
      'Hola Gratitud Coffee, quisiera información sobre sus cafés y experiencias.'
    ),
    external: { label: 'Almas en Gratitud', href: PRODUCTION_DOMAINS.almas },
  },
  almas: {
    logo: ASSETS.logos.almas,
    tagline: 'Acompañamiento espiritual y formación',
    description:
      'Acompañamiento espiritual, formación y experiencias de Felipe Trujillo.',
    surface: 'border-[#D9CFC0] bg-[#FAF7F2] text-[#29251F]',
    rule: 'border-[#DED4C5]',
    accent: '#C6A56D',
    instagram: SOCIAL.almasInstagram,
    whatsapp: buildWhatsAppUrl(
      'Hola Felipe, quisiera información sobre una sesión en Almas en Gratitud.'
    ),
    external: { label: 'Gratitud Coffee', href: PRODUCTION_DOMAINS.gratitud },
  },
} as const;

export function BrandFooter({ brandName, brandId, variant = 'light' }: BrandFooterProps) {
  const year = new Date().getFullYear();
  const isAdmin = variant === 'admin';

  if (isAdmin || !brandId) {
    return (
      <footer className="mt-auto px-5 pb-8 pt-10">
        <div className="mx-auto max-w-[1360px] border-t border-[#E4E2DC] pt-5 text-center text-[10px] font-medium uppercase tracking-[0.12em] text-[#8A857C]">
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
    <footer className="mt-16 px-5 pb-10 sm:px-8 lg:px-12">
      <div
        className={`relative overflow-hidden rounded-[26px] border px-6 py-8 sm:px-10 sm:py-10 ${copy.surface}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: copy.accent, opacity: 0.1 }}
        />

        <div className="relative">
          <div className="flex flex-col gap-9 xl:flex-row xl:items-start xl:justify-between">
            <div className="max-w-sm space-y-3">
              <img
                src={copy.logo}
                alt={brandName}
                className="h-8 w-auto object-contain sm:h-9"
                referrerPolicy="no-referrer"
              />
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A857C]">
                {copy.tagline}
              </p>
              <p className="max-w-[38ch] text-xs leading-relaxed text-[#6B6862]">
                {copy.description}
              </p>
            </div>

            <nav
              aria-label={`Navegación del pie de página de ${brandName}`}
              className="grid grid-cols-2 gap-x-10 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5A5A56] sm:flex sm:flex-wrap sm:gap-x-8"
            >
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-[#222220]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={copy.external.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#222220]"
              >
                {copy.external.label}
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={copy.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram de ${brandName}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D2C7] text-[#5A5A56] transition-colors hover:border-[#222220] hover:text-[#222220]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={copy.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp de ${brandName}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D2C7] text-[#5A5A56] transition-colors hover:border-[#222220] hover:text-[#222220]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            className={`mt-9 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#8A857C] ${copy.rule}`}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              Modelia, Bogotá
            </span>
            <Link
              href={ROUTES.admin.home}
              aria-label="Acceso equipo"
              title="Acceso equipo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full opacity-50 transition-opacity hover:opacity-100"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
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
