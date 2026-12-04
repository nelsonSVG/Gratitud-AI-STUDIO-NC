import {database} from '@/lib/almas/db';
import {formatCOP} from '@/lib/almas/magia-data';
import {getSession} from '@/lib/almas/session';
import Link from 'next/link';
import ManualWelcomeRecovery from '@/components/almas/magia/ManualWelcomeRecovery';

export const dynamic = 'force-dynamic';

type Row = {
  reference: string;
  full_name: string;
  email: string;
  plan: string;
  amount_in_cents: number;
  status: string;
  created_at: Date;
  source: string;
};

const PLAN_LABELS: Record<string, string> = {
  session: 'Una sesión',
  half: 'Mitad',
  full: 'Completo',
};

const STATUS_STYLES: Record<string, string> = {
  APPROVED: 'bg-[#E4F3E7] text-[#1E6B34]',
  PENDING: 'bg-[#FBF0D8] text-[#8A5A00]',
  DECLINED: 'bg-[#FBE3DE] text-[#9D2900]',
  ERROR: 'bg-[#FBE3DE] text-[#9D2900]',
  VOIDED: 'bg-[#ECEAE6] text-[#56554E]',
};

export default async function AdminInscritos() {
  const user = await getSession();
  const canRegisterManual = !!user && ['owner', 'admin', 'docente'].includes(user.role);
  const {rows} = await database().query<Row>(
    `select * from (
       select reference, full_name, email, plan, amount_in_cents, status, created_at, 'Wompi' as source
       from course_payment_attempts
       where reference not in ('magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado')
       union all
       select 'manual-' || id::text as reference, full_name, email, plan, amount_in_cents, status, created_at, 'Manual' as source
       from manual_payments
     ) as enrollments order by created_at desc limit 200`,
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Inscritos e intentos de pago</h1>
        <p className="mt-1 text-sm text-[#56554E]">Pagos de Wompi e inscripciones verificadas manualmente.</p>
        {canRegisterManual && <Link href="/admin/inscritos/nueva" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#FF6100] px-4 text-sm font-semibold text-white hover:bg-[#A83B00]">Registrar inscripción manual</Link>}
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E4E2DC] bg-white">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-[#56554E]">
              <th className="px-4 py-2">Nombre</th>
              <th className="px-4 py-2">Correo</th>
              <th className="px-4 py-2">Plan</th>
              <th className="px-4 py-2">Monto</th>
              <th className="px-4 py-2">Estado</th>
              <th className="px-4 py-2">Origen</th>
              <th className="px-4 py-2">Fecha</th>
              {canRegisterManual && <th className="px-4 py-2">Enlace</th>}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={canRegisterManual ? 8 : 7} className="px-4 py-6 text-center text-[#56554E]">
                  Todavía no hay inscripciones registradas.
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={row.reference} className="border-t border-[#F3F2EE]">
                <td className="px-4 py-2">{row.full_name}</td>
                <td className="px-4 py-2 text-[#56554E]">{row.email || 'No indicado'}</td>
                <td className="px-4 py-2">{PLAN_LABELS[row.plan] ?? row.plan}</td>
                <td className="px-4 py-2 tabular-nums">{formatCOP(row.amount_in_cents / 100)}</td>
                <td className="px-4 py-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLES[row.status] ?? 'bg-[#ECEAE6] text-[#56554E]'}`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-2">{row.source}</td>
                <td className="px-4 py-2 tabular-nums text-[#56554E]">
                  {new Date(row.created_at).toLocaleString('es-CO')}
                </td>
                {canRegisterManual && <td className="px-4 py-2">{row.source === 'Manual' && row.status === 'APPROVED' && <ManualWelcomeRecovery id={row.reference.slice(7)} />}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
