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

  const isDark = variant === 'dark';
  const containerClass = isDark
    ? 'bg-[#29251F] text-[#E8E2D6] border-t border-white/10'
    : variant === 'admin'
      ? 'bg-white text-[#444444] border-t border-[#E4E2DC]'
      : 'bg-[#ECEAE2] text-[#444444] border-t border-[#444444]/12';

  const mutedText = isDark ? 'text-[#C6BEB0]' : 'text-[#5A5A56]';
  const accentLink = isDark
    ? 'text-[#C6A56D] hover:text-[#DFC391]'
    : 'text-[#C24600] hover:text-[#FF6100]';

  return (
    <footer className={`${containerClass} mt-auto no-print`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-current/10 text-xs">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <Link href={ROUTES.index} className="hover:underline underline-offset-4">
              Índice del prototipo
            </Link>
            {brandId !== 'gratitud' && (
              <Link href={ROUTES.gratitud.home} className="hover:underline underline-offset-4">
                Gratitud Coffee
              </Link>
            )}
            {brandId !== 'almas' && (
              <Link href={ROUTES.almas.home} className="hover:underline underline-offset-4">
                Almas en Gratitud
              </Link>
            )}
            <Link href={ROUTES.admin.catalogo} className="hover:underline underline-offset-4">
              Panel de administración local
            </Link>
          </div>
          <span className={`${mutedText} text-center sm:text-right`}>
            Prototipo frontend · Sin pasarela de pagos ni envío real
          </span>
        </div>

        <p className={`pt-6 text-center text-xs tracking-wide ${mutedText}`}>
          © {year} {brandName}. All Rights Reserved. | Built by{' '}
          <a
            href={SVG_PARTNER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold transition-colors duration-200 ${accentLink}`}
          >
            SVG
          </a>
        </p>
      </div>
    </footer>
  );
}
