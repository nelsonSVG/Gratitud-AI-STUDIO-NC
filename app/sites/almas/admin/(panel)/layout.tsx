import Link from 'next/link';
import {redirect} from 'next/navigation';
import AdminLogoutButton from '@/components/almas/magia/AdminLogoutButton';
import {getSession} from '@/lib/almas/session';
import {canEditSettings, canManageUsers, canPreviewPayment, ROLE_LABELS, type UserRole} from '@/lib/almas/user-auth';

export const dynamic = 'force-dynamic';

export default async function PanelLayout({children}: {children: React.ReactNode}) {
  const user = await getSession();
  if (!user) redirect('/admin/login');

  const nav = [
    {href: '/admin', label: 'Resumen'},
    {href: '/admin/medicion', label: 'Medición'},
    {href: '/admin/inscritos', label: 'Inscritos'},
    {href: '/admin/leads', label: 'Leads'},
  ];
  if (canEditSettings(user.role)) nav.push({href: '/admin/configuracion', label: 'Configuración'});
  if (canPreviewPayment(user.role)) nav.push({href: '/admin/vista-pago', label: 'Vista de pago'});
  if (canManageUsers(user.role)) nav.push({href: '/admin/usuarios', label: 'Usuarios'});
  nav.push({href: '/admin/mi-cuenta', label: 'Mi cuenta'});

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#20201D]">
      <header className="border-b border-[#E4E2DC] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-sm font-bold tracking-tight text-[#20201D]">Almas en Gratitud · Panel</span>
            <nav aria-label="Panel" className="flex flex-wrap gap-x-5 gap-y-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-[#56554E] underline-offset-4 transition-colors hover:text-[#FF6100] hover:underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-right text-xs text-[#56554E]">
              <span className="block font-semibold text-[#20201D]">{user.name}</span>
              {ROLE_LABELS[user.role as UserRole] ?? user.role}
            </span>
            <Link
              href="/magia-i"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#56554E] underline-offset-4 hover:text-[#FF6100] hover:underline"
            >
              Ver sitio
            </Link>
            <AdminLogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
