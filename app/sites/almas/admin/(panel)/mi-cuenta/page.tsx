import {redirect} from 'next/navigation';
import {getSession} from '@/lib/almas/session';
import {ROLE_LABELS, type UserRole} from '@/lib/almas/user-auth';
import AdminPasswordForm from '@/components/almas/magia/AdminPasswordForm';

export const dynamic = 'force-dynamic';

export default async function MiCuenta() {
  const session = await getSession();
  if (!session) redirect('/admin/login');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Mi cuenta</h1>
        <p className="mt-1 text-sm text-[#5A554E]">Hola, {session.name}. Aquí puedes cambiar tu contraseña.</p>
      </div>

      <dl className="grid grid-cols-1 gap-4 rounded-xl border border-[#E6E0D6] bg-white p-5 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B6862]">Usuario</dt>
          <dd className="mt-1 font-mono">{session.username}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B6862]">Correo</dt>
          <dd className="mt-1 text-[#5A554E]">{session.email}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B6862]">Rol</dt>
          <dd className="mt-1">{ROLE_LABELS[session.role as UserRole] ?? session.role}</dd>
        </div>
      </dl>

      <AdminPasswordForm />
    </div>
  );
}
