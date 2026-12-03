import {redirect} from 'next/navigation';
import PaymentResult from '@/components/almas/magia/PaymentResult';
import {getSession} from '@/lib/almas/session';
import {canPreviewPayment} from '@/lib/almas/user-auth';

export const dynamic = 'force-dynamic';

export default async function Preview({searchParams}: {searchParams: Promise<{estado?: string}>}) {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!canPreviewPayment(user.role)) redirect('/admin');
  const {estado} = await searchParams;
  return (
    <>
      <nav aria-label="Estados de pago de ejemplo" className="flex flex-wrap gap-3">
        {[
          {label: 'Aprobado', estado: 'aprobado'},
          {label: 'Pendiente', estado: 'pendiente'},
          {label: 'Declinado', estado: 'declinado'},
          {label: 'No encontrado', estado: 'no-encontrado'},
        ].map((item) => (
          <a key={item.estado} href={`/admin/vista-pago?estado=${item.estado}`} className="rounded-lg border border-[#D8D0C4] bg-white px-4 py-2 text-sm font-semibold">
            {item.label}
          </a>
        ))}
      </nav>
      <PaymentResult searchParams={Promise.resolve({})} preview={estado || 'no-encontrado'} />
    </>
  );
}
