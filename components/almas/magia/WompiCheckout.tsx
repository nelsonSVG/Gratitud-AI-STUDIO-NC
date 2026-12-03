'use client';
import {useState} from 'react';

export default function WompiCheckout({enabled}: {enabled: boolean}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPending(true); setError('');
    try {
      const response = await fetch('/api/pagos/iniciar', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:data.get('name'),email:data.get('email'),plan:data.get('plan')})});
      const result = await response.json();
      if (!response.ok || typeof result.url !== 'string') throw new Error(result.error || 'No pudimos iniciar el pago.');
      const target = new URL(result.url);
      if (target.origin !== 'https://checkout.wompi.co') throw new Error('No pudimos iniciar el pago.');
      window.location.assign(target.toString());
    } catch (err) { setError(err instanceof Error ? err.message : 'No pudimos iniciar el pago.'); setPending(false); }
  }
  return <div className="rounded-2xl border border-[#E2DCD0] bg-white p-6 sm:p-8"><h3 className="text-xl font-semibold">Pago en línea con Wompi</h3>{enabled ? <form onSubmit={submit} className="mt-4 space-y-4"><p className="text-sm leading-relaxed">Elige cómo deseas pagar. Continuarás en la página segura de Wompi.</p><label className="block text-sm font-semibold">Nombre completo<input className="mt-1 block min-h-12 w-full rounded-lg border border-[#cfc6bc] px-3" name="name" autoComplete="name" required minLength={2} maxLength={120}/></label><label className="block text-sm font-semibold">Correo electrónico<input className="mt-1 block min-h-12 w-full rounded-lg border border-[#cfc6bc] px-3" type="email" name="email" autoComplete="email" required maxLength={254}/></label><label className="block text-sm font-semibold">Opción de pago<select className="mt-1 block min-h-12 w-full rounded-lg border border-[#cfc6bc] px-3" name="plan" defaultValue="session"><option value="session">Una sesión · $44.000 COP</option><option value="half">Mitad del programa · $176.000 COP</option><option value="full">Programa completo · $352.000 COP</option></select></label><p className="text-xs leading-relaxed text-[#57514a]">Usaremos estos datos para gestionar tu pago e inscripción.</p>{error && <p role="alert" className="text-sm text-[#9d2900]">{error}</p>}<button className="min-h-12 rounded-lg bg-[#C74700] px-5 font-semibold text-white disabled:opacity-60" disabled={pending} type="submit">{pending ? 'Preparando pago…' : 'Continuar a Wompi'}</button></form> : <p className="mt-3 text-sm leading-relaxed">El pago en línea está en preparación. Mientras tanto, puedes consultar la inscripción con Felipe o pagar por transferencia.</p>}</div>;
}
