'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, GraduationCap, Plus, X } from 'lucide-react';

export interface ProgramCard {
  id: string;
  slug: string;
  title: string;
  status: string;
  modules_count: number;
}

const control = 'mt-1 min-h-11 w-full rounded-lg border border-[#E4E2DC] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#FF6100]';
const statusLabel: Record<string, string> = { draft: 'Borrador', published: 'Publicado', archived: 'Archivado' };

function slugify(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function ProgramsAdminView({ programs, canEdit }: { programs: ProgramCard[]; canEdit: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [summary, setSummary] = useState('');
  const [modality, setModality] = useState('Online en vivo');
  const [schedule, setSchedule] = useState('');
  const [duration, setDuration] = useState('');
  const [startDate, setStartDate] = useState('');
  const [price, setPrice] = useState('');
  const [modulesText, setModulesText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function create(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true); setError(''); setMessage('');
    try {
      const modules = modulesText.split('\n').map(line => line.trim()).filter(Boolean).map(moduleTitle => ({
        title: moduleTitle, summary: '', focus: '', activity: '', goal: '', safety_note: '', lessons: [],
      }));
      const res = await fetch('/api/admin/programs', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug, title, subtitle: '', summary, modality, schedule_label: schedule,
          duration_label: duration, start_date: startDate || null,
          price_cents: price ? Math.round(Number(price) * 100) : null,
          status: 'draft', modules,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'No se pudo crear el programa.');
      setMessage('Programa creado como borrador.');
      setOpen(false); setTitle(''); setSlug(''); setSummary(''); setSchedule(''); setDuration(''); setStartDate(''); setPrice(''); setModulesText('');
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo crear el programa.'); }
    finally { setBusy(false); }
  }

  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E2DC] bg-white p-5">
      <div>
        <h2 className="font-gratitud-display text-lg font-bold text-[#20201D]">Programas de Almas</h2>
        <p className="mt-1 text-sm text-[#56554E]">Cursos y entrenamientos. Se crean como borrador y se publican cuando estén listos.</p>
      </div>
      {canEdit && <button type="button" onClick={() => setOpen(value => !value)} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FF6100] px-4 text-sm font-semibold text-white transition hover:brightness-90">
        {open ? <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" /> : <Plus className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />}
        {open ? 'Cerrar' : 'Nuevo programa'}
      </button>}
    </div>

    {error && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {message && <p role="status" className="rounded-lg border border-[#BFD3DE] bg-[#EEF4F7] p-3 text-sm text-[#0D3A52]">{message}</p>}

    {open && canEdit && <form onSubmit={create} className="space-y-5 rounded-xl border border-[#E4E2DC] bg-white p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">Título<input required value={title} onChange={event => { setTitle(event.target.value); if (!slug) setSlug(slugify(event.target.value)); }} className={control} /></label>
        <label className="text-sm font-semibold">Enlace<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={slug} onChange={event => setSlug(event.target.value)} className={control} /><span className="mt-1 block text-xs font-normal">Minúsculas y guiones. No se cambia después.</span></label>
        <label className="text-sm font-semibold sm:col-span-2">Descripción<textarea value={summary} onChange={event => setSummary(event.target.value)} rows={3} className={control} /></label>
        <label className="text-sm font-semibold">Modalidad<input value={modality} onChange={event => setModality(event.target.value)} className={control} /></label>
        <label className="text-sm font-semibold">Fecha de inicio<input type="date" value={startDate} onChange={event => setStartDate(event.target.value)} className={control} /></label>
        <label className="text-sm font-semibold">Horario<input value={schedule} onChange={event => setSchedule(event.target.value)} placeholder="Ej. martes 7:30 p. m." className={control} /></label>
        <label className="text-sm font-semibold">Duración<input value={duration} onChange={event => setDuration(event.target.value)} placeholder="Ej. 8 semanas" className={control} /></label>
        <label className="text-sm font-semibold">Precio (COP)<input type="number" min="0" step="1" value={price} onChange={event => setPrice(event.target.value)} className={control} /></label>
        <label className="text-sm font-semibold sm:col-span-2">Módulos, uno por línea<textarea value={modulesText} onChange={event => setModulesText(event.target.value)} rows={5} placeholder={'Fundamentos\nDefensa\nApertura de caminos'} className={control} /></label>
      </div>
      <button disabled={busy} className="min-h-11 rounded-lg bg-[#FF6100] px-5 text-sm font-semibold text-white transition hover:brightness-90 disabled:opacity-50">{busy ? 'Creando...' : 'Crear programa'}</button>
    </form>}

    <ul className="grid gap-4 md:grid-cols-2">
      {programs.map(program => <li key={program.id} className="rounded-xl border border-[#E4E2DC] bg-white p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F3F2EE] text-[#0D3A52]"><GraduationCap className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /></span>
          <span className="rounded-full bg-[#F3F2EE] px-3 py-1 text-[11px] font-semibold text-[#56554E]">{statusLabel[program.status] ?? program.status}</span>
        </div>
        <h3 className="mt-4 text-lg font-semibold text-[#20201D]">{program.title}</h3>
        <p className="mt-1 text-xs text-[#56554E]">{program.modules_count} módulo(s) · {program.slug}</p>
        <Link href={`/admin/programas/${program.id}`} className="mt-4 inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#0D3A52] transition hover:text-[#FF6100]">Abrir programa <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" /></Link>
        {program.slug === 'magia-i' && <Link href="/admin/curso" className="ml-4 inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#56554E] transition hover:text-[#FF6100]">Ver curso actual</Link>}
      </li>)}
      {!programs.length && <li className="rounded-xl border border-dashed border-[#D8D3C8] bg-white p-8 text-center text-sm text-[#56554E] md:col-span-2">Todavía no hay programas. Crea el primero.</li>}
    </ul>
  </div>;
}
