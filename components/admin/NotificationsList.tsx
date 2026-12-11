'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bell, Check, ShoppingBag } from 'lucide-react';
import type { AdminNotification } from '@/lib/admin-notifications';

function dateLabel(value: string): string {
  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Bogota',
  }).format(new Date(value));
}

export function NotificationsList({
  items,
  unread,
}: {
  items: AdminNotification[];
  unread: number;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function post(body: Record<string, unknown>) {
    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/admin/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error('No se pudo actualizar.');
      router.refresh();
    } catch {
      setError('No se pudo actualizar. Intenta de nuevo.');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E2DC] bg-white p-4">
        <p className="text-sm text-[#56554E]">
          {unread > 0 ? `${unread} sin leer` : 'Todo al día'}
        </p>
        {unread > 0 && (
          <button
            type="button"
            onClick={() => post({ all: true })}
            disabled={pending}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#0D3A52] px-4 text-sm font-semibold text-white disabled:opacity-60"
          >
            <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            Marcar todas como leídas
          </button>
        )}
      </div>

      {error && <p role="alert" className="text-sm text-[#9D2900]">{error}</p>}

      {items.length === 0 ? (
        <div className="rounded-xl border border-[#E4E2DC] bg-white p-8 text-center">
          <Bell className="mx-auto h-8 w-8 text-[#8A857C]" strokeWidth={1.5} aria-hidden="true" />
          <p className="mt-3 text-sm text-[#56554E]">Todavía no hay notificaciones. Aquí aparecerá cada pedido nuevo.</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {items.map(item => {
            const isOrder = item.kind === 'order.new';
            const Icon = isOrder ? ShoppingBag : Bell;
            const code = typeof item.metadata?.code === 'string' ? item.metadata.code : null;
            return (
              <li
                key={item.id}
                className={`rounded-xl border bg-white p-4 ${item.read_at ? 'border-[#E4E2DC]' : 'border-[#FF6100]'}`}
              >
                <div className="flex items-start gap-3">
                  <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${item.read_at ? 'bg-[#F3F2EE] text-[#8A857C]' : 'bg-[#FFF1E8] text-[#FF6100]'}`}>
                    <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold">{item.title}</p>
                      <time className="text-xs text-[#8A857C]" dateTime={item.created_at}>{dateLabel(item.created_at)}</time>
                    </div>
                    {item.body && <p className="mt-1 text-sm text-[#56554E]">{item.body}</p>}
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      {isOrder && (
                        <Link href="/admin/pedidos" className="text-sm font-semibold text-[#0D3A52] underline underline-offset-4">
                          {code ? `Ver ${code}` : 'Ver pedidos'}
                        </Link>
                      )}
                      {!item.read_at && (
                        <button
                          type="button"
                          onClick={() => post({ id: item.id })}
                          disabled={pending}
                          className="text-sm font-semibold text-[#FF6100] underline underline-offset-4 disabled:opacity-60"
                        >
                          Marcar leída
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
