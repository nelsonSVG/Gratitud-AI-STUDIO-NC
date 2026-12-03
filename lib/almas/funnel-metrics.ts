export const FUNNEL_EVENTS = [
  {kind: 'arcano_started', label: 'Inicio del arcano'},
  {kind: 'arcano_revealed', label: 'Arcano revelado'},
  {kind: 'arcano_reading_opened', label: 'Lectura abierta'},
  {kind: 'arcano_lead_form_opened', label: 'Formulario de lectura abierto'},
  {kind: 'arcano_lead_created', label: 'Lead creado'},
  {kind: 'arcano_course_clicked', label: 'Clic hacia el curso'},
  {kind: 'checkout_opened', label: 'Checkout abierto'},
  {kind: 'checkout_breb_open', label: 'Transferencia Bre-B abierta'},
  {kind: 'checkout_started', label: 'Checkout iniciado'},
] as const;

export function buildFunnelMetrics(rows: {kind: string; count: string}[]) {
  const counts = new Map(rows.map((row) => [row.kind, Number(row.count)]));
  return FUNNEL_EVENTS.map((event) => ({...event, count: counts.get(event.kind) ?? 0}));
}

const DEMOS = "'magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado'";

type Query = (sql: string) => Promise<{rows: unknown[]}>;
type PaymentTotals = {wompi_count: string; wompi_cents: string; manual_count: string; manual_cents: string};

export async function loadFunnelMetrics(query: Query) {
  const [events, payments] = await Promise.all([
    query(`select kind, count(*) as count from analytics_events
      where kind in (${FUNNEL_EVENTS.map(({kind}) => `'${kind}'`).join(', ')})
      and (reference is null or reference not in (${DEMOS}))
      and (path is null or (path not like '/admin%' and path not like '/api%'))
      group by kind`),
    query(`select
      (select count(*) from course_payment_attempts where status = 'APPROVED' and reference not in (${DEMOS})) as wompi_count,
      (select coalesce(sum(amount_in_cents), 0) from course_payment_attempts where status = 'APPROVED' and reference not in (${DEMOS})) as wompi_cents,
      (select count(*) from manual_payments where status = 'APPROVED' and (reference is null or reference not in (${DEMOS}))) as manual_count,
      (select coalesce(sum(amount_in_cents), 0) from manual_payments where status = 'APPROVED' and (reference is null or reference not in (${DEMOS}))) as manual_cents`),
  ]);
  return {
    events: buildFunnelMetrics(events.rows as {kind: string; count: string}[]),
    payments: payments.rows[0] as PaymentTotals,
  };
}
