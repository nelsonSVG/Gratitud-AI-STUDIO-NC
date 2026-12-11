'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, Bot, Boxes, CalendarClock, CalendarDays, GraduationCap, Home, LogOut, Settings, ShoppingBag, Sparkles, UserRound, Users } from 'lucide-react';
import { ASSETS } from '@/lib/links';
import { ADMIN_NAV_GROUPS, isAdminNavActive } from '@/lib/admin-navigation';

const NAV_ICONS = { home: Home, copilot: Sparkles, notifications: Bell, bell: Bell, products: Boxes, orders: ShoppingBag, events: CalendarDays, programs: GraduationCap, sessions: Sparkles, appointments: CalendarClock, leads: Users, assistants: Bot, settings: Settings };

interface AdminShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AdminShell({ title, subtitle, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch('/api/admin/notifications', { cache: 'no-store' });
        if (!response.ok) return;
        const data = await response.json() as { unread?: number };
        if (active) setUnread(Number(data.unread) || 0);
      } catch {
        // Si falla, el panel sigue funcionando sin badge.
      }
    }
    void load();
    const timer = window.setInterval(load, 60_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [pathname]);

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
            <Link href="/admin" className="flex min-h-11 items-center gap-3 rounded-lg pb-3 border-b border-[#E4E2DC] transition-opacity hover:opacity-80">
              <img
                src={ASSETS.logos.simbolo}
                alt="Símbolo Gratitud"
                className="w-7 h-7 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-gratitud-display text-sm font-bold text-[#222220]">
                  Panel de administración
                </p>
                <p className="text-[11px] text-[#5A5A56]">Gratitud Coffee · Almas en Gratitud</p>
              </div>
            </Link>

            <nav aria-label="Navegación del panel" className="space-y-4">
              {ADMIN_NAV_GROUPS.map((group) => (
                <div key={group.label} className="space-y-1">
                  <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A857C]">
                    {group.label}
                  </p>
                  {group.items.map((item) => {
                    const Icon = NAV_ICONS[item.icon];
                    const active = isAdminNavActive(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                         href={item.href}
                         aria-current={active ? 'page' : undefined}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#0D3A52] text-white'
                            : 'text-[#444444] hover:bg-[#F3F2EE] hover:text-[#222220]'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>{item.label}</span>
                        {item.href === '/admin/notificaciones' && unread > 0 && (
                          <span className="ml-auto rounded-full bg-[#FF6100] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                            {unread > 99 ? '99+' : unread}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#E4E2DC] space-y-2">
              <Link href="/admin/mi-cuenta" className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-xs font-semibold text-[#444444] transition-colors hover:bg-[#F3F2EE]">
                <UserRound className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Mi cuenta
              </Link>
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
