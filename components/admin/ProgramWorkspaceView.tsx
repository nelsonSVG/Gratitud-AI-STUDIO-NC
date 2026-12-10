'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Save, Trash2, Users } from 'lucide-react';
import type { ProgramDetail } from '@/lib/programs';
import type { ProgramModuleInput } from '@/lib/programs-validation';

const control = 'mt-1 min-h-11 w-full rounded-lg border border-[#E4E2DC] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#FF6100]';
const tabs = [
  ['resumen', 'Resumen'],
  ['contenido', 'Contenido'],
  ['inscritos', 'Inscritos'],
  ['interesados', 'Interesados'],
  ['resultados', 'Resultados'],
  ['ajustes', 'Ajustes'],
] as const;
type Tab = (typeof tabs)[number][0];

const money = (cents: number | string | null) => cents == null ? 'Sin definir' : new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Number(cents) / 100);

export function ProgramWorkspaceView({ program, canEdit }: { program: ProgramDetail; canEdit: boolean }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('resumen');
  const [modules, setModules] = useState<ProgramModuleInput[]>(program.modules);
  const [summary, setSummary] = useState(program.summary ?? '');
  const [modality, setModality] = useState(program.modality ?? '');
  const [schedule, setSchedule] = useState(program.schedule_label ?? '');
  const [duration, setDuration] = useState(program.duration_label ?? '');
  const [startDate, setStartDate] = useState(program.start_date ?? '');
  const [price, setPrice] = useState(program.price_cents == null ? '' : String(program.price_cents / 100));
  const [status, setStatus] = useState(program.status);
  const [phone, setPhone] = useState(program.settings?.contact_phone ?? '');
  const [note, setNote] = useState(program.settings?.enrollment_note ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  function updateModule(index: number, patch: Partial<ProgramModuleInput>) {
    setModules(current => current.map((item, position) => position === index ? { ...item, ...patch } : item));
  }
  function updateLesson(moduleIndex: number, lessonIndex: number, patch: Record<string, unknown>) {
    setModules(current => current.map((item, position) => position === moduleIndex
      ? { ...item, lessons: item.lessons.map((lesson, index) => index === lessonIndex ? { ...lesson, ...patch } : lesson) }
      : item));
  }

  async function save(extra?: { settings?: { contact_phone: string; enrollment_note: string } }) {
    setBusy(true); setError(''); setMessage('');
    try {
      const payload = {
        title: program.title, subtitle: program.subtitle, summary, modality,
        schedule_label: schedule, duration_label: duration, start_date: startDate || null,
        price_cents: price ? Math.round(Number(price) * 100) : null,
        status, modules, revision: program.revision,
        ...(extra?.settings ?? (program.slug !== 'magia-i' ? { settings: { contact_phone: phone, enrollment_note: note } } : {})),
      };
      const res = await fetch(`/api/admin/programs/${program.id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'No se pudo guardar.');
      setMessage('Cambios guardados.');
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo guardar.'); }
    finally { setBusy(false); }
  }

  async function addRecord(kind: 'enrollments' | 'interests', event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true); setError(''); setMessage('');
    try {
      const res = await fetch(`/api/admin/programs/${program.id}/${kind}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: form.get('full_name'), email: form.get('email'), phone: form.get('phone'),
          consent_note: form.get('consent_note') ?? '', consent: true, confirmed: true,
          request_id: crypto.randomUUID(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'No se pudo registrar.');
      event.currentTarget.reset();
      setMessage(kind === 'enrollments' ? 'Inscripción registrada.' : 'Interesado registrado.');
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo registrar.'); }
    finally { setBusy(false); }
  }

  return <div className="space-y-5">
    <Link href="/admin/programas" className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#0D3A52] transition hover:text-[#FF6100]">
      <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />Volver a programas
    </Link>

    <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-[#E4E2DC] bg-white p-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FF6100]">{program.slug}</p>
        <h1 className="font-gratitud-display text-2xl font-bold text-[#20201D]">{program.title}</h1>
        <p className="mt-1 text-sm text-[#56554E]">{program.modules_count} módulos · {program.status === 'published' ? 'Publicado' : program.status === 'draft' ? 'Borrador' : 'Archivado'}</p>
      </div>
      <div className="flex flex-wrap gap-2">{program.slug === 'magia-i' && <Link href="/admin/curso" className="inline-flex min-h-11 items-center rounded-lg border border-[#E4E2DC] px-4 text-sm font-semibold text-[#0D3A52]">Ver curso actual</Link>}</div>
    </div>

    <div className="flex flex-wrap gap-1 rounded-lg border border-[#E4E2DC] bg-white p-1" aria-label="Secciones del programa">
      {tabs.map(([id, label]) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => { setTab(id); setError(''); setMessage(''); }}
        className={`min-h-11 rounded-md px-4 text-sm font-semibold transition-colors ${tab === id ? 'bg-[#0D3A52] text-white' : 'text-[#444444] hover:bg-[#F3F2EE]'}`}>{label}</button>)}
    </div>

    {error && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {message && <p role="status" className="rounded-lg border border-[#BFD3DE] bg-[#EEF4F7] p-3 text-sm text-[#0D3A52]">{message}</p>}

    {tab === 'resumen' && <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[['Inscritos', program.metrics.enrollments], ['Interesados', program.metrics.interests], ['Pagos aprobados', program.metrics.approved_payments], ['Ingresos', money(program.metrics.revenue_cents)]].map(([label, value]) =>
        <div key={String(label)} className="rounded-xl border border-[#E4E2DC] bg-white p-5"><p className="text-xs text-[#56554E]">{label}</p><p className="mt-2 font-data text-2xl font-bold text-[#20201D]">{value}</p></div>)}
      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5 sm:col-span-2 lg:col-span-4">
        <h2 className="text-sm font-semibold text-[#20201D]">Descripción actual</h2>
        <p className="mt-2 text-sm text-[#56554E]">{program.summary || 'Sin descripción.'}</p>
        <p className="mt-3 text-xs text-[#8A857C]">{program.modality} · {program.schedule_label || 'Horario por definir'} · {program.duration_label || 'Duración por definir'}</p>
      </div>
    </section>}

    {tab === 'contenido' && <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E2DC] bg-white p-5">
        <div><h2 className="text-lg font-semibold text-[#20201D]">Contenido del programa</h2><p className="text-sm text-[#56554E]">Módulos y lecciones visibles en la ficha del curso.</p></div>
        {canEdit && <button type="button" onClick={() => setModules(current => [...current, { title: '', summary: '', focus: '', activity: '', goal: '', safety_note: '', lessons: [] }])} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#0D3A52] px-4 text-sm font-semibold text-[#0D3A52]"><Plus className="h-4 w-4" strokeWidth={1.5} />Añadir módulo</button>}
      </div>
      {modules.map((module, index) => <article key={index} className="space-y-4 rounded-xl border border-[#E4E2DC] bg-white p-5">
        <div className="flex items-center justify-between gap-3"><h3 className="text-sm font-semibold text-[#FF6100]">Módulo {index + 1}</h3>{canEdit && modules.length > 1 && <button type="button" aria-label={`Eliminar módulo ${index + 1}`} onClick={() => setModules(current => current.filter((_, position) => position !== index))} className="text-sm text-red-800"><Trash2 className="h-4 w-4" strokeWidth={1.5} /></button>}</div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">Título<input value={module.title} onChange={event => updateModule(index, { title: event.target.value })} className={control} /></label>
          <label className="text-sm font-semibold">Enfoque<input value={module.focus} onChange={event => updateModule(index, { focus: event.target.value })} className={control} /></label>
          <label className="text-sm font-semibold sm:col-span-2">Resumen<textarea rows={2} value={module.summary} onChange={event => updateModule(index, { summary: event.target.value })} className={control} /></label>
          <label className="text-sm font-semibold">Actividad<input value={module.activity} onChange={event => updateModule(index, { activity: event.target.value })} className={control} /></label>
          <label className="text-sm font-semibold">Objetivo<input value={module.goal} onChange={event => updateModule(index, { goal: event.target.value })} className={control} /></label>
        </div>
        <div className="space-y-3 border-t border-[#E4E2DC] pt-4">
          <div className="flex items-center justify-between"><p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#56554E]">Lecciones</p>{canEdit && <button type="button" onClick={() => updateModule(index, { lessons: [...module.lessons, { title: '', content: '', video_url: '', duration_label: '', is_free: false }] })} className="text-sm font-semibold text-[#0D3A52]">Añadir lección</button>}</div>
          {module.lessons.map((lesson, lessonIndex) => <div key={lessonIndex} className="grid gap-3 rounded-lg bg-[#F8F7F2] p-3 sm:grid-cols-2">
            <label className="text-sm">Título<input value={lesson.title} onChange={event => updateLesson(index, lessonIndex, { title: event.target.value })} className={control} /></label>
            <label className="text-sm">Duración<input value={lesson.duration_label} onChange={event => updateLesson(index, lessonIndex, { duration_label: event.target.value })} className={control} /></label>
            <label className="text-sm sm:col-span-2">Video HTTPS<input value={lesson.video_url} onChange={event => updateLesson(index, lessonIndex, { video_url: event.target.value })} className={control} /></label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={lesson.is_free} onChange={event => updateLesson(index, lessonIndex, { is_free: event.target.checked })} />Lección gratuita</label>
            <button type="button" onClick={() => updateModule(index, { lessons: module.lessons.filter((_, position) => position !== lessonIndex) })} className="text-left text-sm text-red-800">Eliminar lección</button>
          </div>)}
        </div>
      </article>)}
      {canEdit && <button type="button" disabled={busy} onClick={() => save()} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FF6100] px-5 text-sm font-semibold text-white disabled:opacity-50"><Save className="h-4 w-4" strokeWidth={1.6} />{busy ? 'Guardando...' : 'Guardar contenido'}</button>}
    </section>}

    {tab === 'inscritos' && <section className="space-y-4">
      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5"><h2 className="text-lg font-semibold text-[#20201D]">Inscritos</h2><p className="text-sm text-[#56554E]">Registro manual de personas inscritas en este programa.</p></div>
      {program.slug !== 'magia-i' && canEdit && <form onSubmit={event => addRecord('enrollments', event)} className="grid gap-3 rounded-xl border border-[#E4E2DC] bg-white p-5 sm:grid-cols-4">
        <label className="text-sm font-semibold">Nombre<input required name="full_name" className={control} /></label>
        <label className="text-sm font-semibold">Correo<input type="email" name="email" className={control} /></label>
        <label className="text-sm font-semibold">Teléfono<input name="phone" className={control} /></label>
        <button disabled={busy} className="mt-6 min-h-11 rounded-lg bg-[#0D3A52] px-4 text-sm font-semibold text-white disabled:opacity-50">Registrar</button>
      </form>}
      {program.slug === 'magia-i' && <p className="rounded-lg border border-[#E4E2DC] bg-white p-4 text-sm text-[#56554E]">Magia I conserva su flujo histórico de inscripción y pagos.</p>}
      <div className="overflow-x-auto rounded-xl border border-[#E4E2DC] bg-white">
        <table className="w-full text-left text-sm"><thead className="bg-[#F8F7F2] text-xs uppercase text-[#56554E]"><tr><th className="p-4">Nombre</th><th className="p-4">Contacto</th><th className="p-4">Origen</th><th className="p-4">Estado</th></tr></thead><tbody className="divide-y divide-[#E4E2DC]">{program.enrollments.map(row => <tr key={row.id}><td className="p-4">{row.full_name || 'Sin nombre'}</td><td className="p-4">{row.email || row.phone || 'Sin contacto'}</td><td className="p-4">{row.source}</td><td className="p-4">{row.status}</td></tr>)}</tbody></table>
        {!program.enrollments.length && <p className="p-6 text-center text-sm text-[#56554E]">Todavía no hay inscritos.</p>}
      </div>
    </section>}

    {tab === 'interesados' && <section className="space-y-4">
      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5"><h2 className="text-lg font-semibold text-[#20201D]">Interesados</h2><p className="text-sm text-[#56554E]">Personas que autorizaron ser contactadas sobre este programa.</p></div>
      {canEdit && <form onSubmit={event => addRecord('interests', event)} className="grid gap-3 rounded-xl border border-[#E4E2DC] bg-white p-5 sm:grid-cols-5">
        <label className="text-sm font-semibold">Nombre<input required name="full_name" className={control} /></label>
        <label className="text-sm font-semibold">Correo<input type="email" name="email" className={control} /></label>
        <label className="text-sm font-semibold">Teléfono<input name="phone" className={control} /></label>
        <label className="text-sm font-semibold">Autorización<input required name="consent_note" placeholder="Ej. autorizó contacto por WhatsApp" className={control} /></label>
        <button disabled={busy} className="mt-6 min-h-11 rounded-lg bg-[#0D3A52] px-4 text-sm font-semibold text-white disabled:opacity-50">Registrar</button>
      </form>}
      <div className="overflow-x-auto rounded-xl border border-[#E4E2DC] bg-white"><table className="w-full text-left text-sm"><thead className="bg-[#F8F7F2] text-xs uppercase text-[#56554E]"><tr><th className="p-4">Nombre</th><th className="p-4">Contacto</th><th className="p-4">Autorización</th></tr></thead><tbody className="divide-y divide-[#E4E2DC]">{program.interests.map(row => <tr key={row.id}><td className="p-4">{row.full_name}</td><td className="p-4">{row.email || row.phone || 'Sin contacto'}</td><td className="p-4">{row.consent_note}</td></tr>)}</tbody></table>{!program.interests.length && <p className="p-6 text-center text-sm text-[#56554E]">Todavía no hay interesados.</p>}</div>
    </section>}

    {tab === 'resultados' && <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[['Inscritos', program.metrics.enrollments], ['Interesados', program.metrics.interests], ['Eventos registrados', program.metrics.events], ['Pagos aprobados', program.metrics.approved_payments]].map(([label, value]) => <div key={String(label)} className="rounded-xl border border-[#E4E2DC] bg-white p-5"><p className="text-xs text-[#56554E]">{label}</p><p className="mt-2 font-data text-2xl font-bold">{value}</p></div>)}
      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5 sm:col-span-2 lg:col-span-4"><p className="text-xs text-[#56554E]">Ingresos aprobados</p><p className="mt-2 font-data text-3xl font-bold">{money(program.metrics.revenue_cents)}</p></div>
    </section>}

    {tab === 'ajustes' && <section className="space-y-4">
      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5 sm:p-6"><h2 className="text-lg font-semibold text-[#20201D]">Ajustes del programa</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">Estado<select value={status} onChange={event => setStatus(event.target.value as 'draft' | 'published' | 'archived')} className={control}><option value="draft">Borrador</option><option value="published">Publicado</option><option value="archived">Archivado</option></select></label>
          <label className="text-sm font-semibold">Precio (COP)<input type="number" min="0" value={price} onChange={event => setPrice(event.target.value)} className={control} /></label>
          <label className="text-sm font-semibold">Fecha de inicio<input type="date" value={startDate} onChange={event => setStartDate(event.target.value)} className={control} /></label>
          <label className="text-sm font-semibold">Horario<input value={schedule} onChange={event => setSchedule(event.target.value)} className={control} /></label>
          <label className="text-sm font-semibold">Duración<input value={duration} onChange={event => setDuration(event.target.value)} className={control} /></label>
          <label className="text-sm font-semibold">Modalidad<input value={modality} onChange={event => setModality(event.target.value)} className={control} /></label>
          {program.slug !== 'magia-i' && <><label className="text-sm font-semibold">Teléfono de contacto<input value={phone} onChange={event => setPhone(event.target.value)} className={control} /></label><label className="text-sm font-semibold">Nota de inscripción<input value={note} onChange={event => setNote(event.target.value)} className={control} /></label></>}
          <label className="text-sm font-semibold sm:col-span-2">Descripción<textarea rows={4} value={summary} onChange={event => setSummary(event.target.value)} className={control} /></label>
        </div>
        {canEdit && <button type="button" disabled={busy} onClick={() => save({ settings: { contact_phone: phone, enrollment_note: note } })} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FF6100] px-5 text-sm font-semibold text-white disabled:opacity-50"><Save className="h-4 w-4" strokeWidth={1.6} />{busy ? 'Guardando...' : 'Guardar ajustes'}</button>}
      </div>
      {program.slug === 'magia-i' && <p className="rounded-lg border border-[#E4E2DC] bg-white p-4 text-sm text-[#56554E]">Magia I conserva precios y fechas en su configuración histórica. Los cambios de aquí no alteran el cobro actual.</p>}
    </section>}
  </div>;
}
