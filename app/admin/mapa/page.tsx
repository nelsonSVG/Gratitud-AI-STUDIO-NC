import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDown,
  ArrowRight,
  Boxes,
  CalendarDays,
  Coffee,
  ExternalLink,
  FolderKanban,
  Image as ImageIcon,
  Lock,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Tag,
  UserRound,
  UsersRound,
} from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { PRODUCTION_DOMAINS, ROUTES } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Mapa de navegación',
  robots: { index: false, follow: false },
};

interface FlowStep {
  label: string;
  detail: string;
  icon: LucideIcon;
  href?: string;
  pending?: boolean;
}

const PUBLIC_FLOW: FlowStep[] = [
  { label: 'Home', detail: 'Propuesta, cafés destacados y accesos principales.', icon: Coffee },
  { label: 'Cafés', detail: 'Catálogo, variedad, proceso y consulta.', icon: FolderKanban, href: ROUTES.gratitud.cafes },
  { label: 'Catas y regalos', detail: 'Modalidades y solicitud por WhatsApp.', icon: CalendarDays, href: ROUTES.gratitud.catas },
  { label: 'El espacio', detail: 'Modelia, Bogotá y visitas.', icon: ImageIcon, href: ROUTES.gratitud.espacio },
  { label: 'Agenda', detail: 'Catas, encuentros y experiencias.', icon: CalendarDays, href: ROUTES.gratitud.agenda },
  { label: 'Meditation Kit', detail: 'Producto y consulta directa.', icon: ShoppingBag, href: ROUTES.gratitud.meditationKitLanding },
];

const CLIENT_FLOW: FlowStep[] = [
  { label: 'Consulta', detail: 'La persona elige café, cata o kit.', icon: MessageCircle },
  { label: 'WhatsApp', detail: 'La solicitud llega con el contexto elegido.', icon: MessageCircle },
  { label: 'Confirmación', detail: 'El equipo confirma disponibilidad y valor.', icon: ShieldCheck },
  { label: 'Pago y entrega', detail: 'Fase pendiente: checkout Wompi y entrega.', icon: ShoppingBag, pending: true },
];

const ADMIN_FLOW: FlowStep[] = [
  { label: 'Login', detail: 'Usuario y contraseña. Sesión firmada.', icon: Lock, href: '/admin/login' },
  { label: 'Catálogo', detail: 'Altas, edición y publicación de productos.', icon: FolderKanban, href: ROUTES.admin.catalogo },
  { label: 'Inventario', detail: 'Existencias, estados y movimientos.', icon: Boxes, href: ROUTES.admin.inventario },
  { label: 'Etiquetas', detail: 'Plantillas, edición y exportación.', icon: Tag, href: ROUTES.admin.etiquetas },
  { label: 'Mockups', detail: 'Composición sobre empaques oficiales.', icon: ImageIcon, href: ROUTES.admin.mockups },
  { label: 'Mapa', detail: 'Esta vista de navegación y roles.', icon: UsersRound, href: ROUTES.admin.mapa },
];

const ROLES = [
  {
    role: 'Propietario',
    scope: 'Todo el sistema, usuarios, configuración y publicación.',
    status: 'Futuro',
  },
  {
    role: 'Administrador',
    scope: 'Catálogo, inventario, etiquetas, pedidos y contenido.',
    status: 'Futuro',
  },
  {
    role: 'Editor',
    scope: 'Contenido, etiquetas y mockups. Sin precios ni usuarios.',
    status: 'Futuro',
  },
  {
    role: 'Lector',
    scope: 'Consulta de catálogo, inventario y métricas.',
    status: 'Futuro',
  },
  {
    role: 'Acceso local',
    scope: 'Usuario único de desarrollo con acceso completo.',
    status: 'Activo en local',
  },
];

