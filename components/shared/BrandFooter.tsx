'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Instagram, Lock, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { BrandId } from '@/lib/types';
import { VisualArtId } from '@/lib/visual-assets';
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import {
  ASSETS,
  CROSS_SITE,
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
  { label: 'Kit Navidad', href: ROUTES.gratitud.kitNavidad },
  { label: 'Catas', href: ROUTES.gratitud.catas },
  { label: 'Visítanos', href: ROUTES.gratitud.espacio },
  { label: 'Agenda', href: ROUTES.gratitud.agenda },
  { label: 'Meditation Kit', href: ROUTES.gratitud.meditationKitLanding },
];

const ALMAS_LINKS = [
  { label: 'Sobre mí', href: ROUTES.almas.sobreMi },
  { label: 'Servicios', href: ROUTES.almas.servicios },
  { label: 'Experiencias', href: ROUTES.almas.experiencias },
  { label: 'Formación', href: ROUTES.almas.formacion },
  { label: 'Podcast', href: ROUTES.almas.podcast },
  { label: 'Almas aliadas', href: ROUTES.almas.aliadas },
];

const BRAND_COPY = {
  gratitud: {
    logo: ASSETS.logos.gratitud,
    tagline: 'Specialty Coffee | Ancestral | Holistic',
    description: '',
    surface: 'border-[#DDD8CE] bg-white text-[#20201D]',
    rule: 'border-[#DDD8CE]',
    accentText: 'text-[#FF6100]',
    iconAccent: 'text-[#FF6100]',
    hoverRing: 'hover:border-[#FF6100] hover:text-[#FF6100]',
    instagram: SOCIAL.gratitudInstagram,
    whatsapp: buildWhatsAppUrl(
      'Hola Felipe, quisiera información sobre los cafés y experiencias de Gratitud Coffee.'
    ),
    sibling: { label: 'Almas en Gratitud', href: CROSS_SITE.almas.home },
  },
  almas: {
    logo: ASSETS.logos.almas,
    tagline: 'Acompañamiento espiritual y formación',
    description:
      'Reflexión filosófica, tarot terapéutico, constelaciones, Almas Aliadas y formación simbólica guiada por Felipe Trujillo.',
    surface: 'border-[#DFD8CC] bg-white text-[#26221C]',
    rule: 'border-[#DFD8CC]',
    accentText: 'text-[#856632]',
    iconAccent: 'text-[#856632]',
    hoverRing: 'hover:border-[#856632] hover:text-[#856632]',
    instagram: SOCIAL.almasInstagram,
    whatsapp: buildWhatsAppUrl(
      'Hola Felipe, quisiera información sobre una sesión en Almas en Gratitud.'
    ),
    sibling: { label: 'Gratitud Coffee', href: CROSS_SITE.gratitud.home },
  },
} as const;

function resolveFooterArtworkForRoute(pathname: string | null, brandId: BrandId): VisualArtId {
  const path = pathname ?? '/';
  if (brandId === 'almas' || path.startsWith('/almas')) {
    if (path.startsWith('/almas/servicios')) return 'footerTarotConstellationGold';
    if (path.startsWith('/almas/experiencias')) return 'lunarMountainsGold';
    if (path.startsWith('/almas/formacion')) return 'footerTarotConstellationGold';
    if (path.startsWith('/almas/sobre-mi') || path.startsWith('/sobre-mi')) return 'footerAlmasBowlGold';
    if (path.startsWith('/almas/podcast')) return 'footerAlmasBowlGold';
    if (path.startsWith('/almas/aliadas')) return 'footerAliadasCircleGold';
    return 'holisticHorizonGold';
  }

  if (path === '/') return 'lunarMountains';
  if (path.startsWith('/cafes')) return 'footerCoffeeHarvestOrange';
  if (path.startsWith('/catas')) return 'footerCoffeeBrewOrange';
  if (path.startsWith('/meditation-kit') || path.startsWith('/productos/meditation-kit')) {
    return 'footerTarotRitualOrange';
  }
  if (path.startsWith('/espacio')) return 'footerCoffeeBrewOrange';
  if (path.startsWith('/agenda')) return 'footerTarotRitualOrange';
  return 'lunarMountains';
}

export function BrandFooter({ brandName, brandId, variant = 'light' }: BrandFooterProps) {
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const isAdmin = variant === 'admin';

  if (isAdmin || !brandId) {
    return (
      <footer className="mt-auto px-5 pb-8 pt-10">
        <div data-reveal className="mx-auto max-w-[1320px] border-t border-[#E4E2DC] pt-5 text-center text-[11px] font-medium uppercase tracking-[0.1em] text-[#8A857C]">
          © {year} {brandName}. All Rights Reserved. | Built by{' '}
          <a
            href={SVG_PARTNER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#FF6100] transition-colors hover:text-[#20201D]"
          >
            SVG
          </a>
        </div>
      </footer>
    );
  }

  const copy = BRAND_COPY[brandId];
  const links = brandId === 'almas' ? ALMAS_LINKS : GRATITUD_LINKS;
  const artworkName = resolveFooterArtworkForRoute(pathname, brandId);

  return (
    <footer className="mt-12 px-5 pb-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        <div className="mx-auto mb-7 w-[min(380px,78vw)] aspect-[16/9] flex items-end justify-center overflow-hidden">
          <VisualArtwork
            name={artworkName}
            expandable={false}
            className="w-full h-full flex items-end justify-center [&_img]:max-h-full [&_img]:max-w-full [&_img]:w-auto [&_img]:h-auto"
          />
        </div>
        <div data-reveal className={`relative overflow-hidden rounded-[22px] border px-6 py-9 sm:px-10 sm:py-11 ${copy.surface}`}>
          <div className="flex flex-col gap-9 xl:flex-row xl:items-start xl:justify-between">
            <div className="max-w-sm space-y-3">
              <img
                src={copy.logo}
                alt={brandName}
                className="h-8 w-auto object-contain sm:h-9"
                referrerPolicy="no-referrer"
              />
              <p className={`editorial-italic text-base ${copy.accentText}`}>
                {copy.tagline}
              </p>
              {copy.description ? (
                <p className="editorial-body max-w-[38ch] text-xs sm:text-sm text-[#56554E]">
                  {copy.description}
                </p>
              ) : null}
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
              <a
                href={copy.sibling.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors whitespace-nowrap ${
                  brandId === 'almas' ? 'hover:text-[#FF6100]' : 'hover:text-[#856632]'
                }`}
              >
                {copy.sibling.label}
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={copy.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram de ${brandName}`}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD8CE] text-[#56554E] transition-colors ${copy.hoverRing}`}
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={copy.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp de ${brandName}`}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD8CE] text-[#56554E] transition-colors ${copy.hoverRing}`}
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div
            className={`mt-9 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-xs font-medium text-[#6B6862] ${copy.rule}`}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className={`h-3.5 w-3.5 ${copy.iconAccent}`} strokeWidth={1.5} aria-hidden="true" />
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
              className={`font-semibold transition-colors ${
                brandId === 'almas'
                  ? 'text-[#856632] hover:text-[#26221C]'
                  : 'text-[#FF6100] hover:text-[#20201D]'
              }`}
            >
              SVG
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
