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
    <header className="sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#29251F]/12 no-print">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Logotipo oficial Almas en Gratitud sin redibujo */}
        <Link
          href={ROUTES.almas.home}
          className="flex items-center shrink-0 focus-visible:rounded"
          aria-label="Almas en Gratitud Inicio"
        >
          <img
            src={ASSETS.logos.almas}
            alt="Almas en Gratitud"
            className="h-10 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Zona 2: 5 enlaces limpios */}
        <nav aria-label="Navegación principal Almas en Gratitud" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 ${
                  active
                    ? 'text-[#29251F] border-[#856632]'
                    : 'text-[#444444] border-transparent hover:text-[#29251F] hover:border-[#29251F]/30'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zona 3: 1 acción principal */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl('Hola Felipe, quisiera consultar sobre una sesión en Almas en Gratitud.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF7F2] bg-[#29251F] hover:bg-[#3A352D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Consultar sesión
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#29251F]/20 text-[#29251F] hover:bg-[#F1ECE2] transition-colors"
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
          className="md:hidden border-t border-[#29251F]/12 bg-[#FAF7F2] px-4 py-4 space-y-2"
        >
          <Link
            href={ROUTES.almas.home}
            onClick={() => setMobileOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
              pathname === ROUTES.almas.home ? 'bg-[#29251F] text-[#FAF7F2]' : 'text-[#444444] hover:bg-[#EFEAE0]'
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
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active ? 'bg-[#29251F] text-[#FAF7F2]' : 'text-[#444444] hover:bg-[#EFEAE0]'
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
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold bg-[#C24600] text-white"
          >
            Consultar sesión
          </a>
        </nav>
      )}
    </header>
  );
}
