'use client';

import {useState} from 'react';
import {copyTextToClipboard} from '@/lib/clipboard';

export default function ManualWelcomeRecovery({id}: {id: string}) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const [text, setText] = useState('');
  const storageKey = `manual-welcome-recovery-${id}`;

  async function recover() {
    if (!window.confirm('Se invalidará el enlace anterior. No se enviará correo. ¿Continuar?')) return;
    setPending(true);
    setMessage('');
    setText('');
    try {
      const key = sessionStorage.getItem(storageKey) || crypto.randomUUID();
      sessionStorage.setItem(storageKey, key);
      const response = await fetch(`/api/admin/manual-payments/${id}/recover`, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        cache: 'no-store', body: JSON.stringify({idempotencyKey: key}),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'No se pudo regenerar.');
      sessionStorage.removeItem(storageKey);
      if (data.replay) setMessage('La solicitud anterior ya se procesó, pero su enlace no puede recuperarse. Puedes iniciar otra regeneración.');
      else {
        setText(data.whatsappMessage);
        setMessage('Enlace nuevo creado. Comparte el mensaje manualmente. No se envió correo.');
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo completar. Reintenta la misma solicitud.');
    } finally { setPending(false); }
  }
  return <div className="space-y-2 text-sm">
    <button type="button" onClick={recover} disabled={pending} className="min-h-11 rounded-lg border border-[#D8D0C4] px-3 font-semibold hover:bg-[#F8F8F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100] disabled:opacity-60">{pending ? 'Procesando…' : 'Regenerar enlace'}</button>
    {message && <p role="status">{message}</p>}
    {text && <><p className="max-w-sm whitespace-pre-wrap break-all">{text}</p><button type="button" onClick={async () => {
      setMessage(await copyTextToClipboard(text) ? 'Mensaje copiado. No se ha enviado.' : 'Selecciona y copia el mensaje manualmente.');
    }} className="min-h-11 rounded-lg border border-[#D8D0C4] px-3 font-semibold">Copiar mensaje</button></>}
  </div>;
}
