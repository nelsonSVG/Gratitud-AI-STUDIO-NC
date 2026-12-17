'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Ban,
  Check,
  Copy,
  CreditCard,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Printer,
  Search,
  Truck,
  X,
} from 'lucide-react';
import type { AdminLead, AdminOrder, OrderCounts } from '@/lib/admin-orders';
import { copyTextToClipboard } from '@/lib/clipboard';

const STATUS_LABEL: Record<string, string> = {
  draft: 'Borrador',
  sent: 'Nuevo',
  confirmed: 'Confirmado',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelado',
};

const STATUS_STYLE: Record<string, string> = {
  draft: 'bg-[#F3F2EE] text-[#6B675E]',
  sent: 'bg-[#FFF1E8] text-[#B34700]',
  confirmed: 'bg-[#EAF1F7] text-[#0D3A52]',
  shipped: 'bg-[#EDF3EC] text-[#2C5138]',
  delivered: 'bg-[#E8EFE9] text-[#1E6B34]',
  cancelled: 'bg-[#F3F2EE] text-[#6B675E]',
};

const PAYMENT_LABEL: Record<string, string> = {
  pending: 'Pago pendiente',
  paid: 'Pagado',
  failed: 'Pago fallido',
  refunded: 'Reembolsado',
};

const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

function money(cents: number | null): string {
  return copFormatter.format((cents ?? 0) / 100);
}

function dateLabel(value: string): string {
  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Bogota',
  }).format(new Date(value));
}

type DispatchFields = {
  customer_document_type: string;
  customer_document: string;
  city: string;
  address: string;
  department: string;
  neighborhood: string;
  reference: string;
  carrier: string;
  tracking_number: string;
  guide_url: string;
};

function fieldsFromOrder(order: AdminOrder): DispatchFields {
  return {
    customer_document_type: order.customer_document_type ?? 'CC',
    customer_document: order.customer_document ?? '',
    city: order.city ?? '',
    address: order.address ?? '',
    department: order.department ?? '',
    neighborhood: order.neighborhood ?? '',
    reference: order.reference ?? '',
    carrier: order.carrier ?? 'Interrapidísimo',
    tracking_number: order.tracking_number ?? '',
    guide_url: order.guide_url ?? '',
  };
}

function dispatchText(order: AdminOrder, fields: DispatchFields): string {
  const pickup = order.delivery_method === 'pickup';
  return [
    `Pedido ${order.code}`,
    `Nombre: ${order.customer_name ?? ''}`,
    `Documento: ${fields.customer_document_type} ${fields.customer_document}`.trim(),
    `Teléfono: ${order.customer_phone ?? ''}`,
    pickup ? 'Entrega: recoge en Gratitud' : `Dirección: ${fields.address}`,
    pickup ? '' : `Barrio: ${fields.neighborhood}`,
    pickup ? '' : `Ciudad: ${fields.city}`,
    pickup ? '' : `Departamento: ${fields.department}`,
    pickup ? '' : `Referencia: ${fields.reference}`,
    `Valor a recaudar: ${money(order.total_cents)}`,
    order.notes ? `Nota: ${order.notes}` : '',
  ].filter(Boolean).join('\n');
}

