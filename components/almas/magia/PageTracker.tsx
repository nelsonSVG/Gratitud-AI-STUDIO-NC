'use client';

import {usePathname} from 'next/navigation';
import {useEffect, useState} from 'react';
import {ANALYTICS_CONSENT_KEY, canTrack, trackOwnEvent} from '@/lib/almas/own-analytics';

type Choice = 'accepted' | 'rejected' | null;
function readChoice(): Choice {
  try {
    const value = localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return value === 'accepted' || value === 'rejected' ? value : null;
  } catch { return null; }
}

export default function PageTracker() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(readChoice());
    setReady(true);
    const sync = (event: StorageEvent) => {
      if (event.key === ANALYTICS_CONSENT_KEY || event.key === null) setChoice(readChoice());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  useEffect(() => {
    if (ready && pathname && canTrack(choice, pathname)) trackOwnEvent('page_view');
  }, [choice, pathname, ready]);
  function choose(value: Exclude<Choice, null>) {
    try { localStorage.setItem(ANALYTICS_CONSENT_KEY, value); } catch { /* No persistent consent, no tracking. */ }
    setChoice(readChoice());
    setEditing(false);
  }
  if (!ready || !canTrack('accepted', pathname)) return null;
  return choice === null || editing ? (
    <section aria-label="Preferencias de medición" className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-2xl rounded-xl border border-[#D9CFC1] bg-[#FAF8F4] p-5 text-sm text-[#2D2D2C] shadow-xl">
      <p className="font-bold">Medición opcional</p>
      <p className="mt-2 leading-relaxed">Con tu permiso registramos visitas e interacciones para mejorar esta experiencia. No guardamos tu fecha de nacimiento, carta, correo ni datos de pago en estas métricas. Puedes cambiar tu decisión cuando quieras.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose('accepted')} className="rounded-full bg-[#2D2D2C] px-5 py-2 font-semibold text-white transition hover:bg-[#51463c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Aceptar medición</button>
        <button type="button" onClick={() => choose('rejected')} className="rounded-full border border-[#2D2D2C] px-5 py-2 font-semibold transition hover:bg-[#eee7dc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Rechazar medición</button>
      </div>
    </section>
  ) : (
    <button type="button" onClick={() => setEditing(true)} className="fixed bottom-2 left-2 z-40 rounded-full border border-[#D9CFC1] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#2D2D2C] shadow-sm transition hover:bg-[#eee7dc] focus-visible:outline focus-visible:outline-2">Preferencias de medición</button>
  );
}
