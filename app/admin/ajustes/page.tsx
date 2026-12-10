import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';

const SECTIONS = [
  ['Botón del encabezado', 'Elige qué oferta o producto se destaca en la navegación.', '/admin/ajustes/header-cta'],
  ['Equipo y permisos', 'Administra las cuentas que pueden entrar al panel.', '/admin/usuarios'],
  ['Archivos y sistema de marca', 'Consulta los recursos actuales de Gratitud Coffee y Almas.', '/admin/branding'],
  ['Biblioteca de imágenes', 'Consulta las imágenes cargadas por el equipo.', '/admin/medios'],
] as const;

export default function AdminSettingsIndex() {
  return <AdminShell title="Configuración" subtitle="Accesos del equipo y recursos compartidos.">
    <div className="divide-y rounded-xl border border-[#E4E2DC] bg-white">
      {SECTIONS.map(([title, description, href]) => <Link key={href} href={href} className="block p-6 transition-colors hover:bg-[#F8F7F2]">
        <h2 className="font-semibold text-[#444444]">{title}</h2>
        <p className="mt-1 text-sm text-[#56554E]">{description}</p>
      </Link>)}
    </div>
  </AdminShell>;
}
