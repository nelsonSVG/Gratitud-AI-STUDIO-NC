'use client';

import React, { useEffect, useState, type FormEvent } from 'react';
import { Plus, Save, Image as ImageIcon } from 'lucide-react';
import type { EventRecord } from '@/lib/events';
import {
  bogotaLocalToISO, isoToBogotaLocal, type EventInput, type EventStatus,
} from '@/lib/event-validation';

const statusLabels: Record<EventStatus, string> = {
  por_confirmar: 'Por confirmar', confirmado: 'Confirmado', proximamente: 'Próximamente',
  agotado: 'Agotado', cancelado: 'Cancelado',
};
const control = 'min-h-11 w-full rounded-lg border border-[var(--admin-border)] bg-white px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-gray)] disabled:opacity-60';
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--admin-border)] px-4 py-2 text-sm font-semibold transition-colors hover:bg-[var(--color-canvas)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-gray)] disabled:cursor-wait disabled:opacity-50';
type Media = { id: string; url: string; alt: string; mime_type: string; kind: string };
const blank = (): EventInput => ({
  title: '', slug: '', brand: 'gratitud', subtitle: '', description: '', starts_at: null, ends_at: null,
  time_label: '', organizer_label: '', venue_label: '', venue_status: 'por_confirmar', price_label: '',
  capacity_label: '', status: 'por_confirmar', media_id: null, image_fit: 'contain',
  conditions_note: '', cta_label: '', whatsapp_context: '', is_published: false,
  show_gratitud: true, show_almas: false,
});
function editable(event?: EventRecord): EventInput {
  if (!event) return blank();
  const input = blank();
  for (const key of Object.keys(input) as (keyof EventInput)[]) {
    Object.assign(input, { [key]: event[key] });
  }
  return input;
}

