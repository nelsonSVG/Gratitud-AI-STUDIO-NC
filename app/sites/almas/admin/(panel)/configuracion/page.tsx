import {getCourseSettings} from '@/lib/almas/settings';
import AdminSettingsForm from '@/components/almas/magia/AdminSettingsForm';
import {redirect} from 'next/navigation';
import {getSession} from '@/lib/almas/session';
import {canEditSettings} from '@/lib/almas/user-auth';

export const dynamic = 'force-dynamic';

export default async function AdminConfiguracion() {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!canEditSettings(user.role)) redirect('/admin');
  const settings = await getCourseSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Configuración</h1>
        <p className="mt-1 text-sm text-[#56554E]">
          Precios, fecha y canales. Los precios se usan tanto en la vitrina pública como en el cobro de Wompi.
        </p>
      </div>

      {settings ? (
        <AdminSettingsForm initial={settings} />
      ) : (
        <p className="rounded-xl border border-[#E6D6C8] bg-[#FBF4EC] p-4 text-sm text-[#7A4A1E]">
          No se pudo cargar la configuración. Verifica que la migración <code>db/002_admin.sql</code> esté aplicada en la base.
        </p>
      )}

      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5 sm:p-6">
        <h2 className="text-base font-semibold text-[#232322]">Vista previa de estados de pago</h2>
        <p className="mt-1 text-sm text-[#56554E]">
          Vistas de ejemplo protegidas, sin acceso al grupo privado.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            {label: 'Aprobado', href: '/admin/vista-pago?estado=aprobado'},
            {label: 'Pendiente', href: '/admin/vista-pago?estado=pendiente'},
            {label: 'Declinado', href: '/admin/vista-pago?estado=declinado'},
            {label: 'No encontrado', href: '/admin/vista-pago?estado=no-encontrado'},
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center rounded-lg border border-[#D8D0C4] bg-[#F8F7F2] px-4 text-sm font-semibold text-[#3B3A37] transition-colors hover:border-[#FF6100] hover:text-[#FF6100]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
