'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { ASSETS, ROUTES } from '@/lib/links';

const NAV_ITEMS = [
  { label: 'Inicio', href: ROUTES.gratitud.home },
  { label: 'Cafés', href: ROUTES.gratitud.cafes },
  { label: 'Catas', href: ROUTES.gratitud.catas },
  { label: 'El Espacio', href: ROUTES.gratitud.espacio },
  { label: 'Agenda', href: ROUTES.gratitud.agenda },
];

export function GratitudHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[#F6F5F0]/95 backdrop-blur-sm border-b border-[#444444]/12 no-print">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Logotipo oficial Gratitud Coffee sin redibujo */}
        <Link
          href={ROUTES.gratitud.home}
          className="flex items-center shrink-0 focus-visible:rounded"
          aria-label="Gratitud Coffee Inicio"
        >
          <img
            src={ASSETS.logos.gratitud}
            alt="Gratitud Coffee"
            className="h-9 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Zona 2: 5 enlaces limpios de una sola línea */}
        <nav aria-label="Navegación principal Gratitud Coffee" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 ${
                  active
                    ? 'text-[#34483C] border-[#C24600]'
                    : 'text-[#444444] border-transparent hover:text-[#222220] hover:border-[#444444]/30'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zona 3: 1 acción principal + menú móvil */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={ROUTES.gratitud.meditationKitLanding}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#F6F5F0] bg-[#34483C] hover:bg-[#27372D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Meditation Kit
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#444444]/20 text-[#444444] hover:bg-[#ECEAE2] transition-colors"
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
          className="md:hidden border-t border-[#444444]/12 bg-[#F6F5F0] px-4 py-4 space-y-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active ? 'bg-[#34483C] text-[#F6F5F0]' : 'text-[#444444] hover:bg-[#ECEAE2]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={ROUTES.gratitud.meditationKitLanding}
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold bg-[#C24600] text-white"
          >
            Meditation Kit
          </Link>
        </nav>
      )}
    </header>
  );
}
