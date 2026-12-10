'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, ExternalLink, Save } from 'lucide-react';
import { HEADER_CTA_PRESETS, MAX_HEADER_CTA_LABEL, type HeaderCta } from '@/lib/header-cta';

export function HeaderCtaAdminView({ initial }: { initial: HeaderCta }) {
  const [label, setLabel] = useState(initial.label);
  const [href, setHref] = useState(initial.href);
  const [enabled, setEnabled] = useState(initial.enabled);
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('saving');
    setMessage('');

    try {
      const response = await fetch('/api/admin/site-settings/header-cta', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ label, href, enabled }),
      });
      const data = (await response.json()) as { error?: string; headerCta?: HeaderCta };

      if (!response.ok || !data.headerCta) {
        setStatus('error');
        setMessage(data.error ?? 'No se pudo guardar el cambio.');
        return;
      }

      setLabel(data.headerCta.label);
      setHref(data.headerCta.href);
      setEnabled(data.headerCta.enabled);
      setStatus('saved');
      setMessage('Guardado. El encabezado ya usa este botón.');
    } catch {
      setStatus('error');
      setMessage('No se pudo conectar con el servidor.');
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="rounded-xl border border-[#E4E2DC] bg-white p-6 space-y-6">
        <div>
          <h2 className="editorial-subheading text-lg text-[#222220]">Botón del encabezado</h2>
          <p className="mt-1 text-xs leading-relaxed text-[#5A5A56]">
            Aparece en el encabezado de escritorio y en el menú móvil de Gratitud Coffee. Úsalo para
            destacar una oferta mientras esté vigente.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cta-label" className="text-sm font-semibold text-[#222220]">
              Texto del botón
            </label>
            <input
              id="cta-label"
              type="text"
              value={label}
              onChange={(event) => setLabel(event.target.value)}
              maxLength={MAX_HEADER_CTA_LABEL}
              required
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E4E2DC] bg-white px-3 text-sm text-[#222220] outline-none transition-colors focus:border-[#FF6100]"
            />
            <p className="mt-1 text-[11px] text-[#8A857C]">{label.length} de {MAX_HEADER_CTA_LABEL} caracteres</p>
          </div>

          <div>
            <label htmlFor="cta-href" className="text-sm font-semibold text-[#222220]">
              Destino interno
            </label>
            <input
              id="cta-href"
              type="text"
              value={href}
              onChange={(event) => setHref(event.target.value)}
              placeholder="/regalos/kit-navidad"
              maxLength={160}
              required
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E4E2DC] bg-white px-3 font-data text-sm text-[#222220] outline-none transition-colors focus:border-[#FF6100]"
            />
            <p className="mt-1 text-[11px] text-[#8A857C]">Ruta que empieza con /, sin dominio.</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-[#222220]">Destinos frecuentes</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {HEADER_CTA_PRESETS.map((preset) => (
              <button
                key={preset.href}
                type="button"
                onClick={() => {
                  setLabel(preset.label);
                  setHref(preset.href);
                  setStatus('idle');
                  setMessage('');
                }}
                className="inline-flex min-h-9 items-center rounded-full border border-[#E4E2DC] px-3 text-xs font-medium text-[#444444] transition-colors hover:border-[#FF6100] hover:text-[#FF6100]"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-[#E4E2DC] p-3 transition-colors hover:bg-[#FAF9F5]">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(event) => setEnabled(event.target.checked)}
            className="h-4 w-4 accent-[#FF6100]"
          />
          <span>
            <span className="block text-sm font-medium text-[#222220]">Mostrar el botón</span>
            <span className="block text-xs text-[#5A5A56]">
              Si lo desactivas, el encabezado queda sin este acceso directo.
            </span>
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-3 border-t border-[#E4E2DC] pt-5">
          <button
            type="submit"
            disabled={status === 'saving'}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FF6100] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E65600] disabled:opacity-60"
          >
            {status === 'saved' ? (
              <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            )}
            {status === 'saving' ? 'Guardando…' : status === 'saved' ? 'Guardado' : 'Guardar'}
          </button>
          <p
            role="status"
            aria-live="polite"
            className={`text-sm ${status === 'error' ? 'text-[#B34400]' : 'text-[#0D3A52]'}`}
          >
            {message}
          </p>
        </div>
      </form>

      <section className="rounded-xl border border-[#E4E2DC] bg-white p-6 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="editorial-subheading text-lg text-[#222220]">Vista previa</h2>
          {enabled ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6100] hover:underline"
            >
              Abrir destino
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="flex min-h-24 items-center justify-center rounded-xl border border-dashed border-[#DDD8CE] bg-[#F8F8F6] p-6">
          {enabled ? (
            <a
              href={href}
              onClick={(event) => event.preventDefault()}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#FF6100] px-5 py-2.5 text-sm font-semibold text-white"
            >
              {label}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : (
            <p className="text-xs text-[#8A857C]">El botón está oculto.</p>
          )}
        </div>
        <p className="text-[11px] leading-relaxed text-[#8A857C]">
          El cambio se aplica al guardar. No requiere desplegar.
        </p>
      </section>
    </div>
  );
}
