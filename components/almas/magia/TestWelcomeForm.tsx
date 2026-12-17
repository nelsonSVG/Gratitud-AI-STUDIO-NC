'use client';

import {useState} from 'react';
import {AlertCircle, ExternalLink, Mail} from 'lucide-react';
import {copyTextToClipboard} from '@/lib/clipboard';

type Result = {welcomeUrl?: string | null; emailStatus?: string; expiresDays?: number; message?: string; replay?: boolean};

export default function TestWelcomeForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [key, setKey] = useState('');
  const [includeGroup, setIncludeGroup] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const input = 'mt-1 block min-h-11 w-full rounded-lg border border-[#D8D0C4] bg-white px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]';
  const label = 'block text-sm font-semibold text-[#3B3A37]';

  function newIntent() {
    setKey(crypto.randomUUID());
    setResult(null);
    setError('');
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!key) newIntent();
    const intentKey = key || crypto.randomUUID();
    setKey(intentKey);
    setPending(true);
    setError('');
    setResult(null);
    try {
      const response = await fetch('/api/admin/manual-test-welcome', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          recipientName: String(form.get('recipientName') ?? '').trim(),
          recipientEmail: String(form.get('recipientEmail') ?? '').trim(),
          plan: form.get('plan'),
          includeGroup,
          confirmed,
          idempotencyKey: intentKey,
        }),
      });
      const data: unknown = await response.json();
      if (!response.ok) {
        const message = data && typeof data === 'object' && 'error' in data && typeof data.error === 'string' ? data.error : 'No se pudo crear la prueba. Inténtalo de nuevo.';
        throw new Error(message);
      }
      if (!data || typeof data !== 'object') throw new Error('El servidor devolvió una respuesta inesperada.');
      setResult(data as Result);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'No se pudo completar la solicitud.');
    } finally {
      setPending(false);
    }
  }

  const emailCopy = result?.emailStatus === 'accepted'
    ? 'El proveedor aceptó el envío. Esto no confirma la entrega en el buzón.'
    : result?.emailStatus === 'failed'
      ? 'El proveedor rechazó el envío. Revisa la configuración del correo.'
      : result?.emailStatus === 'not_configured'
        ? 'El correo no se envió porque Resend aún no está configurado. Puedes abrir el enlace de la prueba aquí.'
        : result?.emailStatus === 'status_not_saved'
          ? 'El correo se envió, pero no se pudo guardar el estado. Verifica antes de volver a enviarlo.'
          : '';

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="space-y-6 rounded-xl border border-[#E4E2DC] bg-white p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>
            Nombre para la prueba (opcional)
            <input className={input} name="recipientName" maxLength={80} placeholder="Prueba" />
          </label>
          <label className={label}>
            Plan simulado
            <select className={input} name="plan" defaultValue="session">
              <option value="session">Una clase</option>
              <option value="half">Dos pagos</option>
              <option value="full">Programa completo</option>
            </select>
          </label>
          <label className={`${label} sm:col-span-2`}>
            Correo de destino
            <input className={input} name="recipientEmail" type="email" autoComplete="email" maxLength={254} required placeholder="correo@deconfianza.com" />
          </label>
        </div>

        <label className="flex items-start gap-3 text-sm leading-relaxed text-[#3B3A37]">
          <input type="checkbox" checked={includeGroup} onChange={(event) => setIncludeGroup(event.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#FF6100]" />
          <span><strong>Incluir el enlace real del grupo</strong><br />La página de prueba mostrará el botón hacia el grupo actual. Quien reciba el correo podrá compartir ese enlace.</span>
        </label>

        <label className="flex items-start gap-3 text-sm leading-relaxed text-[#3B3A37]">
          <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#FF6100]" />
          <span><strong>Confirmación de prueba autorizada</strong><br />Confirmo que este envío es una prueba interna a un correo de confianza y no corresponde a un alumno.</span>
        </label>

        {error && <p role="alert" className="flex items-start gap-2 text-sm text-[#9D2900]"><AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{error}</p>}
        <button type="submit" disabled={pending || !confirmed} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FF6100] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A83B00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100] disabled:opacity-60">
          <Mail size={16} aria-hidden="true" /> {pending ? 'Enviando…' : 'Enviar prueba de bienvenida'}
        </button>
      </form>

      {result && (
        <section aria-live="polite" className="space-y-4 rounded-xl border border-[#E4E2DC] bg-white p-5 sm:p-6">
          {result.replay ? (
            <p className="text-sm leading-relaxed text-[#56554E]">{result.message}</p>
          ) : (
            <>
              <div>
                <h2 className="text-lg font-semibold">Prueba creada</h2>
                <p className="mt-1 text-sm text-[#56554E]">No se crearon ventas ni alumnos. El enlace de la página vence en {result.expiresDays ?? 7} días.</p>
              </div>
              <div className="space-y-2 border-t border-[#E4E2DC] pt-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold"><Mail size={16} aria-hidden="true" /> Correo</h3>
                <p className="text-sm leading-relaxed text-[#56554E]">{emailCopy}</p>
              </div>
              <div className="space-y-2 border-t border-[#E4E2DC] pt-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold"><ExternalLink size={16} aria-hidden="true" /> Página de bienvenida de prueba</h3>
                {typeof result.welcomeUrl === 'string' && result.welcomeUrl ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <a href={result.welcomeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg bg-[#FF6100] px-4 text-sm font-semibold text-white hover:bg-[#A83B00]">Abrir página</a>
                    <button
                      type="button"
                      onClick={async () => {
                        const copied = await copyTextToClipboard(result.welcomeUrl ?? '');
                        setCopyStatus(copied ? 'Enlace copiado.' : 'No se pudo copiar. Abre el enlace y cópialo desde la barra de direcciones.');
                      }}
                      className="inline-flex min-h-11 items-center rounded-lg border border-[#D7D0C5] bg-white px-4 text-sm font-semibold text-[#20201D] hover:border-[#FF6100] hover:text-[#FF6100]"
                    >
                      Copiar enlace
                    </button>
                    {copyStatus && <p role="status" className="text-xs font-medium text-[#56554E]">{copyStatus}</p>}
                  </div>
                ) : (
                  <p className="text-sm text-[#56554E]">El enlace no está disponible en esta respuesta.</p>
                )}
                <p className="text-sm text-[#56554E]">El correo no incluye el enlace del grupo; ese botón solo aparece en la página de prueba cuando lo autorizas.</p>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
