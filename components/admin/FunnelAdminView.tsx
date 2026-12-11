'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { FunnelConfig, FunnelVersion } from '@/lib/funnel/store';

const INPUT = 'mt-1 min-h-11 w-full rounded-lg border border-[var(--admin-border)] bg-white px-3 text-sm';

export function FunnelAdminView({ versions }: { versions: FunnelVersion[] }) {
  const router = useRouter();
  const active = versions.find(version => version.status === 'published');
  const [config, setConfig] = useState<FunnelConfig>(active?.config ?? {
    limits: { maxQuantity: 10, maxExtrasPerCoffee: 10 },
    extras: { enabled: true, excludedSlugs: [] },
    upsell: { enabled: true, slug: null },
    downsell: { enabled: true, slug: null },
  });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function send(body: unknown) {
    const response = await fetch('/api/admin/funnels/kit-navidad', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? 'No se pudo guardar.');
    return data;
  }

  async function saveDraft() {
    setBusy(true); setError(''); setMessage('');
    try {
      await send({ action: 'draft', config });
      setMessage('Borrador guardado. Publícalo cuando esté listo.');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar.');
    } finally { setBusy(false); }
  }

  async function publish(version: number) {
    setBusy(true); setError(''); setMessage('');
    try {
      await send({ action: 'publish', version });
      setMessage(`Versión ${version} publicada.`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al publicar.');
    } finally { setBusy(false); }
  }

  return <div className="space-y-6">
    {message && <p role="status" className="rounded-lg bg-[#EDF3EC] p-3 text-sm text-[#2C5138]">{message}</p>}
    {error && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}

    <section className="rounded-xl border border-[var(--admin-border)] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Ofertas del flujo</h2>
          <p className="mt-1 text-xs text-[var(--brand-gray)]">
            {active ? `Publicada: versión ${active.version}` : 'Sin versión publicada'} · Borradores nuevos se crean aparte.
          </p>
        </div>
        <a href="/pedido/kit-navidad" target="_blank" rel="noopener noreferrer" className="min-h-11 rounded-lg border border-[var(--admin-border)] px-4 py-3 text-sm font-semibold transition hover:bg-[var(--color-canvas)]">
          Ver el flujo
        </a>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Máximo de kits
          <input type="number" min={1} max={50} value={config.limits.maxQuantity}
            onChange={event => setConfig(current => ({ ...current, limits: { ...current.limits, maxQuantity: Number(event.target.value) } }))}
            className={INPUT} />
        </label>
        <label className="text-sm font-semibold">Máximo de bolsas extra por café
          <input type="number" min={0} max={50} value={config.limits.maxExtrasPerCoffee}
            onChange={event => setConfig(current => ({ ...current, limits: { ...current.limits, maxExtrasPerCoffee: Number(event.target.value) } }))}
            className={INPUT} />
        </label>
      </div>

      <fieldset className="mt-5 grid gap-4 rounded-lg border border-[var(--admin-border)] p-4 sm:grid-cols-2">
        <legend className="px-2 text-sm font-semibold">Súmale café</legend>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={config.extras.enabled}
            onChange={event => setConfig(current => ({ ...current, extras: { ...current.extras, enabled: event.target.checked } }))}
            className="h-4 w-4 accent-[var(--brand-orange)]" />
          Permitir bolsas adicionales
        </label>
      </fieldset>

      <fieldset className="mt-4 grid gap-4 rounded-lg border border-[var(--admin-border)] p-4 sm:grid-cols-2">
        <legend className="px-2 text-sm font-semibold">Upsell</legend>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={config.upsell.enabled}
            onChange={event => setConfig(current => ({ ...current, upsell: { ...current.upsell, enabled: event.target.checked } }))}
            className="h-4 w-4 accent-[var(--brand-orange)]" />
          Mostrar recomendado
        </label>
        <label className="text-sm font-semibold">Café sugerido (slug)
          <input value={config.upsell.slug ?? ''} placeholder="competencia-papayo"
            onChange={event => setConfig(current => ({ ...current, upsell: { ...current.upsell, slug: event.target.value || null } }))}
            className={INPUT} />
        </label>
      </fieldset>

      <fieldset className="mt-4 grid gap-4 rounded-lg border border-[var(--admin-border)] p-4 sm:grid-cols-2">
        <legend className="px-2 text-sm font-semibold">Downsell</legend>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={config.downsell.enabled}
            onChange={event => setConfig(current => ({ ...current, downsell: { ...current.downsell, enabled: event.target.checked } }))}
            className="h-4 w-4 accent-[var(--brand-orange)]" />
          Ofrecer alternativa al rechazar
        </label>
        <label className="text-sm font-semibold">Café alternativo (slug)
          <input value={config.downsell.slug ?? ''} placeholder="golden-blend"
            onChange={event => setConfig(current => ({ ...current, downsell: { ...current.downsell, slug: event.target.value || null } }))}
            className={INPUT} />
        </label>
      </fieldset>

      <button type="button" onClick={saveDraft} disabled={busy} className="mt-5 min-h-11 rounded-lg bg-[var(--brand-orange)] px-5 text-sm font-semibold text-white transition hover:brightness-90 disabled:opacity-50">
        {busy ? 'Guardando…' : 'Guardar como borrador'}
      </button>
    </section>

    <section className="overflow-hidden rounded-xl border border-[var(--admin-border)] bg-white">
      <div className="border-b border-[var(--admin-border)] p-5">
        <h2 className="text-lg font-semibold">Versiones</h2>
        <p className="mt-1 text-xs text-[var(--brand-gray)]">Publicar una versión anterior es el rollback.</p>
      </div>
      <ul className="divide-y divide-[var(--admin-border)]">
        {versions.map(version => <li key={version.version} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <p className="text-sm font-semibold">Versión {version.version}
              <span className="ml-2 rounded-full bg-[var(--color-canvas)] px-2 py-0.5 text-xs font-normal">
                {version.status === 'published' ? 'Publicada' : version.status === 'draft' ? 'Borrador' : 'Archivada'}
              </span>
            </p>
            <p className="mt-1 text-xs text-[var(--brand-gray)]">{version.createdBy ?? 'sistema'} · {new Date(version.createdAt).toLocaleDateString('es-CO')}</p>
          </div>
          {version.status !== 'published' && (
            <button type="button" onClick={() => publish(version.version)} disabled={busy} className="min-h-11 rounded-lg border border-[var(--brand-petrol)] px-4 text-sm font-semibold text-[var(--brand-petrol)] transition hover:bg-[var(--color-canvas)] disabled:opacity-50">
              Publicar
            </button>
          )}
        </li>)}
      </ul>
    </section>
  </div>;
}
