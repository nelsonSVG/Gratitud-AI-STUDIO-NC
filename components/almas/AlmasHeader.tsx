'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Lock, Menu, X } from 'lucide-react';
import { ASSETS, CROSS_SITE, ROUTES, buildWhatsAppUrl } from '@/lib/links';

const NAV_ITEMS = [
  { label: 'Sobre mí', href: ROUTES.almas.sobreMi },
  { label: 'Servicios', href: ROUTES.almas.servicios },
  { label: 'Experiencias', href: ROUTES.almas.experiencias },
  { label: 'Formación', href: ROUTES.almas.formacion },
  { label: 'Podcast', href: ROUTES.almas.podcast },
  { label: 'Almas aliadas', href: ROUTES.almas.aliadas },
];

export function AlmasHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[#FAF7F2]/94 backdrop-blur-md border-b border-[#DFD8CC] no-print">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4 lg:gap-8">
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

        <nav aria-label="Navegación principal Almas en Gratitud" className="hidden md:flex items-center gap-5 lg:gap-6">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b ${
                  active
                    ? 'text-[#26221C] border-[#856632]'
                    : 'text-[#5E574D] border-transparent hover:text-[#26221C] hover:border-[#DFD8CC]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={CROSS_SITE.gratitud.home}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir Gratitud Coffee en una nueva pestaña"
            className="inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 text-[#FF6100] py-1 border-b border-transparent hover:text-[#26221C] hover:border-[#FF6100] transition-colors duration-150"
          >
            <span>Gratitud Coffee</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={buildWhatsAppUrl('Hola Felipe, quisiera consultar sobre una sesión en Almas en Gratitud.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs almas-pill-cta whitespace-nowrap shrink-0"
          >
            Consultar sesión
          </a>
          <Link
            href={ROUTES.admin.home}
            prefetch={false}
            aria-label="Acceso equipo"
            title="Acceso equipo"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD8CC] text-[#5E574D] opacity-55 transition hover:border-[#26221C] hover:text-[#26221C] hover:opacity-100"
          >
            <Lock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DFD8CC] bg-white text-[#26221C] transition-colors"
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
          className="md:hidden border-t border-[#DFD8CC] bg-[#FAF7F2] px-5 py-4 space-y-1.5"
        >
          <Link
            href={ROUTES.almas.home}
            onClick={() => setMobileOpen(false)}
            className={`block px-4 py-2.5 rounded-[12px] text-sm font-medium ${
              pathname === ROUTES.almas.home ? 'bg-white text-[#26221C]' : 'text-[#5E574D]'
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
                className={`block px-4 py-2.5 rounded-[12px] text-sm font-medium ${
                  active ? 'bg-white text-[#26221C]' : 'text-[#5E574D]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={CROSS_SITE.gratitud.home}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-4 py-2.5 rounded-[12px] text-sm font-semibold text-[#FF6100] hover:bg-white"
          >
            <span>Gratitud Coffee</span>
            <ArrowUpRight className="w-4 h-4 opacity-80" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={buildWhatsAppUrl('Hola Felipe, quisiera consultar sobre una sesión en Almas en Gratitud.')}
            target="_blank"
            rel="noopener noreferrer"
            className="block px-5 py-3 text-center text-xs almas-pill-cta mt-2"
          >
            Consultar sesión
          </a>
          <Link
            href={ROUTES.admin.home}
            prefetch={false}
            onClick={() => setMobileOpen(false)}
            className="mt-1 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#5E574D]"
          >
            <Lock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            Acceso equipo
          </Link>
        </nav>
      )}
    </header>
  );
}
