import {FunnelView} from '@/components/almas/magia/FunnelView';
import {database} from '@/lib/almas/db';
import {loadFunnelMetrics} from '@/lib/almas/funnel-metrics';

export const dynamic = 'force-dynamic';

export default async function MedicionPage() {
  let metrics: Awaited<ReturnType<typeof loadFunnelMetrics>> | null = null;
  try {
    const db = database();
    metrics = await loadFunnelMetrics((sql) => db.query(sql));
  } catch {
    // A database error is not an empty dataset.
  }
  if (!metrics) return <div><h1 className="text-2xl font-semibold">Medición</h1><p className="mt-3 text-sm text-[#5A554E]">No fue posible consultar las métricas. Inténtalo de nuevo más tarde.</p></div>;
  return <FunnelView {...metrics} />;
}
