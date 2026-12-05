import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  ArrowRight,
  Boxes,
  CalendarDays,
  GraduationCap,
  Image as ImageIcon,
  Plus,
  Settings,
  Sparkles,
} from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { getSession } from '@/lib/almas/session';
import { database } from '@/lib/db';

export const dynamic = 'force-dynamic';

type Counts = {
  products_active: number;
  products_published: number;
  products_draft: number;
  events_upcoming: number;
  events_draft: number;
  programs_published: number;
  media_total: number;
  orders_draft: number;
};

type Activity = {
  actor: string | null;
  action: string;
  entity: string;
  entity_id: string | null;
  created_at: string;
};

const ACTION_LABELS: Record<string, string> = {
  'media.upload': 'subió una imagen',
  'media.delete': 'eliminó una imagen',
  'product.media.set': 'actualizó la galería de un producto',
  'product.media.delete': 'eliminó una imagen de un producto',
};

export default async function AdminHomePage() {
  const user = await getSession();
  if (!user) redirect('/admin/login');

  let counts: Counts = {
    products_active: 0,
    products_published: 0,
    products_draft: 0,
    events_upcoming: 0,
    events_draft: 0,
    programs_published: 0,
    media_total: 0,
    orders_draft: 0,
  };
  let activity: Activity[] = [];
  let unavailable = false;

  try {
    const [countResult, activityResult] = await Promise.all([
      database().query<Counts>(`select
        (select count(*) from gratitud.products where status <> 'archived')::int as products_active,
        (select count(*) from gratitud.products where status = 'published')::int as products_published,
        (select count(*) from gratitud.products where status = 'draft')::int as products_draft,
        (select count(*) from shared.events where is_published and starts_at >= now())::int as events_upcoming,
        (select count(*) from shared.events where not is_published)::int as events_draft,
        (select count(*) from shared.programs where is_published)::int as programs_published,
        (select count(*) from shared.media_assets)::int as media_total,
        (select count(*) from shared.orders where status = 'draft')::int as orders_draft`),
      database().query<Activity>(
        `select actor, action, entity, entity_id,
                to_char(created_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') as created_at
         from shared.audit_log order by created_at desc limit 6`
      ),
    ]);
    counts = countResult.rows[0] ?? counts;
    activity = activityResult.rows;
  } catch {
    unavailable = true;
  }

  const cards = [
    {
      label: 'Productos',
      value: counts.products_active,
      detail: `${counts.products_published} publicados · ${counts.products_draft} borradores`,
      href: '/admin/productos',
      icon: Boxes,
      span: 'md:col-span-6',
      accent: true,
    },
    {
      label: 'Eventos',
      value: counts.events_upcoming,
      detail: `${counts.events_draft} por publicar`,
      href: '/admin/eventos',
      icon: CalendarDays,
      span: 'md:col-span-3',
    },
    {
      label: 'Programas',
      value: counts.programs_published,
      detail: 'Activos en Almas en Gratitud',
      href: '/admin/programas',
      icon: GraduationCap,
      span: 'md:col-span-3',
    },
    {
      label: 'Medios',
      value: counts.media_total,
      detail: 'Imágenes en la biblioteca',
      href: '/admin/medios',
      icon: ImageIcon,
      span: 'md:col-span-4',
    },
    {
      label: 'Pedidos en borrador',
      value: counts.orders_draft,
      detail: 'Solicitudes pendientes de confirmar',
      href: null,
      icon: Sparkles,
      span: 'md:col-span-4',
    },
    {
      label: 'Configuración',
      value: null,
      detail: 'Equipo, accesos y recursos',
      href: '/admin/ajustes',
      icon: Settings,
      span: 'md:col-span-4',
    },
  ];

  return (
    <AdminShell
      title="Inicio"
      subtitle={`Hola, ${user.name || user.username}. Desde aquí llegas a todo lo que administras.`}
    >
      {unavailable && (
        <p role="alert" className="rounded-xl border border-[#F0C4B8] bg-[#FDF1ED] px-4 py-3 text-sm text-[#9D2900]">
          No se pudieron cargar los datos del panel en este momento. Las secciones siguen disponibles.
        </p>
      )}

      <section aria-labelledby="admin-shortcuts" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="admin-shortcuts" className="font-gratitud-display text-lg font-bold text-[#20201D]">
              Accesos rápidos
            </h2>
            <p className="text-sm text-[#56554E]">Todo lo que puedes editar, en un solo lugar.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          {cards.map((card) => {
            const Icon = card.icon;
            const content = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.accent ? 'bg-[#FFF1E8] text-[#FF6100]' : 'bg-[#F3F2EE] text-[#0D3A52]'}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  {card.href && <ArrowRight className="h-4 w-4 text-[#8A857C] transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />}
                </div>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-[#444444]">{card.label}</p>
                  {card.value !== null && <p className="mt-1 font-data text-3xl font-bold text-[#20201D]">{card.value}</p>}
                  <p className="mt-1 text-xs text-[#56554E]">{card.detail}</p>
                </div>
              </>
            );
            return card.href ? (
              <Link
                key={card.label}
                href={card.href}
                className={`group rounded-xl border border-[#E4E2DC] bg-white p-5 transition-colors hover:border-[#FF6100] ${card.span}`}
              >
                {content}
              </Link>
            ) : (
              <div key={card.label} className={`rounded-xl border border-[#E4E2DC] bg-white p-5 ${card.span}`}>
                {content}
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="admin-actions" className="rounded-xl border border-[#E4E2DC] bg-white p-5">
        <h2 id="admin-actions" className="font-gratitud-display text-lg font-bold text-[#20201D]">
          Crear algo nuevo
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/admin/productos/nuevo" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FF6100] px-4 text-sm font-semibold text-white transition hover:brightness-90">
            <Plus className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />Nuevo producto
          </Link>
          <Link href="/admin/eventos" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E4E2DC] px-4 text-sm font-semibold text-[#0D3A52] transition hover:border-[#0D3A52]">
            <Plus className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />Nuevo evento
          </Link>
          <Link href="/admin/programas" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E4E2DC] px-4 text-sm font-semibold text-[#0D3A52] transition hover:border-[#0D3A52]">
            <Plus className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />Nuevo programa
          </Link>
          <Link href="/admin/copilot" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E4E2DC] px-4 text-sm font-semibold text-[#0D3A52] transition hover:border-[#0D3A52]">
            <Sparkles className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />Abrir Copilot
          </Link>
        </div>
      </section>

      <section aria-labelledby="admin-activity" className="rounded-xl border border-[#E4E2DC] bg-white p-5">
        <h2 id="admin-activity" className="font-gratitud-display text-lg font-bold text-[#20201D]">
          Actividad reciente
        </h2>
        {activity.length === 0 ? (
          <p className="mt-3 text-sm text-[#56554E]">Todavía no hay cambios registrados.</p>
        ) : (
          <ul className="mt-4 divide-y divide-[#E4E2DC]">
            {activity.map((item, index) => (
              <li key={`${item.created_at}-${index}`} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm">
                <p className="text-[#444444]">
                  <span className="font-semibold">{item.actor ?? 'Equipo'}</span>{' '}
                  {ACTION_LABELS[item.action] ?? item.action.replaceAll('.', ' ')}
                </p>
                <time className="text-xs text-[#8A857C]" dateTime={item.created_at}>
                  {new Intl.DateTimeFormat('es-CO', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                    timeZone: 'America/Bogota',
                  }).format(new Date(item.created_at))}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </AdminShell>
  );
}
