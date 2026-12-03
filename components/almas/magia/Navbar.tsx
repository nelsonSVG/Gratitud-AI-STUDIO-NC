'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import {LockKeyhole, Menu, MessageCircle, Sparkles, X} from 'lucide-react';
import {whatsappLink, WHATSAPP_MESSAGES} from '@/lib/almas/whatsapp';

const NAV_LINKS = [
  {href: '#programa', label: 'Programa'},
  {href: '#docente', label: 'Docente'},
  {href: '#inscripcion', label: 'Precios'},
  {href: '#preguntas', label: 'Preguntas'},
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E0D6] bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" aria-label="Almas en Gratitud, inicio" onClick={close} className="flex shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/almas/logos/ALMAS_1_363cccd7.svg"
            alt="Almas en Gratitud"
            width={118}
            height={52}
            referrerPolicy="no-referrer"
            className="h-9 w-auto sm:h-10"
          />
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#4A4947] underline-offset-4 transition-colors hover:text-[#C74700] hover:underline"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/arcano-2027"
            className="shrink-0 whitespace-nowrap text-sm font-semibold text-[#a63b00] underline-offset-4 transition-colors hover:text-[#C74700] hover:underline"
          >
            Tu arcano 2027
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/admin"
            aria-label="Acceso al panel de administración"
            className="hidden h-9 w-9 items-center justify-center rounded-lg text-[#B4ADA3] transition-colors hover:text-[#C74700] sm:inline-flex"
          >
            <LockKeyhole className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="#inscripcion"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#C74700] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#A83B00] sm:inline-flex"
          >
            Inscribirme
          </a>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Abrir menú"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DED8CE] bg-white text-[#2D2D2C] transition-colors hover:border-[#C74700] hover:text-[#C74700] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menú" className="fixed inset-0 z-50 flex h-[100dvh] flex-col bg-[#FAF8F4] md:hidden">
          <div className="flex h-16 items-center justify-between border-b border-[#E6E0D6] px-4">
            <a href="#inicio" onClick={close} aria-label="Almas en Gratitud, inicio">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/almas/logos/ALMAS_1_363cccd7.svg" alt="Almas en Gratitud" width={118} height={52} className="h-9 w-auto" />
            </a>
            <button
              type="button"
              onClick={close}
              aria-label="Cerrar menú"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DED8CE] bg-white text-[#2D2D2C]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Navegación móvil" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={close}
                    className="flex min-h-[56px] items-center border-b border-[#E6E0D6] font-serif text-2xl font-semibold text-[#232322]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/arcano-2027" onClick={close} className="flex min-h-[56px] items-center gap-2 border-b border-[#E6E0D6] font-serif text-2xl font-semibold text-[#a63b00]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                  Tu arcano 2027
                </Link>
              </li>
            </ul>
          </nav>

          <div className="space-y-3 border-t border-[#E6E0D6] bg-[#F5F1EA] px-5 py-5">
            <a
              href="#inscripcion"
              onClick={close}
              className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#C74700] px-5 text-base font-semibold text-white"
            >
              Inscribirme
            </a>
            <Link
              href="/arcano-2027"
              onClick={close}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-[#D8CFC2] bg-white px-5 text-base font-semibold text-[#7a2c00]"
            >
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              Descubre tu arcano 2027
            </Link>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.course)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 text-sm font-semibold text-[#4A4947] underline underline-offset-4"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Hablar con Felipe por WhatsApp
            </a>
            <Link href="/admin" className="flex items-center justify-center pt-1 text-xs text-[#B4ADA3]">
              Acceso al panel
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