function FlowCard({
  step,
  index,
  tone,
}: {
  step: FlowStep;
  index: number;
  tone: 'public' | 'client' | 'admin';
}) {
  const Icon = step.icon;
  const toneClass =
    tone === 'admin'
      ? 'bg-[#34483C] text-[#F6F5F0]'
      : tone === 'client'
        ? 'bg-[#FFF1E8] text-[#8F3300]'
        : 'bg-[#F3F1EB] text-[#5A5A56]';

  const content = (
    <div className="flex items-start gap-3">
      <span
        className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${toneClass}`}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-semibold text-[#222220]">
          <Icon className="h-4 w-4 text-[#5A5A56]" strokeWidth={1.5} aria-hidden="true" />
          {step.label}
          {step.pending && (
            <span className="rounded-full bg-[#F3F1EB] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#8A857C]">
              Pendiente
            </span>
          )}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#6B6862]">{step.detail}</p>
      </div>
    </div>
  );

  return step.href ? (
    <Link
      href={step.href}
      className="block rounded-xl border border-[#E4E2DC] bg-white p-4 transition-colors hover:border-[#34483C]"
    >
      {content}
    </Link>
  ) : (
    <div className="rounded-xl border border-[#E4E2DC] bg-white p-4">{content}</div>
  );
}

function FlowColumn({
  title,
  subtitle,
  steps,
  tone,
}: {
  title: string;
  subtitle: string;
  steps: FlowStep[];
  tone: 'public' | 'client' | 'admin';
}) {
  return (
    <section className="rounded-2xl border border-[#E4E2DC] bg-[#F8F8F6] p-5">
      <div className="mb-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C24600]">
          {subtitle}
        </p>
        <h2 className="font-gratitud-display text-lg font-bold text-[#222220]">{title}</h2>
      </div>
      <div className="space-y-2">
        {steps.map((step, index) => (
          <React.Fragment key={step.label}>
            <FlowCard step={step} index={index} tone={tone} />
            {index < steps.length - 1 && (
              <div className="flex justify-center py-0.5" aria-hidden="true">
                <ArrowDown className="h-3.5 w-3.5 text-[#BDB6A9]" strokeWidth={1.5} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

export default function AdminMapPage() {
  return (
    <AdminShell
      title="Mapa de navegación"
      subtitle="Flujos públicos, de cliente y de administración."
    >
      <div className="space-y-6">
        <section className="rounded-2xl border border-[#E4E2DC] bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C24600]">
                Documento interno
              </p>
              <h2 className="font-gratitud-display text-2xl font-bold text-[#222220]">
                Cómo se mueve una persona dentro de Gratitud
              </h2>
              <p className="text-sm leading-relaxed text-[#5A5A56]">
                El visitante navega el sitio público sin cuenta. El equipo entra por el icono de
                candado, inicia sesión y administra catálogo, inventario y etiquetas. Los roles y
                la persistencia en base de datos todavía están en construcción.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E2DC] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5A5A56]">
              <Lock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              Acceso equipo
            </div>
          </div>
        </section>

        <div className="grid gap-5 xl:grid-cols-3">
          <FlowColumn
            title="Visitante público"
            subtitle="Usuario principal"
            steps={PUBLIC_FLOW}
            tone="public"
          />
          <FlowColumn
            title="Cliente"
            subtitle="Intención de compra"
            steps={CLIENT_FLOW}
            tone="client"
          />
          <FlowColumn
            title="Administrador"
            subtitle="Equipo de Gratitud"
            steps={ADMIN_FLOW}
            tone="admin"
          />
        </div>

        <section className="rounded-2xl border border-[#E4E2DC] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C24600]">
                Roles
              </p>
              <h2 className="font-gratitud-display text-xl font-bold text-[#222220]">
                Quién puede hacer qué
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A857C]">
              <UserRound className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Estado actual: acceso local único
            </span>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4E2DC] text-[10px] uppercase tracking-[0.1em] text-[#8A857C]">
                  <th className="py-2 pr-4 font-semibold">Rol</th>
                  <th className="py-2 pr-4 font-semibold">Alcance</th>
                  <th className="py-2 font-semibold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEDE8]">
                {ROLES.map((item) => (
                  <tr key={item.role}>
                    <td className="py-3 pr-4 font-semibold text-[#222220]">{item.role}</td>
                    <td className="py-3 pr-4 text-[#5A5A56]">{item.scope}</td>
                    <td className="py-3 text-[#5A5A56]">{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E4E2DC] bg-[#34483C] p-6 text-[#F6F5F0]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C6A56D]">
                Siguiente fase
              </p>
              <h2 className="font-gratitud-display text-xl font-bold">
                Persistencia, roles y pedidos reales
              </h2>
              <p className="max-w-2xl text-sm text-[#D8E0D6]">
                Conectar el catálogo a Neon, definir permisos por rol y habilitar el panel en
                producción. Mientras tanto, el mapa sirve para validar la navegación.
              </p>
            </div>
            <Link
              href={ROUTES.gratitud.home}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#F6F5F0] px-4 py-2.5 text-xs font-semibold text-[#34483C] transition-colors hover:bg-white"
            >
              Ver sitio público
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <p className="text-center text-[11px] text-[#8A857C]">
          Almas en Gratitud se mantiene como sitio independiente: {' '}
          <a
            href={PRODUCTION_DOMAINS.almas}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#222220]"
          >
            almasengratitud.com
            <ExternalLink className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </p>
      </div>
    </AdminShell>
  );
}
