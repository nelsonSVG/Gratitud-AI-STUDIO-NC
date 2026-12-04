import {redirect} from 'next/navigation';
import {database} from '@/lib/almas/db';
import {getSession} from '@/lib/almas/session';
import {canManageUsers, ROLE_LABELS, type UserRole} from '@/lib/almas/user-auth';
import AdminUsersForm from '@/components/almas/magia/AdminUsersForm';
import AdminUserActions from '@/components/almas/magia/AdminUserActions';

export const dynamic = 'force-dynamic';

type Row = {
  id: string;
  username: string;
  email: string;
  name: string;
  role: string;
  active: boolean;
  created_at: Date;
  last_login_at: Date | null;
};

export default async function AdminUsuarios() {
  const session = await getSession();
  if (!canManageUsers(session?.role)) redirect('/admin');

  const {rows} = await database().query<Row>(
    'select id, username, email, name, role, active, created_at, last_login_at from app_users order by created_at asc',
  );
  const isOwner = session?.role === 'owner';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Usuarios y accesos</h1>
        <p className="mt-1 text-sm text-[#56554E]">
          Cada persona entra con su usuario y contraseña. Como propietario puedes crear cuentas, cambiar roles,
          desactivar accesos y restablecer claves.
        </p>
      </div>

      <AdminUsersForm isOwner={isOwner} />

      <div className="overflow-x-auto rounded-xl border border-[#E4E2DC] bg-white">
        <table className="w-full min-w-[980px] text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-[#56554E]">
              <th className="px-4 py-2">Usuario</th>
              <th className="px-4 py-2">Nombre</th>
              <th className="px-4 py-2">Correo</th>
              <th className="px-4 py-2">Rol</th>
              <th className="px-4 py-2">Estado</th>
              <th className="px-4 py-2">Último ingreso</th>
              <th className="px-4 py-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-[#F3F2EE] align-top">
                <td className="px-4 py-2 font-mono text-xs">{row.username}</td>
                <td className="px-4 py-2">{row.name}</td>
                <td className="px-4 py-2 text-[#56554E]">{row.email}</td>
                <td className="px-4 py-2">{ROLE_LABELS[row.role as UserRole] ?? row.role}</td>
                <td className="px-4 py-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      row.active ? 'bg-[#E4F3E7] text-[#1E6B34]' : 'bg-[#ECEAE6] text-[#56554E]'
                    }`}
                  >
                    {row.active ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="px-4 py-2 tabular-nums text-[#56554E]">
                  {row.last_login_at ? new Date(row.last_login_at).toLocaleString('es-CO') : 'Nunca'}
                </td>
                <td className="px-4 py-2">
                  <AdminUserActions
                    id={row.id}
                    role={row.role}
                    active={row.active}
                    isSelf={row.id === session?.id}
                    isOwner={isOwner}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs leading-relaxed text-[#56554E]">
        Las contraseñas se guardan cifradas y no se pueden leer, ni siquiera desde el panel. Si alguien la olvida, usa
        «Restablecer clave» y compártele la nueva clave temporal. Propietario y Administrador gestionan usuarios.
        Editor puede cambiar configuración. Docente y Lector solo consultan.
      </p>
    </div>
  );
}
