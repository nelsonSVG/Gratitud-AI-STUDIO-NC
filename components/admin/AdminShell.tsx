'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Boxes,
  FolderKanban,
  Image as ImageIcon,
  Info,
  LogOut,
  Network,
  Palette,
  RotateCcw,
  Tag,
} from 'lucide-react';
import { ASSETS, ROUTES } from '@/lib/links';
import { useCatalogStore } from '@/lib/catalog-store';

const ADMIN_NAV = [
  { label: 'Catálogo', href: ROUTES.admin.catalogo, icon: FolderKanban },
  { label: 'Inventario', href: ROUTES.admin.inventario, icon: Boxes },
  { label: 'Etiquetas SVG', href: ROUTES.admin.etiquetas, icon: Tag },
  { label: 'Mockups', href: ROUTES.admin.mockups, icon: ImageIcon },
  { label: 'Branding', href: ROUTES.admin.branding, icon: Palette },
  { label: 'Mapa', href: ROUTES.admin.mapa, icon: Network },
];

interface AdminShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AdminShell({ title, subtitle, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const { resetCatalogState } = useCatalogStore();

  async function handleLogout() {
    setLoggingOut(true);
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/');
    router.refresh();
  }

  return (
    <div className="flex-1 bg-[#F8F8F6] text-[#222220] flex flex-col">
      <div className="mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col lg:flex-row gap-6">
        {/* Sidebar de administración unificada */}
        <aside className="lg:w-64 shrink-0 space-y-4 no-print">
          <div className="bg-white rounded-xl border border-[#E4E2DC] p-5 space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[#E4E2DC]">
              <img
                src={ASSETS.logos.simbolo}
                alt="Símbolo Gratitud"
                className="w-7 h-7 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-gratitud-display text-sm font-bold text-[#222220]">
                  Administración unificada
                </p>
                <p className="text-[11px] text-[#5A5A56]">Gratitud · Almas</p>
              </div>
            </div>

            <nav aria-label="Navegación del panel local" className="space-y-1">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#34483C] text-[#F6F5F0]'
                        : 'text-[#444444] hover:bg-[#F3F2EE] hover:text-[#222220]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#E4E2DC] space-y-2">
              <button
                type="button"
                onClick={resetCatalogState}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#444444] bg-[#F3F2EE] hover:bg-[#E7E5DE] rounded-lg transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                Restablecer borradores
              </button>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#FF6100] bg-[#FFF1E8] hover:bg-[#FF6100]/15 disabled:opacity-60 rounded-lg transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                {loggingOut ? 'Saliendo…' : 'Cerrar sesión'}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E4E2DC] p-4 text-xs text-[#5A5A56] space-y-2">
            <p className="font-semibold text-[#222220] flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#FF6100] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              Persistencia y producción
            </p>
            <p className="leading-relaxed">
              Los borradores, precios y etiquetas se guardan en el navegador. En producción, define{' '}
              <code className="font-data bg-[#F3F2EE] px-1 rounded">ADMIN_ENABLED=true</code> para
              activar el acceso con contraseña.
            </p>
          </div>
        </aside>

        {/* Contenido principal */}
        <main className="flex-1 min-w-0 space-y-6">
          <div className="bg-white rounded-xl border border-[#E4E2DC] px-6 py-5 no-print">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#FF6100]">
              Administración · Gratitud Coffee
            </p>
            <h1 className="font-gratitud-display text-2xl sm:text-3xl font-bold text-[#222220] mt-1">
              {title}
            </h1>
            <p className="text-sm text-[#5A5A56] mt-1">{subtitle}</p>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
