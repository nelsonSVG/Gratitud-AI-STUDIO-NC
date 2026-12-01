'use client';

import React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/lib/links';
import { Layers } from 'lucide-react';

interface PrototypeNavStripProps {
  activeContext: 'index' | 'gratitud' | 'almas' | 'admin';
}

export function PrototypeNavStrip({ activeContext }: PrototypeNavStripProps) {
  return (
    <div className="bg-[#242422] text-[#E6E3DC] text-xs border-b border-white/10 no-print">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
        <div className="hidden sm:flex items-center gap-2 whitespace-nowrap shrink-0 text-[#B8B4AC]">
          <Layers className="w-3.5 h-3.5 text-[#FF6100]" strokeWidth={1.5} aria-hidden="true" />
          <span>Prototipo de revisión</span>
        </div>
        <nav
          aria-label="Selector de entornos del prototipo"
          className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2.5 sm:gap-4 whitespace-nowrap"
        >
          <Link
            href={ROUTES.index}
            className={`transition-colors hover:text-white ${
              activeContext === 'index' ? 'text-white font-semibold underline underline-offset-4' : 'text-[#C8C4BC]'
            }`}
          >
            Índice
          </Link>
          <span aria-hidden="true" className="text-white/25">·</span>
          <Link
            href={ROUTES.gratitud.home}
            className={`transition-colors hover:text-white ${
              activeContext === 'gratitud' ? 'text-[#FF8533] font-semibold underline underline-offset-4' : 'text-[#C8C4BC]'
            }`}
          >
            <span className="sm:hidden">Gratitud</span>
            <span className="hidden sm:inline">Gratitud Coffee</span>
          </Link>
          <span aria-hidden="true" className="text-white/25">·</span>
          <Link
            href={ROUTES.almas.home}
            className={`transition-colors hover:text-white ${
              activeContext === 'almas' ? 'text-[#C6A56D] font-semibold underline underline-offset-4' : 'text-[#C8C4BC]'
            }`}
          >
            <span className="sm:hidden">Almas</span>
            <span className="hidden sm:inline">Almas en Gratitud</span>
          </Link>
          <span aria-hidden="true" className="text-white/25">·</span>
          <Link
            href={ROUTES.admin.catalogo}
            className={`transition-colors hover:text-white ${
              activeContext === 'admin' ? 'text-white font-semibold underline underline-offset-4' : 'text-[#C8C4BC]'
            }`}
          >
            <span className="sm:hidden">Admin</span>
            <span className="hidden sm:inline">Admin local</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
