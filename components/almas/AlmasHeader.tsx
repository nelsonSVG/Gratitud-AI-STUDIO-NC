'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';

const NAV_ITEMS = [
  { label: 'Felipe', href: ROUTES.almas.felipe },
  { label: 'Servicios', href: ROUTES.almas.servicios },
  { label: 'Experiencias', href: ROUTES.almas.experiencias },
  { label: 'Formación', href: ROUTES.almas.formacion },
  { label: 'Podcast', href: ROUTES.almas.podcast },
];

export function AlmasHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[#FAF7F2]/92 backdrop-blur-md border-b border-dashed border-[#D6D1C7] no-print">
      <div className="w-full px-5 sm:px-8 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-6">
        <Link
          href={ROUTES.almas.home}
          className="inline-flex items-center shrink-0"
          aria-label="Almas en Gratitud Inicio"
        >
          <img
            src={ASSETS.logos.almas}
            alt="Almas en Gratitud"
            className="h-8 sm:h-9 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </Link>

        <nav aria-label="Navegación principal Almas en Gratitud" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-medium uppercase whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b border-dashed ${
                  active
                    ? 'text-[#29251F] border-[#856632]'
                    : 'text-[#5A5A56] border-transparent hover:text-[#29251F] hover:border-[#D6D1C7]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl('Hola Felipe, quisiera consultar sobre una sesión en Almas en Gratitud.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs almas-pill-cta whitespace-nowrap shrink-0"
          >
            Consultar sesión
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[12px] border border-dashed border-[#D6D1C7] text-[#29251F] hover:bg-white transition-colors"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menú móvil Almas en Gratitud"
          className="md:hidden border-t border-dashed border-[#D6D1C7] bg-[#FAF7F2] px-5 py-4 space-y-1.5"
        >
          <Link
            href={ROUTES.almas.home}
            onClick={() => setMobileOpen(false)}
            className={`block px-4 py-2.5 rounded-[12px] text-xs font-medium uppercase ${
              pathname === ROUTES.almas.home ? 'bg-white text-[#29251F]' : 'text-[#5A5A56] hover:text-[#29251F]'
            }`}
          >
            Inicio
          </Link>
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-[12px] text-xs font-medium uppercase ${
                  active ? 'bg-white text-[#29251F]' : 'text-[#5A5A56] hover:text-[#29251F]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={buildWhatsAppUrl('Hola Felipe, quisiera consultar sobre una sesión en Almas en Gratitud.')}
            target="_blank"
            rel="noopener noreferrer"
            className="block px-5 py-3 text-center text-xs almas-pill-cta mt-2"
          >
            Consultar sesión
          </a>
        </nav>
      )}
    </header>
  );
}
