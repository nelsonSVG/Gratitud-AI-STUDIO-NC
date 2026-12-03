import {database} from '@/lib/almas/db';

export const dynamic = 'force-dynamic';

type Lead = {
  id: string;
  full_name: string | null;
  email: string;
  phone: string | null;
  arcano_name: string;
  consent_marketing: boolean;
  created_at: Date;
};

export default async function AdminLeads() {
  const {rows} = await database().query<Lead>(
    'select id, full_name, email, phone, arcano_name, consent_marketing, created_at from leads_arcano order by created_at desc limit 500',
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Leads del arcano</h1>
        <p className="mt-1 text-sm text-[#5A554E]">Personas que pidieron su lectura completa y aceptaron o no comunicaciones.</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E6E0D6] bg-white">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-[#6B6862]">
              <th className="px-4 py-2">Nombre</th>
              <th className="px-4 py-2">Correo</th>
              <th className="px-4 py-2">WhatsApp</th>
              <th className="px-4 py-2">Arcano</th>
              <th className="px-4 py-2">Marketing</th>
              <th className="px-4 py-2">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-[#6B6862]">
                  Todavía no hay leads registrados.
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-[#F1ECE3]">
                <td className="px-4 py-2">{row.full_name || '—'}</td>
                <td className="px-4 py-2 text-[#5A554E]">{row.email}</td>
                <td className="px-4 py-2 text-[#5A554E]">{row.phone || '—'}</td>
                <td className="px-4 py-2">{row.arcano_name}</td>
                <td className="px-4 py-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${row.consent_marketing ? 'bg-[#E4F3E7] text-[#1E6B34]' : 'bg-[#ECEAE6] text-[#5A554E]'}`}>
                    {row.consent_marketing ? 'Sí' : 'No'}
                  </span>
                </td>
                <td className="px-4 py-2 tabular-nums text-[#5A554E]">
                  {new Date(row.created_at).toLocaleString('es-CO')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
