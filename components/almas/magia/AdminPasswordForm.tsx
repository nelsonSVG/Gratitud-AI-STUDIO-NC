'use client';

import {useState} from 'react';

export default function AdminPasswordForm() {
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next = String(data.get('next') ?? '');
    const confirm = String(data.get('confirm') ?? '');
    if (next !== confirm) {
      setStatus('La confirmación no coincide.');
      return;
    }
    setPending(true);
    setStatus('');
    try {
      const response = await fetch('/api/admin/account/password', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({current: data.get('current'), next}),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'No se pudo cambiar.');
      setStatus('Contraseña actualizada.');
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'No se pudo cambiar.');
    } finally {
      setPending(false);
    }
  }

  const input = 'mt-1 block min-h-11 w-full rounded-lg border border-[#D8D0C4] bg-white px-3 text-sm';

  return (
    <form onSubmit={submit} className="max-w-lg space-y-4 rounded-xl border border-[#E4E2DC] bg-white p-5">
      <h2 className="font-semibold">Cambiar mi contraseña</h2>
      <label className="block text-sm font-semibold text-[#3B3A37]">
        Contraseña actual
        <input type="password" name="current" required autoComplete="current-password" className={input} />
      </label>
      <label className="block text-sm font-semibold text-[#3B3A37]">
        Nueva contraseña
        <input type="password" name="next" required minLength={8} autoComplete="new-password" className={input} />
      </label>
      <label className="block text-sm font-semibold text-[#3B3A37]">
        Repite la nueva contraseña
        <input type="password" name="confirm" required minLength={8} autoComplete="new-password" className={input} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#FF6100] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A83B00] disabled:opacity-60"
        >
          {pending ? 'Guardando…' : 'Cambiar contraseña'}
        </button>
        {status && <p className="text-sm text-[#56554E]">{status}</p>}
      </div>
    </form>
  );
}
