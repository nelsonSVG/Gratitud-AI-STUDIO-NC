'use client';

import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {X} from 'lucide-react';
import {whatsappLink} from '@/lib/almas/whatsapp';
import {trackEvent} from '@/lib/almas/meta-pixel';
import {trackOwnEvent} from '@/lib/almas/own-analytics';
import {CompassStar} from '@/components/almas/magia/SacredMarks';

export default function LeadOptInDialog({
  arcanoName,
  arcanoNumber,
  groupUrl,
  onUnlocked,
  onClose,
}: {
  arcanoName: string;
  arcanoNumber: number;
  groupUrl?: string;
  onUnlocked: () => void;
  onClose: () => void;
}) {
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    firstFieldRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          full_name: name,
          email,
          phone,
          arcano_number: arcanoNumber,
          arcano_name: arcanoName,
          source: 'arcano-2027',
          consent_marketing: consent,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'No pudimos registrar tus datos.');
      setEmailSent(Boolean(data.emailSent));
      setSent(true);
      trackOwnEvent('arcano_lead_created');
      trackEvent('Lead', {content_name: 'arcano-2027'});
      onUnlocked();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos registrar tus datos.');
    } finally {
      setPending(false);
    }
  }

  const input =
    'mt-1 min-h-11 w-full rounded-lg border border-[#3A3150] bg-[#120D1C] px-3 text-base text-[#F6F0E6] outline-none focus-visible:border-[#E3B65C]';
  const gold =
    'inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#E3B65C] px-5 font-semibold text-[#120D1C] transition-colors hover:bg-[#F2D79B]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-optin-title"
        onClick={(event) => event.stopPropagation()}
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E3B65C]/30 bg-[#171022] p-6 text-[#F6F0E6] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="lead-optin-title" className="flex-1 text-center font-serif text-3xl font-semibold leading-tight sm:text-4xl">
            {sent ? 'Gracias' : 'Recibe tu lectura completa'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3A3150] text-[#C9BFD6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!sent ? (
          <>
            <p className="mt-3 text-center text-base leading-relaxed text-[#C9BFD6]">
              Déjanos tus datos para enviarte la lectura y desbloquear la interpretación ampliada de tu arcano.
            </p>
            <form onSubmit={submit} noValidate className="mt-5 space-y-3">
              <label className="block text-[15px] font-semibold">
                Nombre (opcional)
                <input ref={firstFieldRef} type="text" autoComplete="name" maxLength={120} value={name} onChange={(event) => setName(event.target.value)} className={input} />
              </label>
              <label className="block text-[15px] font-semibold">
                Correo electrónico
                <input type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} className={input} />
              </label>
              <label className="block text-[15px] font-semibold">
                WhatsApp (opcional)
                <input type="tel" autoComplete="tel" maxLength={30} value={phone} onChange={(event) => setPhone(event.target.value)} className={input} />
              </label>
              <label className="flex items-start gap-3 text-[15px] text-[#C9BFD6]">
                <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 h-4 w-4" />
                <span>Quiero recibir novedades y contenidos de Almas en Gratitud.</span>
              </label>
              {error && (
                <p role="alert" className="text-sm text-[#F0A58A]">
                  {error}
                </p>
              )}
              <button type="submit" disabled={pending} className={`${gold} disabled:opacity-60`}>
                {pending ? 'Enviando…' : 'Recibir mi lectura'}
              </button>
            </form>
          </>
        ) : (
          <div className="mt-3 space-y-4 text-center">
            <p className="text-base leading-relaxed text-[#C9BFD6]">
              {emailSent
                ? `Te enviamos la lectura de ${arcanoName} a ${email}. También puedes leerla completa aquí abajo.`
                : `Tu lectura de ${arcanoName} está desbloqueada. Te recomendamos guardarla.`}
            </p>
            {groupUrl && (
              <a
                href={groupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={gold}
              >
                Entrar al grupo privado
              </a>
            )}
            <a
              href={whatsappLink(`Hola Felipe, descubrí que mi arcano es ${arcanoName}. Me gustaría conversar contigo.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center rounded-xl border border-[#E3B65C]/40 px-5 font-semibold text-[#F6F0E6] hover:border-[#E3B65C]"
            >
              Hablar con Felipe
            </a>
            <button type="button" onClick={onClose} className="inline-flex min-h-[44px] items-center justify-center text-[15px] font-semibold text-[#E3B65C] underline underline-offset-4">
              Cerrar y leer mi lectura
            </button>
          </div>
        )}

        <div className="mt-6 border-t border-[#3A3150] pt-5">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#E3B65C]">Sigue profundizando</p>
          <div className="mt-3 grid gap-2">
            <Link href="/magia-i" onClick={onClose} className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#3A3150] px-4 text-[15px] font-semibold text-[#F6F0E6] hover:border-[#E3B65C]">
              <CompassStar className="h-4 w-4 text-[#E3B65C]" />
              Conocer Magia I
            </Link>
            <a
              href={whatsappLink(`Hola Felipe, descubrí que mi arcano es ${arcanoName}. Me gustaría reservar una lectura de tarot.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl px-4 text-[15px] font-semibold text-[#C9BFD6] underline underline-offset-4 hover:text-[#F6F0E6]"
            >
              Reservar una lectura con Felipe
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
