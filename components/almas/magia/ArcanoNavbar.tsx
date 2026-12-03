'use client';

import {useState} from 'react';
import Link from 'next/link';
import {Menu, X} from 'lucide-react';

const NAV_LINKS = [
  {href: '#experiencia', label: 'Tu arcano'},
  {href: '#sobre-felipe', label: 'Docente'},
  {href: '/magia-i', label: 'Curso Magia I'},
];

export default function ArcanoNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E0D6] bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <Link
          href="/magia-i"
          aria-label="Almas en Gratitud — Ir a Magia I"
          className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C74700]"
          onClick={() => setMobileOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/almas/logos/ALMAS_1_363cccd7.svg"
            alt="Almas en Gratitud"
            width={118}
            height={52}
            referrerPolicy="no-referrer"
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación de Arcano 2027"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) =>
            link.href.startsWith('/') ? (
              <Link
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-[#4A4947] underline-offset-4 transition-colors duration-150 hover:text-[#C74700] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C74700]"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-[#4A4947] underline-offset-4 transition-colors duration-150 hover:text-[#C74700] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C74700]"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/magia-i"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#C74700] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A83B00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C74700] sm:inline-flex"
          >
            Conocer Magia I
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="arcano-mobile-menu"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DED8CE] bg-white text-[#2D2D2C] transition-colors hover:border-[#C74700] hover:text-[#C74700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C74700] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="arcano-mobile-menu"
          aria-label="Navegación móvil de Arcano 2027"
          className="border-t border-[#E6E0D6] bg-[#FAF8F4] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                {link.href.startsWith('/') ? (
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#2D2D2C] transition-colors hover:bg-[#F1ECE3] hover:text-[#C74700]"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#2D2D2C] transition-colors hover:bg-[#F1ECE3] hover:text-[#C74700]"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/magia-i"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#C74700] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A83B00]"
              >
                Conocer Magia I
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
