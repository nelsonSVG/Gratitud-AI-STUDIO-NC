import React from 'react';
import {formatCOP} from '@/lib/almas/magia-data';
import type {loadFunnelMetrics} from '@/lib/almas/funnel-metrics';

type Props = Awaited<ReturnType<typeof loadFunnelMetrics>>;

export function FunnelView({events, payments}: Props) {
  const paymentGroups = [
    {label: 'Wompi', count: payments.wompi_count, cents: payments.wompi_cents},
    {label: 'Manuales', count: payments.manual_count, cents: payments.manual_cents},
  ];
  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A43B00]">Medición</p>
        <h1 className="mt-2 text-2xl font-semibold">Recorrido del arcano y el curso</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5A554E]">Conteos históricos de eventos, no son personas únicas ni conversiones. Una persona puede generar varios eventos; no se establece relación entre etapas ni con pagos.</p>
      </header>
      <section aria-labelledby="eventos" className="rounded-xl border border-[#E6E0D6] bg-white">
        <div className="border-b border-[#EFEAE1] p-5">
          <h2 id="eventos" className="font-semibold">Eventos del recorrido</h2>
          <p className="mt-1 text-sm text-[#5A554E]">La disponibilidad de estos eventos depende de su captura y despliegue. Un cero no indica que nadie haya completado una etapa.</p>
        </div>
        {events.every((event) => event.count === 0) && <p className="px-5 pt-4 text-sm text-[#5A554E]">No hay eventos registrados para estas etapas.</p>}
        <ol className="divide-y divide-[#EFEAE1]">
          {events.map((event, index) => (
            <li key={event.kind} className="flex items-center justify-between gap-4 px-5 py-3">
              <div><span className="mr-3 text-xs tabular-nums text-[#6B6862]">{String(index + 1).padStart(2, '0')}</span><span className="text-sm font-medium">{event.label}</span><span className="mt-1 block pl-7 font-mono text-xs text-[#6B6862]">{event.kind}</span></div>
              <span className="text-lg font-semibold tabular-nums">{event.count.toLocaleString('es-CO')}</span>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="pagos">
        <h2 id="pagos" className="text-lg font-semibold">Pagos aprobados</h2>
        <p className="mt-1 text-sm text-[#5A554E]">Registros de pago, no eventos del recorrido ni personas únicas. Los montos son totales registrados, no ingresos netos.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {paymentGroups.map((group) => <div key={group.label} className="rounded-xl border border-[#E6E0D6] bg-white p-5">
            <h3 className="font-semibold">{group.label}</h3>
            <p className="mt-3 text-2xl font-semibold tabular-nums">{Number(group.count).toLocaleString('es-CO')} <span className="text-sm font-normal text-[#5A554E]">pagos aprobados</span></p>
            <p className="mt-1 text-sm text-[#5A554E]">Monto registrado: {formatCOP(Number(group.cents) / 100)}</p>
          </div>)}
        </div>
      </section>
      <p className="max-w-3xl text-xs leading-5 text-[#6B6862]">Se excluyen las referencias demo conocidas y los eventos del panel y API. Los eventos históricos sin referencia no permiten identificar todas las visitas de demostración, por lo que pueden permanecer en los conteos.</p>
    </div>
  );
}
