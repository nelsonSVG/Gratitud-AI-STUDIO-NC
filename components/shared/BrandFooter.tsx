import React from 'react';
import Link from 'next/link';
import { BrandId } from '@/lib/types';
import { PRODUCTION_DOMAINS, ROUTES, SVG_PARTNER_URL } from '@/lib/links';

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

export function BrandFooter({ brandName, brandId, variant = 'light' }: BrandFooterProps) {
  const year = new Date().getFullYear();
  const isAdmin = variant === 'admin';

  const containerClass = isAdmin
    ? 'bg-white text-[#444444] border-t border-[#E4E2DC]'
    : brandId === 'almas'
      ? 'bg-[#FAF7F2] text-[#29251F] border-t border-dashed border-[#D6D1C7]'
      : 'bg-white text-[#222220] border-t border-dashed border-[#D6D1C7]';

  const mutedText = 'text-[#5A5A56]';
  const links = brandId === 'almas' ? ALMAS_LINKS : brandId === 'gratitud' ? GRATITUD_LINKS : [];
  const external =
    brandId === 'almas'
      ? { label: 'Gratitud Coffee', href: PRODUCTION_DOMAINS.gratitud }
      : brandId === 'gratitud'
        ? { label: 'Almas en Gratitud', href: PRODUCTION_DOMAINS.almas }
        : null;

  return (
    <footer className={`${containerClass} mt-auto no-print`}>
      <div className="w-full px-5 sm:px-8 lg:px-12 py-10">
        {links.length > 0 && (
          <div
            className={`flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b ${
              isAdmin ? 'border-[#E4E2DC]' : 'border-dashed border-[#D6D1C7]'
            } text-xs font-medium`}
          >
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[#5A5A56] hover:text-[#C24600] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              {external && (
                <a
                  href={external.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5A5A56] hover:text-[#C24600] transition-colors"
                >
                  {external.label}
                </a>
              )}
            </div>
            <span className={`${mutedText} text-center sm:text-right text-[11px]`}>
              Modelia, Bogotá · Colombia
            </span>
          </div>
        )}

        <p className={`${links.length > 0 ? 'pt-6' : ''} text-center oryzo-legal ${mutedText}`}>
          © {year} {brandName}. All Rights Reserved. | Built by{' '}
          <a
            href={SVG_PARTNER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C24600] hover:underline underline-offset-4 transition-colors duration-150"
          >
            SVG
          </a>
        </p>
      </div>
    </footer>
  );
}
