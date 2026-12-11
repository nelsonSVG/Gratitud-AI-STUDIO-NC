import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getSession } from '@/lib/almas/session';
import { getOrder } from '@/lib/admin-orders';
import { PrintButton } from '@/components/admin/PrintButton';

export const dynamic = 'force-dynamic';

const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

function money(cents: number | null): string {
  return copFormatter.format((cents ?? 0) / 100);
}

export default async function OrderPrintPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!['owner', 'admin'].includes(user.role)) redirect('/admin');

  const { id } = await params;
  const order = await getOrder(id);
  if (!order) notFound();

  const pickup = order.delivery_method === 'pickup';
  const document = [order.customer_document_type, order.customer_document].filter(Boolean).join(' ');

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-8 print:max-w-none print:px-0 print:py-0">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .print-sheet, .print-sheet * { visibility: visible; }
          .print-sheet { position: absolute; left: 0; top: 0; width: 100%; padding: 0; border: 0; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/pedidos"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E4E2DC] bg-white px-4 text-sm font-semibold text-[#0D3A52]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          Volver a pedidos
        </Link>
        <PrintButton />
      </div>

      <article className="print-sheet rounded-xl border border-[#E4E2DC] bg-white p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DC] pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#FF6100]">Ficha de despacho</p>
            <h1 className="mt-1 text-2xl font-bold">{order.code}</h1>
            <p className="text-sm text-[#56554E]">
              {new Intl.DateTimeFormat('es-CO', {
                dateStyle: 'long',
                timeStyle: 'short',
                timeZone: 'America/Bogota',
              }).format(new Date(order.created_at))}
            </p>
          </div>
          <p className="text-lg font-bold">{money(order.total_cents)}</p>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-[#8A857C]">Destinatario</h2>
            <p className="mt-1 text-base font-semibold">{order.customer_name ?? ''}</p>
            <p className="text-sm">{document || 'Documento pendiente'}</p>
            <p className="text-sm">{order.customer_phone ?? ''}</p>
            {order.customer_email && <p className="text-sm">{order.customer_email}</p>}
          </section>
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-[#8A857C]">Entrega</h2>
            {pickup ? (
              <p className="mt-1 text-sm">Recoge en Gratitud · Cra. 82 #23D-23, Modelia, Bogotá</p>
            ) : (
              <>
                <p className="mt-1 text-sm">{order.address ?? ''}</p>
                <p className="text-sm">{order.neighborhood ?? ''}</p>
                <p className="text-sm">{order.city ?? ''}{order.department ? `, ${order.department}` : ''}</p>
                {order.reference && <p className="text-sm">Referencia: {order.reference}</p>}
              </>
            )}
          </section>
        </div>

        {!pickup && (
          <div className="mt-4 grid gap-2 rounded-lg bg-[#F8F7F2] p-3 text-sm sm:grid-cols-3">
            <p><span className="text-[#8A857C]">Transportadora:</span> {order.carrier || 'Por definir'}</p>
            <p><span className="text-[#8A857C]">Guía:</span> {order.tracking_number || 'Pendiente'}</p>
            <p><span className="text-[#8A857C]">Recaudo:</span> {money(order.total_cents)}</p>
          </div>
        )}

        <table className="mt-6 w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#E4E2DC] text-left text-xs uppercase tracking-[0.08em] text-[#8A857C]">
              <th className="py-2">Producto</th>
              <th className="py-2 text-center">Cant.</th>
              <th className="py-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map(item => (
              <tr key={item.id} className="border-b border-[#F3F2EE]">
                <td className="py-2">
                  <span className="block font-semibold">{item.label}</span>
                  <span className="block text-xs text-[#56554E]">{item.detail}</span>
                </td>
                <td className="py-2 text-center">{item.quantity}</td>
                <td className="py-2 text-right font-semibold">
                  {item.kind === 'swap' && item.totalCents >= 0 ? '+' : ''}{money(item.totalCents)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {order.notes && (
          <p className="mt-4 rounded-lg bg-[#F8F7F2] p-3 text-sm">
            <span className="font-semibold">Nota: </span>{order.notes}
          </p>
        )}

        <p className="mt-6 border-t border-[#E4E2DC] pt-3 text-xs text-[#8A857C]">
          Gratitud Coffee · Pedido generado desde el checkout. La cédula y los datos de despacho se completan en el panel.
        </p>
      </article>
    </main>
  );
}
