import {database} from '@/lib/almas/db';
import {formatCOP} from '@/lib/almas/magia-data';

export const dynamic = 'force-dynamic';

type MetricsRow = {
  page_views: string;
  checkout_started: string;
  payments_approved: string;
  payments_declined: string;
  revenue_in_cents: string;
  arcano_leads: string;
};

type AttemptRow = {
  reference: string;
  plan: string;
  amount_in_cents: number;
  status: string;
  created_at: Date;
};

const STATUS_STYLES: Record<string, string> = {
  APPROVED: 'bg-[#E4F3E7] text-[#1E6B34]',
  PENDING: 'bg-[#FBF0D8] text-[#8A5A00]',
  DECLINED: 'bg-[#FBE3DE] text-[#9D2900]',
  ERROR: 'bg-[#FBE3DE] text-[#9D2900]',
  VOIDED: 'bg-[#ECEAE6] text-[#5A554E]',
};

const PLAN_LABELS: Record<string, string> = {
  session: 'Una sesión',
  half: 'Mitad del programa',
  full: 'Programa completo',
};

export default async function AdminDashboard() {
  const db = database();
  const [metricsResult, recentResult] = await Promise.all([
    db.query<MetricsRow>(`select
      (select count(*) from analytics_events where kind = 'page_view') as page_views,
      count(*) as checkout_started,
      count(*) filter (where status = 'APPROVED') as payments_approved,
      count(*) filter (where status = 'DECLINED') as payments_declined,
      coalesce(sum(amount_in_cents) filter (where status = 'APPROVED'), 0) as revenue_in_cents,
      (select count(*) from leads_arcano) as arcano_leads
      from course_payment_attempts
      where reference not in ('magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado')`),
    db.query<AttemptRow>(
      "select reference, plan, amount_in_cents, status, created_at from course_payment_attempts where reference not in ('magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado') order by created_at desc limit 12",
    ),
  ]);

  const metrics = metricsResult.rows[0];
  const cards = [
    {label: 'Visitas', value: Number(metrics.page_views).toLocaleString('es-CO')},
    {label: 'Checkouts iniciados', value: Number(metrics.checkout_started).toLocaleString('es-CO')},
    {label: 'Pagos aprobados', value: Number(metrics.payments_approved).toLocaleString('es-CO')},
    {label: 'Ingresos aprobados', value: formatCOP(Number(metrics.revenue_in_cents) / 100)},
    {label: 'Leads del arcano', value: Number(metrics.arcano_leads).toLocaleString('es-CO')},
    {label: 'Pagos declinados', value: Number(metrics.payments_declined).toLocaleString('es-CO')},
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Resumen</h1>
        <p className="mt-1 text-sm text-[#5A554E]">Estado del embudo y de los últimos intentos de pago.</p>
      </div>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl border border-[#E6E0D6] bg-white p-4">
            <p className="text-xs font-medium text-[#6B6862]">{card.label}</p>
            <p className="mt-2 text-xl font-bold tabular-nums">{card.value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-[#E6E0D6] bg-white">
        <div className="flex items-center justify-between border-b border-[#EFEAE1] px-4 py-3">
          <h2 className="font-semibold">Intentos de pago recientes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-[#6B6862]">
                <th className="px-4 py-2">Referencia</th>
                <th className="px-4 py-2">Plan</th>
                <th className="px-4 py-2">Monto</th>
                <th className="px-4 py-2">Estado</th>
                <th className="px-4 py-2">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {recentResult.rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-[#6B6862]">
                    Todavía no hay intentos de pago.
                  </td>
                </tr>
              )}
              {recentResult.rows.map((row) => (
                <tr key={row.reference} className="border-t border-[#F1ECE3]">
                  <td className="px-4 py-2 font-mono text-xs">{row.reference.slice(-12)}</td>
                  <td className="px-4 py-2">{PLAN_LABELS[row.plan] ?? row.plan}</td>
                  <td className="px-4 py-2 tabular-nums">{formatCOP(row.amount_in_cents / 100)}</td>
                  <td className="px-4 py-2">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLES[row.status] ?? 'bg-[#ECEAE6] text-[#5A554E]'}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 tabular-nums text-[#5A554E]">
                    {new Date(row.created_at).toLocaleString('es-CO')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
