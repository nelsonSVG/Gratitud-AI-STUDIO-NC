'use client';

import {useState} from 'react';
import {AlertCircle, ClipboardList, Mail, MessageCircle} from 'lucide-react';
import ManualWelcomeRecovery from './ManualWelcomeRecovery';
import {copyTextToClipboard} from '@/lib/clipboard';

type Result = Record<string, unknown>;
const REQUEST_KEY = 'manual-enrollment-idempotency-v1';

export default function ManualEnrollmentForm({canPreview}: {canPreview: boolean}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [testMode, setTestMode] = useState(true);
  const [submittedTest, setSubmittedTest] = useState(true);
  const [submittedPhone, setSubmittedPhone] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const input = 'mt-1 block min-h-11 w-full rounded-lg border border-[#D8D0C4] bg-white px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]';
  const label = 'block text-sm font-semibold text-[#3B3A37]';

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const phone = String(form.get('phone') ?? '').trim();
    setPending(true);
    setError('');
    setResult(null);
    setCopyStatus('');
    try {
      let idempotencyKey: string | undefined;
      if (!testMode) {
        idempotencyKey = sessionStorage.getItem(REQUEST_KEY) || crypto.randomUUID();
        sessionStorage.setItem(REQUEST_KEY, idempotencyKey);
      }
      const response = await fetch('/api/admin/manual-payments', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fullName: String(form.get('fullName') ?? '').trim(),
          email: String(form.get('email') ?? '').trim(),
          phone,
          plan: form.get('plan'),
          amountCop: Number(form.get('amountCop')),
          method: form.get('method'),
          verified: form.get('verified') === 'on',
          testMode,
          idempotencyKey,
        }),
      });
      const data: unknown = await response.json();
      if (!response.ok) {
        const message = data && typeof data === 'object' && 'error' in data && typeof data.error === 'string' ? data.error : 'No se pudo registrar. Revisa los datos e inténtalo de nuevo.';
        throw new Error(message);
      }
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('El servidor devolvió una respuesta inesperada.');
      setSubmittedTest(testMode);
      setSubmittedPhone(phone);
      setResult(data as Result);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'No se pudo completar la solicitud.');
    } finally {
      setPending(false);
    }
  }

  async function copyText(text: string) {
    if (await copyTextToClipboard(text)) {
      setCopyStatus('Copiado. Aún no se ha enviado.');
    } else {
      setCopyStatus('No se pudo copiar. Selecciona el texto y cópialo manualmente.');
    }
  }

  const normalizedPhone = /^[+][1-9][\d\s().-]*$/.test(submittedPhone)
    ? submittedPhone.replace(/[\s().-]/g, '')
    : '';
  const phoneDigits = /^\+[1-9]\d{1,14}$/.test(normalizedPhone) ? normalizedPhone.slice(1) : '';
  const message = !submittedTest && typeof result?.whatsappMessage === 'string' ? result.whatsappMessage : '';
  const welcomeUrl = !submittedTest && typeof result?.welcomeUrl === 'string' ? result.welcomeUrl : '';

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="space-y-6 rounded-xl border border-[#E4E2DC] bg-white p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={`${label} sm:col-span-2`}>Nombre completo
            <input className={input} name="fullName" autoComplete="name" maxLength={160} required />
          </label>
          <label className={label}>Correo electrónico (opcional)
            <input className={input} name="email" type="email" autoComplete="email" maxLength={254} />
          </label>
          <label className={label}>Teléfono o WhatsApp (opcional)
            <input className={input} name="phone" type="tel" autoComplete="tel" maxLength={80} placeholder="+57 300 123 4567" aria-describedby="phone-help" />
            <span id="phone-help" className="mt-1 block text-xs font-normal text-[#56554E]">Incluye el signo + y el indicativo del país para abrir WhatsApp.</span>
          </label>
          <label className={label}>Plan
            <select className={input} name="plan" defaultValue="full">
              <option value="session">Una sesión</option>
              <option value="half">Mitad</option>
              <option value="full">Completo</option>
            </select>
          </label>
          <label className={label}>Monto recibido (COP)
            <input className={input} name="amountCop" type="number" min="1" max="21474836" step="1" inputMode="numeric" required />
          </label>
          <label className={label}>Medio de pago
            <select className={input} name="method" defaultValue="BRE_B">
              <option value="BRE_B">Bre-B</option>
              <option value="TRANSFER">Transferencia</option>
              <option value="CASH">Efectivo</option>
              <option value="OTHER">Otro</option>
            </select>
          </label>
        </div>

        <label className="flex items-start gap-3 text-sm leading-relaxed text-[#3B3A37]">
          <input name="verified" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#FF6100]" />
          <span><strong>Pago verificado</strong><br />Confirmo que revisé el pago recibido.</span>
        </label>

        <div className={`rounded-lg border p-4 ${testMode ? 'border-[#D6B977] bg-[#FBF0D8]' : 'border-[#E4E2DC] bg-[#F8F8F6]'}`}>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-[#3B3A37]">
            <input type="checkbox" checked={testMode} onChange={(event) => setTestMode(event.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#FF6100]" />
            <span><strong>{testMode ? 'Modo prueba activado' : 'Modo prueba desactivado'}</strong><br />{testMode ? 'Se validan los datos sin guardar la inscripción ni enviar correo.' : 'La solicitud se enviará como registro real. Revisa los datos antes de continuar.'}</span>
          </label>
        </div>

        {error && <p role="alert" className="flex items-start gap-2 text-sm text-[#9D2900]"><AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{error}</p>}
        <button type="submit" disabled={pending} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FF6100] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A83B00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100] disabled:opacity-60">
          <ClipboardList size={16} aria-hidden="true" /> {pending ? 'Procesando…' : testMode ? 'Ejecutar prueba' : 'Registrar inscripción'}
        </button>
      </form>

      {result && (
        <section aria-live="polite" className="space-y-4 rounded-xl border border-[#E4E2DC] bg-white p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A4A20]">{submittedTest ? 'Resultado de prueba' : 'Resultado de la solicitud'}</p>
            <h2 className="mt-1 text-lg font-semibold">{submittedTest ? 'Datos validados' : 'Inscripción registrada'}</h2>
            {typeof result.id === 'string' && <p className="mt-1 text-sm text-[#56554E]">Identificador: {result.id}</p>}
            <p className="mt-1 text-sm text-[#56554E]">Los datos mostrados no confirman por sí solos el envío de mensajes.</p>
            {result.replay === true && <p role="status" className="mt-2 text-sm text-[#9D2900]">{String(result.message)}</p>}
            {result.replay === true && typeof result.id === 'string' && <ManualWelcomeRecovery id={result.id} />}
            {!submittedTest && <button type="button" onClick={() => {
              if (window.confirm('¿Iniciar una inscripción distinta? Confirma que no estás reintentando la misma.')) {
                sessionStorage.removeItem(REQUEST_KEY);
                setResult(null);
              }
            }} className="mt-3 min-h-11 rounded-lg border border-[#D8D0C4] px-4 text-sm font-semibold">Iniciar otra inscripción</button>}
            {submittedTest && canPreview && <a href="/admin/vista-pago?estado=aprobado" className="mt-3 inline-block text-sm font-semibold text-[#A83B00] underline underline-offset-4">Ver demo del resultado de pago</a>}
          </div>
          <div className="space-y-2 border-t border-[#E4E2DC] pt-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold"><Mail size={16} aria-hidden="true" /> Correo</h3>
            <p className="text-sm leading-relaxed text-[#56554E]">
              {submittedTest ? 'En esta prueba no se envía correo.' :
                result.replay === true ? 'No se volvió a enviar correo. Revisa el estado antes de actuar.' :
                result.emailStatus === 'accepted' ? 'El proveedor aceptó la solicitud de correo. Esto no confirma su entrega.' :
                result.emailStatus === 'failed' ? 'No se pudo completar la solicitud de correo.' :
                result.emailStatus === 'not_configured' ? 'No se intentó enviar el correo. Revisa el correo de la persona y la configuración.' :
                result.emailStatus === 'status_not_saved' ? 'No se pudo guardar el estado del correo. Verifica antes de volver a enviarlo.' :
                'El estado del correo aún no está disponible.'}
            </p>
          </div>
          <div className="space-y-2 border-t border-[#E4E2DC] pt-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</h3>
            {message ? (
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[#3B3A37]">{message}</p>
            ) : (
              <p className="text-sm text-[#56554E]">{submittedTest ? 'La prueba no genera un mensaje de WhatsApp.' : 'El mensaje de WhatsApp aún no está disponible.'}</p>
            )}
            {!submittedTest && <p className="text-sm text-[#56554E]">El mensaje aún no se ha enviado. Al abrir WhatsApp, revisa el contenido y envíalo manualmente.</p>}
            {!submittedTest && (message || welcomeUrl) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {phoneDigits && message && <a href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg bg-[#FF6100] px-4 text-sm font-semibold text-white hover:bg-[#A83B00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]">Abrir WhatsApp</a>}
                {message && <button type="button" onClick={() => copyText(message)} className="min-h-11 rounded-lg border border-[#D8D0C4] px-4 text-sm font-semibold hover:bg-[#F8F8F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]">Copiar mensaje</button>}
                {welcomeUrl && <button type="button" onClick={() => copyText(welcomeUrl)} className="min-h-11 rounded-lg border border-[#D8D0C4] px-4 text-sm font-semibold hover:bg-[#F8F8F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]">Copiar enlace</button>}
              </div>
            )}
            {!submittedTest && message && !phoneDigits && <p className="text-sm text-[#56554E]">No hay un teléfono con formato internacional válido. Copia el mensaje para compartirlo manualmente.</p>}
            {copyStatus && <p role="status" className="text-sm text-[#56554E]">{copyStatus}</p>}
          </div>
        </section>
      )}
    </div>
  );
}