export function EventsAdminView({ events: initial, canEdit }: { events: EventRecord[]; canEdit: boolean }) {
  const [events, setEvents] = useState(initial);
  const [selected, setSelected] = useState<string | null>(initial[0]?.id ?? null);
  const [dirty, setDirty] = useState(false);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const active = events.find(event => event.id === selected);
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => { if (dirty) { event.preventDefault(); event.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  function choose(id: string | null) {
    if (dirty && !window.confirm('Hay cambios sin guardar. ¿Quieres descartarlos?')) return;
    setDirty(false); setMessage(''); setSelected(id);
  }
  return <section className="space-y-5 text-[var(--brand-gray)]">
    <p className="max-w-prose text-sm">La marca organizadora y los sitios donde se muestra cada evento se eligen por separado. No se realizan cobros ni reservas desde este editor.</p>
    {!canEdit && <p className="font-semibold">Solo lectura. Propietario y administrador pueden editar.</p>}
    <p role="status" aria-live="polite" className="text-sm">{message}</p>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(15rem,1fr)_minmax(0,2.5fr)]">
      <aside className="space-y-4">
        {canEdit && <button type="button" className={button} onClick={() => choose(null)}>
          <Plus size={16} strokeWidth={2} aria-hidden="true" />Nuevo evento
        </button>}
        <label className="block space-y-2 text-sm">Buscar eventos
          <input className={control} value={search} onChange={event => setSearch(event.target.value)} />
        </label>
        <ul className="divide-y divide-[var(--admin-border)] overflow-hidden rounded-xl border border-[var(--admin-border)] bg-white">
          {events.filter(event => `${event.title} ${event.slug}`.toLowerCase().includes(search.toLowerCase())).map(event =>
            <li key={event.id}><button type="button" aria-pressed={selected === event.id}
              className={`w-full px-4 py-4 text-left transition-colors hover:bg-[var(--color-canvas)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${selected === event.id ? 'bg-[var(--color-canvas)]' : ''}`}
              onClick={() => choose(event.id)}>
              <span className="block font-semibold">{event.title}</span>
              <span className="mt-1 block text-xs">{event.is_published ? 'Publicado' : 'Borrador'} · {statusLabels[event.status]}</span>
              <span className="mt-1 block text-xs">{event.show_gratitud ? 'Gratitud' : ''}{event.show_gratitud && event.show_almas ? ' · ' : ''}{event.show_almas ? 'Almas' : ''}</span>
            </button></li>)}
        </ul>
        {!events.length && <p className="text-sm">No hay eventos. Crea el primero como borrador.</p>}
      </aside>
      {canEdit ? <EventEditor key={selected ?? 'new'} event={active} onDirty={setDirty}
        onSaved={saved => {
          setEvents(previous => previous.some(event => event.id === saved.id)
            ? previous.map(event => event.id === saved.id ? saved : event) : [...previous, saved]);
          setSelected(saved.id); setDirty(false);
          setMessage(saved.is_published ? 'Evento publicado. Cambios guardados.' : 'Borrador guardado. No se muestra en los sitios.');
        }} /> : <div className="space-y-3">
          {active ? <><h2 className="text-2xl font-semibold">{active.title}</h2><p>{active.description}</p>
            <p>{isoToBogotaLocal(active.starts_at).replace('T', ' ') || 'Fecha por confirmar'} (America/Bogota)</p>
            <p>{active.venue_label}</p><p>{active.price_label}</p><p>{active.conditions_note}</p></>
            : <p>Selecciona un evento para consultar sus datos.</p>}
        </div>}
    </div>
  </section>;
}

function EventEditor({ event, onDirty, onSaved }: {
  event?: EventRecord; onDirty: (dirty: boolean) => void; onSaved: (event: EventRecord) => void;
}) {
  const [form, setForm] = useState<EventInput>(() => editable(event));
  const [start, setStart] = useState(() => isoToBogotaLocal(event?.starts_at ?? null));
  const [end, setEnd] = useState(() => isoToBogotaLocal(event?.ends_at ?? null));
  const [image, setImage] = useState(event?.image_url ?? '');
  const [imageAlt, setImageAlt] = useState(event?.image_alt ?? '');
  const [media, setMedia] = useState<Media[] | null>(null);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [mediaError, setMediaError] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  function update<K extends keyof EventInput>(key: K, value: EventInput[K]) {
    setForm(previous => ({ ...previous, [key]: value })); onDirty(true);
  }
  async function loadMedia() {
    setMediaLoading(true); setMediaError('');
    try {
      const response = await fetch('/api/admin/media', { cache: 'no-store' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'No se pudo cargar la biblioteca.');
      setMedia((data.media as Media[]).filter(asset => asset.kind === 'image' && /^image\/(jpeg|png|webp|avif)$/.test(asset.mime_type)));
    } catch { setMediaError('No se pudo cargar la biblioteca. Vuelve a intentarlo.'); }
    finally { setMediaLoading(false); }
  }
  async function save(submit: FormEvent<HTMLFormElement>) {
    submit.preventDefault(); if (busy) return;
    setBusy(true); setError('');
    try {
      const intent = ((submit.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
      const payload: EventInput = {
        ...form, starts_at: start ? bogotaLocalToISO(start) : null,
        ends_at: end ? bogotaLocalToISO(end) : null,
        is_published: intent === 'publish' ? true : intent === 'draft' ? false : form.is_published,
      };
      if (event) delete payload.slug;
      const response = await fetch(event ? `/api/admin/events/${event.id}` : '/api/admin/events', {
        method: event ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'No se pudo guardar.');
      setForm(editable(data.event)); onSaved(data.event);
    } catch (failure) { setError(failure instanceof Error ? failure.message : 'No se pudo guardar. Intenta de nuevo.'); }
    finally { setBusy(false); }
  }
  function text(key: keyof EventInput, label: string, multiline = false) {
    return <label className={`block space-y-2 text-sm ${multiline ? 'sm:col-span-2' : ''}`}>
      <span>{label}</span>{multiline
        ? <textarea rows={4} className={control} value={String(form[key] ?? '')} onChange={e => update(key, e.target.value as never)} maxLength={10000} />
        : <input className={control} value={String(form[key] ?? '')} onChange={e => update(key, e.target.value as never)}
          required={key === 'title' || key === 'slug'} maxLength={key === 'slug' ? 120 : 500} readOnly={key === 'slug' && Boolean(event)} />}
    </label>;
  }
  return <form onSubmit={save} className="space-y-7 rounded-xl border border-[var(--admin-border)] bg-white p-5 sm:p-7" aria-busy={busy}>
    <h2 className="text-2xl font-semibold tracking-tight">{event ? 'Editar evento' : 'Nuevo evento'}</h2>
    <fieldset disabled={busy} className="grid gap-5 sm:grid-cols-2">
      <legend className="mb-4 text-lg font-semibold">Información</legend>
      {text('title', 'Título')}{text('slug', event ? 'Slug (no se puede cambiar)' : 'Slug (minúsculas y guiones)')}
      {text('subtitle', 'Subtítulo')}
      <label className="block space-y-2 text-sm"><span>Marca organizadora</span>
        <select className={control} value={form.brand} onChange={e => update('brand', e.target.value as 'gratitud' | 'almas')}>
          <option value="gratitud">Gratitud Coffee</option><option value="almas">Almas en Gratitud</option>
        </select></label>
      {text('organizer_label', 'Nombre del organizador')}{text('description', 'Descripción', true)}
    </fieldset>
    <fieldset disabled={busy} className="grid gap-5 sm:grid-cols-2">
      <legend className="mb-4 text-lg font-semibold">Fecha y lugar</legend>
      <p className="text-sm sm:col-span-2">Hora de Colombia: America/Bogota (UTC-05:00). Para publicar se requiere fecha de inicio.</p>
      <label className="block space-y-2 text-sm"><span>Inicio</span><input className={control} type="datetime-local"
        value={start} onChange={e => { setStart(e.target.value); onDirty(true); }} /></label>
      <label className="block space-y-2 text-sm"><span>Fin (opcional)</span><input className={control} type="datetime-local"
        value={end} onChange={e => { setEnd(e.target.value); onDirty(true); }} /></label>
      {text('time_label', 'Nota del horario (opcional)')}{text('venue_label', 'Lugar')}
      <label className="block space-y-2 text-sm"><span>Confirmación del lugar</span>
        <select className={control} value={form.venue_status} onChange={e => update('venue_status', e.target.value as 'por_confirmar' | 'confirmado')}>
          <option value="por_confirmar">Por confirmar</option><option value="confirmado">Confirmado</option>
        </select></label>
      <label className="block space-y-2 text-sm"><span>Estado del evento</span>
        <select className={control} value={form.status} onChange={e => update('status', e.target.value as EventStatus)}>
          {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select></label>
      {text('price_label', 'Precio (texto, sin cobro)')}{text('capacity_label', 'Cupos (texto, sin reservas)')}
      {text('conditions_note', 'Condiciones y notas', true)}
      {text('cta_label', 'Texto del botón de consulta')}{text('whatsapp_context', 'Contexto de consulta por WhatsApp')}
    </fieldset>
    <fieldset disabled={busy} className="space-y-4">
      <legend className="mb-4 text-lg font-semibold">Afiche</legend>
      {image && <img src={image} alt={imageAlt || form.title || 'Afiche del evento'}
        className={`max-h-96 w-full rounded-lg bg-[var(--color-canvas)] ${form.image_fit === 'cover' ? 'object-cover' : 'object-contain'}`} />}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={button} onClick={loadMedia} disabled={mediaLoading}>
          <ImageIcon size={16} strokeWidth={2} aria-hidden="true" />{mediaLoading ? 'Cargando biblioteca...' : 'Biblioteca'}
        </button>
        <a className={`${button} underline-offset-4`} href="/admin/medios" target="_blank" rel="noopener noreferrer">Subir imagen (otra pestaña)</a>
        {image && <button type="button" className={button} onClick={() => { update('media_id', null); setImage(''); }}>Quitar afiche</button>}
      </div>
      {mediaError && <p role="alert" className="text-sm">{mediaError}</p>}
      {media && <div className="grid max-h-80 grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3">
        {media.length === 0 && <p className="col-span-full text-sm">No hay imágenes compatibles. Sube una y vuelve a abrir la biblioteca.</p>}
        {media.map(asset => <button key={asset.id} type="button" aria-pressed={form.media_id === asset.id}
          className={`${button} flex-col text-left`} onClick={() => { update('media_id', asset.id); setImage(asset.url); setImageAlt(asset.alt); }}>
          <img src={asset.url} alt="" className="h-24 w-full object-contain" loading="lazy" />
          <span className="w-full break-words text-xs">{asset.alt || 'Imagen sin descripción'}</span>
        </button>)}
      </div>}
      <label className="block max-w-sm space-y-2 text-sm"><span>Ajuste de imagen</span>
        <select className={control} value={form.image_fit} onChange={e => update('image_fit', e.target.value as 'contain' | 'cover')}>
          <option value="contain">Completa (recomendado para afiches)</option><option value="cover">Recortar al marco</option>
        </select></label>
      <p className="text-sm">Galería pendiente. Este editor guarda un afiche por evento.</p>
    </fieldset>
    <fieldset disabled={busy} className="space-y-3">
      <legend className="mb-3 text-lg font-semibold">Sitios donde se mostrará</legend>
      {(['gratitud', 'almas'] as const).map(brand => <label key={brand} className="flex min-h-11 items-center gap-3 text-sm">
        <input type="checkbox" checked={form[`show_${brand}`]} className="h-5 w-5 accent-[var(--brand-gray)]"
          onChange={e => update(`show_${brand}`, e.target.checked)} />Mostrar en {brand === 'gratitud' ? 'Gratitud' : 'Almas'}
      </label>)}
      <p className="text-sm">Elegir un sitio no publica el borrador. La publicación se confirma con el botón Publicar.</p>
    </fieldset>
    {error && <p role="alert" className="text-sm font-semibold">{error}</p>}
    <div className="flex flex-wrap gap-3 border-t border-[var(--admin-border)] pt-5">
      <button type="submit" value="save" disabled={busy} className={button}>
        <Save size={16} strokeWidth={2} aria-hidden="true" />{busy ? 'Guardando...' : form.is_published ? 'Guardar cambios publicados' : 'Guardar borrador'}
      </button>
      {form.is_published
        ? <button type="submit" value="draft" disabled={busy} className={button}>Retirar de los sitios</button>
        : <button type="submit" value="publish" disabled={busy}
          className={`${button} bg-[var(--brand-gray)] text-white hover:brightness-90`}>Publicar</button>}
    </div>
  </form>;
}
