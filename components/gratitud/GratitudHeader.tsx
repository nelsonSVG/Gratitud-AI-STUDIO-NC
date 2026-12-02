'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lock, Menu, X } from 'lucide-react';
import { ASSETS, ROUTES } from '@/lib/links';

const NAV_ITEMS = [
  { label: 'Inicio', href: ROUTES.gratitud.home },
  { label: 'Cafés', href: ROUTES.gratitud.cafes },
  { label: 'Catas', href: ROUTES.gratitud.catas },
  { label: 'Agenda y Eventos', href: ROUTES.gratitud.agenda },
  { label: 'El Espacio', href: ROUTES.gratitud.espacio },
];

export function GratitudHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/92 backdrop-blur-md border-b border-[#E4E0D8] no-print">
      <div className="w-full px-5 sm:px-8 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-6">
        {/* Logotipo oficial Gratitud Coffee directo sobre fondo claro */}
        <Link
          href={ROUTES.gratitud.home}
          className="inline-flex items-center shrink-0"
          aria-label="Gratitud Coffee Inicio"
        >
          <img
            src={ASSETS.logos.gratitud}
            alt="Gratitud Coffee"
            className="h-7 sm:h-8 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Navegación clara en una línea */}
        <nav aria-label="Navegación principal Gratitud Coffee" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-medium uppercase whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b ${
                  active
                    ? 'text-[#222220] border-[#C24600]'
                    : 'text-[#5A5A56] border-transparent hover:text-[#222220] hover:border-[#D6D1C7]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA principal, acceso equipo y menú móvil */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={ROUTES.gratitud.meditationKitLanding}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs oryzo-pill-cta whitespace-nowrap shrink-0"
          >
            Meditation Kit
          </Link>
          <Link
            href={ROUTES.admin.home}
            aria-label="Acceso equipo"
            title="Acceso equipo"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D6D1C7] text-[#5A5A56] opacity-60 transition hover:border-[#BDB6A9] hover:text-[#222220] hover:opacity-100"
          >
            <Lock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[20px] border border-[#D6D1C7] text-[#222220] hover:bg-[#F6F5F0] transition-colors"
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
          aria-label="Menú móvil Gratitud Coffee"
          className="md:hidden border-t border-[#E4E0D8] bg-white px-5 py-4 space-y-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-[20px] text-xs font-medium uppercase ${
                  active ? 'bg-[#F6F5F0] text-[#222220]' : 'text-[#5A5A56] hover:text-[#222220]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={ROUTES.gratitud.meditationKitLanding}
            onClick={() => setMobileOpen(false)}
            className="block px-5 py-3 text-center text-xs oryzo-pill-cta mt-2"
          >
            Meditation Kit
          </Link>
          <Link
            href={ROUTES.admin.home}
            onClick={() => setMobileOpen(false)}
            className="mt-1 inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A857C]"
          >
            <Lock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            Acceso equipo
          </Link>
        </nav>
      )}
    </header>
  );
}
