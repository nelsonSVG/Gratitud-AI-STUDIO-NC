'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Lock, Menu, ShoppingBag, X } from 'lucide-react';
import { ASSETS, ROUTES } from '@/lib/links';
import { useCatalogStore } from '@/lib/catalog-store';
import { OrderBagDrawer } from '@/components/shared/OrderBagDrawer';

const NAV_ITEMS = [
  { label: 'Cafés', href: ROUTES.gratitud.cafes },
  { label: 'Catas', href: ROUTES.gratitud.catas },
  { label: 'Nuestro espacio', href: ROUTES.gratitud.espacio },
  { label: 'Agenda', href: ROUTES.gratitud.agenda },
];

export function GratitudHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalBagCount, setIsBagOpen } = useCatalogStore();

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#F8F7F2]/94 backdrop-blur-md border-b border-[#DDD8CE] no-print">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4 lg:gap-8">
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

          <nav
            aria-label="Navegación principal Gratitud Coffee"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === ROUTES.gratitud.cafes && pathname?.startsWith('/cafes/'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b ${
                    active
                      ? 'text-[#20201D] border-[#FF6100]'
                      : 'text-[#56554E] border-transparent hover:text-[#20201D] hover:border-[#DDD8CE]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={ROUTES.almas.home}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir Almas en Gratitud en una nueva pestaña"
              className="inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 text-[#856632] py-1 border-b border-transparent hover:text-[#20201D] hover:border-[#856632] transition-colors duration-150"
            >
              <span>Almas en Gratitud</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href={ROUTES.gratitud.meditationKitLanding}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs oryzo-pill-cta whitespace-nowrap shrink-0"
            >
              Meditation Kit
            </Link>
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Ver pedido de café (${totalBagCount} productos)`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DDD8CE] bg-white text-[#20201D] hover:border-[#FF6100] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              {totalBagCount > 0 && (
                <span className="font-data absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF6100] text-white text-[10px] font-semibold inline-flex items-center justify-center">
                  {totalBagCount}
                </span>
              )}
            </button>
            <Link
              href={ROUTES.admin.home}
              prefetch={false}
              aria-label="Acceso equipo"
              title="Acceso equipo"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD8CE] text-[#56554E] opacity-55 transition hover:border-[#20201D] hover:text-[#20201D] hover:opacity-100"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DDD8CE] bg-white text-[#20201D] transition-colors"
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
            className="md:hidden border-t border-[#DDD8CE] bg-white px-5 py-4 space-y-1.5"
          >
            <Link
              href={ROUTES.gratitud.home}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-[12px] text-sm font-medium ${
                pathname === ROUTES.gratitud.home ? 'bg-[#F8F7F2] text-[#20201D]' : 'text-[#56554E]'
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
                    active ? 'bg-[#F8F7F2] text-[#20201D]' : 'text-[#56554E]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={ROUTES.almas.home}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-4 py-2.5 rounded-[12px] text-sm font-semibold text-[#856632] hover:bg-[#FAF7F2]"
            >
              <span>Almas en Gratitud</span>
              <ArrowUpRight className="w-4 h-4 opacity-80" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <Link
              href={ROUTES.gratitud.meditationKitLanding}
              onClick={() => setMobileOpen(false)}
              className="block px-5 py-3 text-center text-xs oryzo-pill-cta mt-2"
            >
              Meditation Kit
            </Link>
            <Link
              href={ROUTES.admin.home}
              prefetch={false}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#56554E]"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              Acceso equipo
            </Link>
          </nav>
        )}
      </header>
      <OrderBagDrawer />
    </>
  );
}