export function AdminOrdersView({
  orders,
  counts,
  leads,
  arcanoCount,
}: {
  orders: AdminOrder[];
  counts: OrderCounts;
  leads: AdminLead[];
  arcanoCount: number;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<'orders' | 'leads'>('orders');
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<AdminOrder | null>(null);
  const [fields, setFields] = useState<DispatchFields | null>(null);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const filteredOrders = useMemo(() => {
    const term = query.trim().toLowerCase();
    return orders.filter(order => {
      if (statusFilter !== 'all' && order.status !== statusFilter) return false;
      if (!term) return true;
      return [order.code, order.customer_name, order.customer_phone, order.city]
        .filter(Boolean)
        .some(value => String(value).toLowerCase().includes(term));
    });
  }, [orders, statusFilter, query]);

  const filteredLeads = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return leads;
    return leads.filter(lead =>
      [lead.name, lead.email, lead.phone, lead.source]
        .filter(Boolean)
        .some(value => String(value).toLowerCase().includes(term)));
  }, [leads, query]);

  function openOrder(order: AdminOrder) {
    setSelected(order);
    setFields(fieldsFromOrder(order));
    setError('');
    setCopied(false);
  }

  async function patchOrder(orderId: string, payload: Record<string, unknown>) {
    setSaving(true);
    setError('');
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json() as { error?: string };
      if (!response.ok) throw new Error(data.error ?? 'No se pudo actualizar.');
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo actualizar.');
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function applyAction(action: string) {
    if (!selected) return;
    const ok = await patchOrder(selected.id, { action });
    if (!ok) return;
    setSelected({
      ...selected,
      status: action === 'confirm' ? 'confirmed'
        : action === 'ship' ? 'shipped'
          : action === 'deliver' ? 'delivered'
            : action === 'cancel' ? 'cancelled'
              : selected.status,
      payment_status: action === 'paid' ? 'paid' : selected.payment_status,
    });
    router.refresh();
  }

  async function saveFields() {
    if (!selected || !fields) return;
    const ok = await patchOrder(selected.id, { fields });
    if (!ok) return;
    setSelected({ ...selected, ...fields });
    router.refresh();
  }

  async function copyDispatch() {
    if (!selected || !fields) return;
    if (await copyTextToClipboard(dispatchText(selected, fields))) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      setError('No se pudo copiar. Selecciona el texto a mano.');
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Nuevos', value: counts.new, hint: 'Por confirmar' },
          { label: 'Confirmados', value: counts.confirmed, hint: 'Listos para despachar' },
          { label: 'Enviados', value: counts.shipped, hint: 'En camino' },
          { label: 'Entregados', value: counts.delivered, hint: 'Cerrados' },
        ].map(item => (
          <div key={item.label} className="rounded-xl border border-[#E4E2DC] bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#8A857C]">{item.label}</p>
            <p className="mt-1 font-data text-2xl font-bold text-[#20201D]">{item.value}</p>
            <p className="text-xs text-[#56554E]">{item.hint}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-[#E4E2DC] bg-white p-1">
          <button
            type="button"
            onClick={() => setTab('orders')}
            aria-pressed={tab === 'orders'}
            className={`min-h-9 rounded-full px-4 text-sm font-semibold transition-colors ${tab === 'orders' ? 'bg-[#0D3A52] text-white' : 'text-[#56554E]'}`}
          >
            Pedidos ({counts.total})
          </button>
          <button
            type="button"
            onClick={() => setTab('leads')}
            aria-pressed={tab === 'leads'}
            className={`min-h-9 rounded-full px-4 text-sm font-semibold transition-colors ${tab === 'leads' ? 'bg-[#0D3A52] text-white' : 'text-[#56554E]'}`}
          >
            Leads ({leads.length})
          </button>
        </div>

        <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
          {tab === 'orders' && (
            <select
              value={statusFilter}
              onChange={event => setStatusFilter(event.target.value)}
              className="min-h-10 rounded-lg border border-[#E4E2DC] bg-white px-3 text-sm"
              aria-label="Filtrar por estado"
            >
              <option value="all">Todos los estados</option>
              <option value="sent">Nuevos</option>
              <option value="confirmed">Confirmados</option>
              <option value="shipped">Enviados</option>
              <option value="delivered">Entregados</option>
              <option value="cancelled">Cancelados</option>
            </select>
          )}
          <label className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A857C]" strokeWidth={1.6} aria-hidden="true" />
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Buscar código, nombre o ciudad"
              className="min-h-10 w-full rounded-lg border border-[#E4E2DC] bg-white pl-9 pr-3 text-sm"
            />
          </label>
        </div>
      </div>

      {tab === 'orders' ? (
        <>
          {error && <p role="alert" className="rounded-lg bg-[#FFF1E8] px-4 py-2 text-sm text-[#9D2900]">{error}</p>}
          <div className="hidden overflow-x-auto rounded-xl border border-[#E4E2DC] bg-white md:block">
            <table className="w-full min-w-[860px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-[#56554E]">
                  <th className="px-4 py-3">Pedido</th>
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Entrega</th>
                  <th className="px-4 py-3">Método</th>
                  <th className="px-4 py-3 text-right">Total</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3">Pago</th>
                  <th className="px-4 py-3">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-[#56554E]">
                      No hay pedidos con ese filtro.
                    </td>
                  </tr>
                )}
                {filteredOrders.map(order => (
                  <tr
                    key={order.id}
                    className="cursor-pointer border-t border-[#F3F2EE] transition-colors hover:bg-[#FAF9F5]"
                    onClick={() => openOrder(order)}
                  >
                    <td className="px-4 py-3 font-semibold text-[#0D3A52]">{order.code}</td>
                    <td className="px-4 py-3">
                      <span className="block font-semibold">{order.customer_name ?? 'Sin nombre'}</span>
                      <span className="block text-xs text-[#56554E]">{order.customer_phone ?? ''}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="block">{order.delivery_method === 'pickup' ? 'Recoge' : 'Envío'}</span>
                      <span className="block text-xs text-[#56554E]">{order.city ?? ''}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C5138]">
                        <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                        WhatsApp
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">{money(order.total_cents)}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[order.status] ?? STATUS_STYLE.draft}`}>
                        {STATUS_LABEL[order.status] ?? order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#56554E]">{PAYMENT_LABEL[order.payment_status] ?? order.payment_status}</td>
                    <td className="px-4 py-3 text-xs text-[#56554E]">{dateLabel(order.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="space-y-3 md:hidden">
            {filteredOrders.length === 0 && (
              <li className="rounded-xl border border-[#E4E2DC] bg-white p-5 text-sm text-[#56554E]">
                No hay pedidos con ese filtro.
              </li>
            )}
            {filteredOrders.map(order => (
              <li key={order.id}>
                <button
                  type="button"
                  onClick={() => openOrder(order)}
                  className="w-full rounded-xl border border-[#E4E2DC] bg-white p-4 text-left transition-colors hover:border-[#0D3A52]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#0D3A52]">{order.code}</p>
                      <p className="text-sm font-semibold">{order.customer_name ?? 'Sin nombre'}</p>
                      <p className="text-xs text-[#56554E]">{order.customer_phone ?? ''} · {order.city ?? ''}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[order.status] ?? STATUS_STYLE.draft}`}>
                      {STATUS_LABEL[order.status] ?? order.status}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C5138]">
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                      WhatsApp · {PAYMENT_LABEL[order.payment_status] ?? order.payment_status}
                    </span>
                    <span className="font-bold tabular-nums">{money(order.total_cents)}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E4E2DC] bg-white p-5">
            <h2 className="text-lg font-bold text-[#20201D]">Leads de Gratitud</h2>
            <p className="mt-1 text-sm text-[#56554E]">
              Un lead es alguien que dejó sus datos sin comprar: un aviso de reposición, una guía o una consulta.
              Los pedidos, aunque lleguen por WhatsApp, viven en la pestaña Pedidos.
            </p>
          </div>

          <div className="rounded-xl border border-[#E4E2DC] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold">Leads del Arcano</h2>
                <p className="text-sm text-[#56554E]">Personas que hicieron el Arcano 2027 y dejaron su correo.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-data text-2xl font-bold">{arcanoCount}</span>
                <Link href="/admin/leads" className="inline-flex min-h-10 items-center rounded-lg border border-[#E4E2DC] px-4 text-sm font-semibold text-[#0D3A52] transition hover:border-[#0D3A52]">
                  Ver detalle
                </Link>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E4E2DC] bg-white">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-[#56554E]">
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Correo</th>
                  <th className="px-4 py-3">WhatsApp</th>
                  <th className="px-4 py-3">Origen</th>
                  <th className="px-4 py-3">Consentimiento</th>
                  <th className="px-4 py-3">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-[#56554E]">
                      Aún no hay leads de Gratitud. La pestaña queda lista para cuando activemos la primera captura.
                    </td>
                  </tr>
                )}
                {filteredLeads.map(lead => (
                  <tr key={lead.id} className="border-t border-[#F3F2EE]">
                    <td className="px-4 py-3 font-semibold">{lead.name ?? 'Sin nombre'}</td>
                    <td className="px-4 py-3 text-[#56554E]">{lead.email ?? 'Sin correo'}</td>
                    <td className="px-4 py-3 text-[#56554E]">{lead.phone ?? 'Sin teléfono'}</td>
                    <td className="px-4 py-3 text-[#56554E]">{lead.source ?? 'Sin origen'}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${lead.consent ? 'bg-[#E4F3E7] text-[#1E6B34]' : 'bg-[#ECEAE6] text-[#56554E]'}`}>
                        {lead.consent ? 'Sí' : 'No'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#56554E]">{dateLabel(lead.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selected && fields && (
        <div className="fixed inset-0 z-50 bg-[#20201D]/50" role="presentation" onMouseDown={() => setSelected(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-dialog-title"
            className="absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-[#F8F8F6] p-4 sm:p-6"
            onMouseDown={event => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#FF6100]">Pedido</p>
                <h2 id="order-dialog-title" className="text-2xl font-bold text-[#20201D]">{selected.code}</h2>
                <p className="text-sm text-[#56554E]">{dateLabel(selected.created_at)}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4E2DC] bg-white"
              >
                <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLE[selected.status] ?? STATUS_STYLE.draft}`}>
                {STATUS_LABEL[selected.status] ?? selected.status}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#56554E]">
                {PAYMENT_LABEL[selected.payment_status] ?? selected.payment_status}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#2C5138]">
                WhatsApp
              </span>
            </div>

            <section className="mt-5 rounded-xl border border-[#E4E2DC] bg-white p-4">
              <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-[#8A857C]">Cliente</h3>
              <p className="mt-2 text-base font-semibold">{selected.customer_name ?? 'Sin nombre'}</p>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-[#56554E]">
                <a href={`tel:${selected.customer_phone ?? ''}`} className="inline-flex items-center gap-1.5">
                  <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  {selected.customer_phone ?? 'Sin teléfono'}
                </a>
                {selected.customer_email && (
                  <a href={`mailto:${selected.customer_email}`} className="inline-flex items-center gap-1.5">
                    <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    {selected.customer_email}
                  </a>
                )}
              </div>
            </section>

            <section className="mt-4 rounded-xl border border-[#E4E2DC] bg-white p-4">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-[#8A857C]">
                <MapPin className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                Entrega
              </h3>
              <p className="mt-2 text-sm">
                {selected.delivery_method === 'pickup'
                  ? 'Recoge en Gratitud · Cra. 82 #23D-23, Modelia, Bogotá'
                  : `${fields.address || 'Sin dirección'} · ${fields.city}`}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <label className="text-xs font-semibold text-[#56554E]">
                  Tipo de documento
                  <select
                    value={fields.customer_document_type}
                    onChange={event => setFields({ ...fields, customer_document_type: event.target.value })}
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#E4E2DC] px-3 text-sm font-normal"
                  >
                    <option value="CC">Cédula</option>
                    <option value="NIT">NIT</option>
                    <option value="CE">Cédula de extranjería</option>
                    <option value="PA">Pasaporte</option>
                  </select>
                </label>
                <label className="text-xs font-semibold text-[#56554E]">
                  Número de documento
                  <input
                    value={fields.customer_document}
                    onChange={event => setFields({ ...fields, customer_document: event.target.value })}
                    placeholder="La pide la transportadora"
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#E4E2DC] px-3 text-sm font-normal"
                  />
                </label>
                <label className="text-xs font-semibold text-[#56554E]">
                  Ciudad
                  <input
                    value={fields.city}
                    onChange={event => setFields({ ...fields, city: event.target.value })}
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#E4E2DC] px-3 text-sm font-normal"
                  />
                </label>
                <label className="text-xs font-semibold text-[#56554E]">
                  Departamento
                  <input
                    value={fields.department}
                    onChange={event => setFields({ ...fields, department: event.target.value })}
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#E4E2DC] px-3 text-sm font-normal"
                  />
                </label>
                <label className="text-xs font-semibold text-[#56554E] sm:col-span-2">
                  Dirección
                  <input
                    value={fields.address}
                    onChange={event => setFields({ ...fields, address: event.target.value })}
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#E4E2DC] px-3 text-sm font-normal"
                  />
                </label>
                <label className="text-xs font-semibold text-[#56554E]">
                  Barrio
                  <input
                    value={fields.neighborhood}
                    onChange={event => setFields({ ...fields, neighborhood: event.target.value })}
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#E4E2DC] px-3 text-sm font-normal"
                  />
                </label>
                <label className="text-xs font-semibold text-[#56554E]">
                  Punto de referencia
                  <input
                    value={fields.reference}
                    onChange={event => setFields({ ...fields, reference: event.target.value })}
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#E4E2DC] px-3 text-sm font-normal"
                  />
                </label>
                <label className="text-xs font-semibold text-[#56554E]">
                  Transportadora
                  <input
                    value={fields.carrier}
                    onChange={event => setFields({ ...fields, carrier: event.target.value })}
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#E4E2DC] px-3 text-sm font-normal"
                  />
                </label>
                <label className="text-xs font-semibold text-[#56554E]">
                  Número de guía
                  <input
                    value={fields.tracking_number}
                    onChange={event => setFields({ ...fields, tracking_number: event.target.value })}
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#E4E2DC] px-3 text-sm font-normal"
                  />
                </label>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={saveFields}
                  disabled={saving}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#0D3A52] px-4 text-sm font-semibold text-white disabled:opacity-60"
                >
                  <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  {saving ? 'Guardando…' : 'Guardar datos'}
                </button>
                <button
                  type="button"
                  onClick={copyDispatch}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E4E2DC] bg-white px-4 text-sm font-semibold text-[#0D3A52]"
                >
                  <Copy className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  {copied ? 'Copiado' : 'Copiar ficha'}
                </button>
                <Link
                  href={`/admin/pedidos/${selected.id}/imprimir`}
                  target="_blank"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E4E2DC] bg-white px-4 text-sm font-semibold text-[#0D3A52]"
                >
                  <Printer className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  Imprimir
                </Link>
              </div>
              {selected.guide_url && (
                <a href={selected.guide_url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-[#FF6100] underline underline-offset-4">
                  Ver guía de la transportadora
                </a>
              )}
            </section>

            <section className="mt-4 rounded-xl border border-[#E4E2DC] bg-white p-4">
              <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-[#8A857C]">Pedido exacto</h3>
              <ul className="mt-2 divide-y divide-[#F3F2EE]">
                {selected.items.map(item => (
                  <li key={item.id} className="flex items-start justify-between gap-3 py-2">
                    <div>
                      <p className="text-sm font-semibold">{item.label}</p>
                      <p className="text-xs text-[#56554E]">{item.detail} · Cantidad {item.quantity}</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold tabular-nums">
                      {item.kind === 'swap' && item.totalCents >= 0 ? '+' : ''}{money(item.totalCents)}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-2 border-t border-[#E4E2DC] pt-2 text-right text-base font-bold tabular-nums">
                Total productos: {money(selected.total_cents)}
              </p>
              {selected.notes && <p className="mt-2 rounded-lg bg-[#F8F7F2] p-2 text-sm">Nota: {selected.notes}</p>}
            </section>

            <section className="mt-4 rounded-xl border border-[#E4E2DC] bg-white p-4">
              <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-[#8A857C]">Avanzar el pedido</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {selected.status === 'sent' && (
                  <button type="button" onClick={() => applyAction('confirm')} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#FF6100] px-4 text-sm font-semibold text-white">
                    <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" /> Confirmar
                  </button>
                )}
                {selected.status === 'confirmed' && (
                  <button type="button" onClick={() => applyAction('ship')} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#0D3A52] px-4 text-sm font-semibold text-white">
                    <Truck className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" /> Marcar enviado
                  </button>
                )}
                {selected.status === 'shipped' && (
                  <button type="button" onClick={() => applyAction('deliver')} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#2C5138] px-4 text-sm font-semibold text-white">
                    <PackageCheck className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" /> Marcar entregado
                  </button>
                )}
                {selected.payment_status !== 'paid' && selected.status !== 'cancelled' && (
                  <button type="button" onClick={() => applyAction('paid')} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E4E2DC] px-4 text-sm font-semibold text-[#0D3A52]">
                    <CreditCard className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" /> Marcar pagado
                  </button>
                )}
                {selected.status !== 'cancelled' && selected.status !== 'delivered' && (
                  <button type="button" onClick={() => applyAction('cancel')} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E4E2DC] px-4 text-sm font-semibold text-[#9D2900]">
                    <Ban className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" /> Cancelar
                  </button>
                )}
              </div>
              {error && <p role="alert" className="mt-2 text-sm text-[#9D2900]">{error}</p>}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
