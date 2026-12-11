import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

/**
 * Layout del checkout.
 *
 * Sin menú ni footer: el visitante ya decidió comprar y solo debe ver el
 * proceso. El logo centrado mantiene la marca sin competir con los pasos.
 */
export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#20201D]">
      <header className="sticky top-0 z-30 border-b border-[#E4E2DC] bg-[#F8F7F2]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/regalos/kit-navidad"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#56554E] transition-colors hover:text-[#FF6100]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden sm:inline">Volver al kit</span>
            <span className="sm:hidden">Volver</span>
          </Link>

          <Link href="/" aria-label="Gratitud Coffee" className="absolute left-1/2 -translate-x-1/2">
            <Image
              src="/assets/gratitud/logos/GRATITUD_1_79d495e9.svg"
              alt="Gratitud Coffee"
              width={132}
              height={36}
              className="h-7 w-auto sm:h-8"
              priority
            />
          </Link>

          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A857C]">
            Pedido
          </p>
        </div>
      </header>
      {children}
    </div>
  );
}
