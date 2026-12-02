import React from 'react';
import Link from 'next/link';
import { BrandId } from '@/lib/types';
import { ROUTES, SVG_PARTNER_URL } from '@/lib/links';

interface BrandFooterProps {
  brandName: string;
  brandId?: BrandId;
  variant?: 'light' | 'dark' | 'admin';
}

export function BrandFooter({ brandName, brandId, variant = 'light' }: BrandFooterProps) {
  const year = new Date().getFullYear();

  const isAdmin = variant === 'admin';
  const containerClass = isAdmin
    ? 'bg-white text-[#444444] border-t border-[#E4E2DC]'
    : brandId === 'almas'
      ? 'bg-[#FAF7F2] text-[#29251F] border-t border-dashed border-[#D6D1C7]'
      : 'bg-white text-[#222220] border-t border-dashed border-[#D6D1C7]';

  const mutedText = 'text-[#5A5A56]';

  return (
    <footer className={`${containerClass} mt-auto no-print`}>
      <div className="w-full px-5 sm:px-8 lg:px-12 py-10">
        <div
          className={`flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b ${
            isAdmin ? 'border-[#E4E2DC]' : 'border-dashed border-[#D6D1C7]'
          } text-xs font-medium uppercase`}
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
            <Link href={ROUTES.index} className="underline underline-offset-4 hover:text-[#C24600] transition-colors">
              Índice del prototipo
            </Link>
            {brandId !== 'gratitud' && (
              <Link href={ROUTES.gratitud.home} className="underline underline-offset-4 hover:text-[#C24600] transition-colors">
                Gratitud Coffee
              </Link>
            )}
            {brandId !== 'almas' && (
              <Link href={ROUTES.almas.home} className="underline underline-offset-4 hover:text-[#856632] transition-colors">
                Almas en Gratitud
              </Link>
            )}
            <Link href={ROUTES.admin.catalogo} className="underline underline-offset-4 hover:text-[#34483C] transition-colors">
              Panel de administración local
            </Link>
          </div>
          <span className={`${mutedText} text-center sm:text-right text-[11px]`}>
            Prototipo frontend · Sin pasarela de pagos ni envío real
          </span>
        </div>

        <p className={`pt-6 text-center oryzo-legal ${mutedText}`}>
          © {year} {brandName}. All Rights Reserved. | Built by{' '}
          <a
            href={SVG_PARTNER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C24600] hover:underline underline-offset-4 transition-colors duration-150"
          >
            SVG
          </a>
        </p>
      </div>
    </footer>
  );
}
