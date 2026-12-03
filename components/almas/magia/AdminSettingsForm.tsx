'use client';

import {useState} from 'react';
import type {CourseSettings} from '@/lib/almas/settings';

export default function AdminSettingsForm({initial}: {initial: CourseSettings}) {
  const [form, setForm] = useState<CourseSettings>(initial);
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);

  function update<K extends keyof CourseSettings>(key: K, value: CourseSettings[K]) {
    setForm((prev) => ({...prev, [key]: value}));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus('');
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'No se pudo guardar.');
      setStatus('Guardado correctamente.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'No se pudo guardar.');
    } finally {
      setPending(false);
    }
  }

  const input = 'mt-1 block min-h-11 w-full rounded-lg border border-[#D8D0C4] bg-white px-3 text-sm';
  const label = 'block text-sm font-semibold text-[#3B3A37]';

  return (
    <form onSubmit={submit} className="space-y-6 rounded-xl border border-[#E6E0D6] bg-white p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className={label}>
          Precio por sesión (COP)
          <input className={input} type="number" min={0} value={form.session_price} onChange={(e) => update('session_price', Number(e.target.value))} />
        </label>
        <label className={label}>
          Precio en dos pagos (COP)
          <input className={input} type="number" min={0} value={form.half_price} onChange={(e) => update('half_price', Number(e.target.value))} />
        </label>
        <label className={label}>
          Precio programa completo (COP)
          <input className={input} type="number" min={0} value={form.full_price} onChange={(e) => update('full_price', Number(e.target.value))} />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className={label}>
          Fecha de inicio
          <input className={input} type="date" value={form.start_date} onChange={(e) => update('start_date', e.target.value)} />
        </label>
        <label className={label}>
          Hora
          <input className={input} type="text" value={form.time_label} onChange={(e) => update('time_label', e.target.value)} />
        </label>
        <label className={label}>
          WhatsApp de contacto
          <input className={input} type="text" value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} />
        </label>
        <label className={label}>
          Llave Bre-B
          <input className={input} type="text" value={form.bre_b_key} onChange={(e) => update('bre_b_key', e.target.value)} />
        </label>
      </div>

      <label className={label}>
        Enlace del grupo privado (WhatsApp)
        <input
          className={input}
          type="text"
          placeholder="https://chat.whatsapp.com/…"
          value={form.whatsapp_group_url}
          onChange={(e) => update('whatsapp_group_url', e.target.value)}
        />
      </label>

      <label className={label}>
        Cargo de servicio por inscripción (COP)
        <input className={input} type="number" min={0} max={1000000} value={form.service_fee_cop} onChange={(e) => update('service_fee_cop', Number(e.target.value))} />
      </label>

      <label className="flex items-center gap-3 text-sm font-semibold text-[#3B3A37]">
        <input type="checkbox" checked={form.wompi_enabled} onChange={(e) => update('wompi_enabled', e.target.checked)} className="h-5 w-5" />
        Cobro en línea con Wompi habilitado
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#C74700] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A83B00] disabled:opacity-60"
        >
          {pending ? 'Guardando…' : 'Guardar cambios'}
        </button>
        {status && <p className="text-sm text-[#5A554E]">{status}</p>}
      </div>
    </form>
  );
}
