'use client';

import {useEffect, useState} from 'react';
import {usePathname} from 'next/navigation';
import {parseMarketingConsent, isPixelRoute, ensurePixelLoaded, trackPageView, type MarketingConsent} from '@/lib/almas/meta-pixel';

const STORAGE_KEY = 'almas-marketing-consent-v1';

export default function MarketingConsentControl() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<MarketingConsent>(null);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try {
      // Read only after hydration; storage is unavailable during server rendering.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConsent(parseMarketingConsent(localStorage.getItem(STORAGE_KEY)));
    } catch {
      // Without storage, the choice applies only to this page session.
    }
    setReady(true);
    const sync = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        setConsent(parseMarketingConsent(event.key === null ? null : event.newValue));
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  useEffect(() => {
    if (!ready || consent !== 'accepted' || !isPixelRoute(pathname)) return;
    ensurePixelLoaded();
    trackPageView();
  }, [ready, consent, pathname]);

  function choose(value: Exclude<MarketingConsent, null>) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Continue with an in-memory choice if storage is unavailable.
    }
    setConsent(value);
    setEditing(false);
  }

  const publicRoute = isPixelRoute(pathname);
  if (!publicRoute || !ready) return null;

  return (
    <>
      {consent === null || editing ? (
        <section aria-label="Preferencias de marketing" className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-2xl rounded-xl border border-[#D9CFC1] bg-[#FAF8F4] p-5 text-sm text-[#2D2D2C] shadow-xl">
          <p className="font-bold">Preferencias de marketing</p>
          <p className="mt-2 leading-relaxed">Con tu permiso usamos Meta Pixel para medir visitas y mejorar nuestros anuncios. Puedes rechazarlo o cambiar tu decisión cuando quieras.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => choose('accepted')} className="rounded-full bg-[#2D2D2C] px-5 py-2 font-semibold text-white transition hover:bg-[#51463c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Aceptar marketing</button>
            <button type="button" onClick={() => choose('rejected')} className="rounded-full border border-[#2D2D2C] px-5 py-2 font-semibold transition hover:bg-[#eee7dc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Rechazar marketing</button>
          </div>
        </section>
      ) : (
        <button type="button" onClick={() => setEditing(true)} className="fixed bottom-2 left-2 z-40 rounded-full border border-[#D9CFC1] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#2D2D2C] shadow-sm transition hover:bg-[#eee7dc] focus-visible:outline focus-visible:outline-2">Preferencias de marketing</button>
      )}
    </>
  );
}
