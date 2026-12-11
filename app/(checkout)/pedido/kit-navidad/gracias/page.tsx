import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pedido recibido | Gratitud Coffee',
  robots: { index: false, follow: false },
};

export default async function KitThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  const safeCode = typeof code === 'string' ? code.replace(/[^A-Z0-9-]/gi, '').slice(0, 24) : '';

  return (
    <main className="mx-auto w-full max-w-xl px-5 pb-24 pt-10 sm:px-8">
      <div className="rounded-[22px] border border-[#E4E2DC] bg-white p-6 text-center sm:p-8">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EDF3EC]">
          <CheckCircle2 className="h-7 w-7 text-[#2C5138]" strokeWidth={1.7} aria-hidden="true" />
        </span>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.1em] text-[#FF6100]">Pedido recibido</p>
        <h1 className="mt-1 text-2xl font-bold leading-tight">Gracias por pedir tu Kit Navidad</h1>
        <p className="mt-2 text-base leading-relaxed text-[#56554E]">
          Estamos confirmando el pago y te escribimos por WhatsApp para coordinar la entrega.
        </p>
        {safeCode && (
          <p className="mt-4 rounded-xl bg-[#F8F7F2] px-4 py-3 text-sm font-semibold text-[#20201D]">
            Pedido {safeCode}
          </p>
        )}
        <Link
          href="/regalos/kit-navidad"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-[#E4E2DC] px-6 text-base font-semibold text-[#56554E] transition hover:bg-[#FAF9F5]"
        >
          Volver al Kit Navidad
        </Link>
      </div>
    </main>
  );
}
