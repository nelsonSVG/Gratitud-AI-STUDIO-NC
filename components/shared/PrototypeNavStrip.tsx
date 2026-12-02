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
    <div className="bg-[#ECEAE2] text-[#5A5A56] text-[11px] font-medium uppercase border-b border-dashed border-[#D6D1C7] no-print">
      <div className="w-full px-5 sm:px-8 lg:px-12 h-8 flex items-center justify-between gap-4">
        <div className="hidden sm:flex items-center gap-2 whitespace-nowrap shrink-0 text-[#5A5A56]">
          <Layers className="w-3.5 h-3.5 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
          <span>Prototipo de revisión</span>
        </div>
        <nav
          aria-label="Selector de entornos del prototipo"
          className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-3 sm:gap-5 whitespace-nowrap"
        >
          <Link
            href={ROUTES.index}
            className={`py-0.5 transition-colors hover:text-[#222220] ${
              activeContext === 'index'
                ? 'text-[#222220] border-b border-dashed border-[#C24600]'
                : 'text-[#5A5A56]'
            }`}
          >
            Índice
          </Link>
          <span aria-hidden="true" className="text-[#C8C2B6]">/</span>
          <Link
            href={ROUTES.gratitud.home}
            className={`py-0.5 transition-colors hover:text-[#222220] ${
              activeContext === 'gratitud'
                ? 'text-[#222220] border-b border-dashed border-[#C24600]'
                : 'text-[#5A5A56]'
            }`}
          >
            <span className="sm:hidden">Gratitud</span>
            <span className="hidden sm:inline">Gratitud Coffee</span>
          </Link>
          <span aria-hidden="true" className="text-[#C8C2B6]">/</span>
          <Link
            href={ROUTES.almas.home}
            className={`py-0.5 transition-colors hover:text-[#222220] ${
              activeContext === 'almas'
                ? 'text-[#222220] border-b border-dashed border-[#856632]'
                : 'text-[#5A5A56]'
            }`}
          >
            <span className="sm:hidden">Almas</span>
            <span className="hidden sm:inline">Almas en Gratitud</span>
          </Link>
          <span aria-hidden="true" className="text-[#C8C2B6]">/</span>
          <Link
            href={ROUTES.admin.catalogo}
            className={`py-0.5 transition-colors hover:text-[#222220] ${
              activeContext === 'admin'
                ? 'text-[#222220] border-b border-dashed border-[#34483C]'
                : 'text-[#5A5A56]'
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
