import Link from 'next/link';
import {redirect} from 'next/navigation';
import {ArrowLeft} from 'lucide-react';
import ManualEnrollmentForm from '@/components/almas/magia/ManualEnrollmentForm';
import {getSession} from '@/lib/almas/session';
import {canPreviewPayment} from '@/lib/almas/user-auth';

export const dynamic = 'force-dynamic';

export default async function NuevaInscripcion() {
  const session = await getSession();
  if (!session) redirect('/admin/login');
  if (!['owner', 'admin', 'docente'].includes(session.role)) redirect('/admin/inscritos');

  return (
    <div className="max-w-3xl space-y-6">
      <Link href="/admin/inscritos" className="inline-flex items-center gap-2 text-sm font-medium text-[#5A554E] underline-offset-4 hover:text-[#C74700] hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> Volver a inscritos
      </Link>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#9A4A20]">Magia I</p>
        <h1 className="mt-2 text-2xl font-semibold">Agregar inscripción manual</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#5A554E]">
          Registra un pago recibido fuera de Wompi. Verifica el comprobante antes de marcarlo como confirmado.
        </p>
      </div>
      <ManualEnrollmentForm canPreview={canPreviewPayment(session.role)} />
    </div>
  );
}
