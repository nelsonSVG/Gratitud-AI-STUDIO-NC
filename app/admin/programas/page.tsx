import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';

export default function ProgramsIndex() {
  return <AdminShell title="Programas" subtitle="Formación de Almas en Gratitud. El editor de nuevos programas está pendiente.">
    <section className="rounded-xl border border-[#E4E2DC] bg-white p-6">
      <h2 className="text-xl font-semibold text-[#444444]">Magia I</h2>
      <p className="mt-2 text-sm text-[#56554E]">Programa actual de ocho módulos.</p>
      <nav aria-label="Administrar Magia I" className="mt-5 flex flex-wrap gap-3">
        {[['Contenido', '/admin/curso'], ['Inscritos', '/admin/inscritos'], ['Interesados', '/admin/leads'], ['Resultados', '/admin/medicion'], ['Ajustes', '/admin/configuracion']].map(([label, href]) =>
          <Link key={href} href={href} className="rounded-lg border border-[#E4E2DC] px-4 py-3 text-sm font-semibold text-[#0D3A52] transition-colors hover:border-[#FF6100]">{label}</Link>)}
      </nav>
    </section>
  </AdminShell>;
}
