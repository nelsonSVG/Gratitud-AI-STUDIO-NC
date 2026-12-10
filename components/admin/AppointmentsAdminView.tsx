'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  Ban,
  CalendarClock,
  CalendarDays,
  Check,
  Clock,
  ExternalLink,
  Info,
  Loader2,
  MessageCircle,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import {
  APPOINTMENT_ORIENTATIVE_NOTE,
  type AppointmentRequestRecord,
  type AvailabilityBlock,
  type AvailabilityWindow,
  type SessionOffering,
} from '@/lib/appointments';

type Snapshot = {
  services: SessionOffering[];
  windows: AvailabilityWindow[];
  blocks: AvailabilityBlock[];
  requests: AppointmentRequestRecord[];
};
type Tab = 'servicios' | 'disponibilidad' | 'citas';

const TIMEZONE = 'America/Bogota';
const WEEKDAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const control = 'mt-1 min-h-11 w-full rounded-lg border border-[#E4E2DC] bg-white px-3 text-sm transition-colors focus:border-[#FF6100] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#444444] disabled:opacity-60';
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#E4E2DC] px-4 text-sm font-semibold transition-colors hover:bg-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#444444] disabled:cursor-wait disabled:opacity-50';
const primary = `${button} border-[#0D3A52] bg-[#0D3A52] text-white hover:bg-[#0A2D40]`;
const danger = `${button} text-[#9D2900] hover:bg-[#FFF1E8]`;

const money = (cents: number | null) => cents === null
  ? 'Por consulta'
  : new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(cents / 100);
const priceFromCents = (cents: number | null) => cents === null ? '' : String(cents / 100);
const timeLabel = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
const toMinutes = (value: string) => {
  const [hour, minute] = value.split(':').map(Number);
  return hour * 60 + minute;
};
const formatBogota = (iso: string, options: Intl.DateTimeFormatOptions) => {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return 'Fecha por confirmar';
  return new Intl.DateTimeFormat('es-CO', { timeZone: TIMEZONE, ...options }).format(date);
};
const customerWhatsApp = (phone: string, message: string) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

function priceToCents(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const amount = Number(trimmed);
  if (!Number.isFinite(amount) || amount < 0) throw new Error('El precio debe ser un número mayor o igual a cero.');
  return Math.round(amount * 100);
}

type ServiceForm = {
  slug: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  modality: string;
  sortOrder: string;
  isPublished: boolean;
  bookingUrl: string;
};

const blankService = (): ServiceForm => ({
  slug: '',
  name: '',
  description: '',
  duration: '60',
  price: '',
  modality: '',
  sortOrder: '0',
  isPublished: false,
  bookingUrl: '',
});

function formFromService(service: SessionOffering): ServiceForm {
  return {
    slug: service.slug,
    name: service.name,
    description: service.description,
    duration: String(service.duration_min),
    price: priceFromCents(service.price_cents),
    modality: service.modality,
    sortOrder: String(service.sort_order),
    isPublished: service.is_published,
    bookingUrl: service.external_booking_url ?? '',
  };
}

export function AppointmentsAdminView({
  initialTab = 'servicios',
  canEdit = true,
}: {
  initialTab?: Tab;
  canEdit?: boolean;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [data, setData] = useState<Snapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<ServiceForm>(blankService);
  const [weekday, setWeekday] = useState('1');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('13:00');
  const [blockStart, setBlockStart] = useState('');
  const [blockEnd, setBlockEnd] = useState('');
  const [blockNote, setBlockNote] = useState('');

  async function load() {
    try {
      const response = await fetch('/api/admin/appointments', { cache: 'no-store' });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? 'No se pudo cargar la agenda.');
      setData(body as Snapshot);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'No se pudo cargar la agenda.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // La carga es asíncrona; el estado se actualiza después de la petición.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, []);

  async function call(url: string, method: string, body?: unknown) {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const response = await fetch(url, {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      const value = await response.json();
      if (!response.ok) throw new Error(value.error ?? 'No se pudo completar.');
      await load();
      setNotice('Cambios guardados.');
      return value as Record<string, unknown>;
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'No se pudo completar.');
      return null;
    } finally {
      setBusy(false);
    }
  }

  function updateService<K extends keyof ServiceForm>(key: K, value: ServiceForm[K]) {
    setServiceForm(previous => ({ ...previous, [key]: value }));
  }

  function startNewService() {
    setEditingId(null);
    setServiceForm(blankService());
    setError('');
    setNotice('');
  }

  function startEditService(service: SessionOffering) {
    setEditingId(service.id);
    setServiceForm(formFromService(service));
    setError('');
    setNotice('');
  }

  async function submitService(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    try {
      const duration = Number(serviceForm.duration);
      const sortOrder = Number(serviceForm.sortOrder);
      if (!Number.isInteger(duration) || duration < 15 || duration > 480) {
        throw new Error('La duración debe estar entre 15 y 480 minutos.');
      }
      if (!Number.isInteger(sortOrder)) throw new Error('El orden debe ser un número entero.');
      const payload = {
        ...(editingId ? {} : { slug: serviceForm.slug }),
        name: serviceForm.name,
        description: serviceForm.description,
        duration_min: duration,
        price_cents: priceToCents(serviceForm.price),
        modality: serviceForm.modality,
        is_published: serviceForm.isPublished,
        sort_order: sortOrder,
        external_booking_url: serviceForm.bookingUrl.trim() || null,
      };
      const result = await call(
        editingId ? `/api/admin/appointments/services/${editingId}` : '/api/admin/appointments/services',
        editingId ? 'PATCH' : 'POST',
        payload,
      );
      if (result) {
        setEditingId(null);
        setServiceForm(blankService());
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'No se pudo guardar la sesión.');
    }
  }

  async function toggleService(service: SessionOffering) {
    const nextPublished = !service.is_published;
    const result = await call(`/api/admin/appointments/services/${service.id}`, 'PATCH', { is_published: nextPublished });
    if (result && editingId === service.id) {
      setServiceForm(previous => ({ ...previous, isPublished: nextPublished }));
    }
  }

  async function removeWindow(slotWindow: AvailabilityWindow) {
    if (!window.confirm('¿Eliminar esta ventana semanal?')) return;
    await call(`/api/admin/appointments/windows/${slotWindow.id}`, 'DELETE');
  }

  async function removeBlock(block: AvailabilityBlock) {
    if (!window.confirm('¿Eliminar este bloqueo?')) return;
    await call(`/api/admin/appointments/blocks/${block.id}`, 'DELETE');
  }

  if (loading) {
    return <p role="status" className="rounded-xl border border-[#E4E2DC] bg-white p-6 text-sm">
      <Loader2 className="mr-2 inline h-4 w-4 animate-spin" aria-hidden="true" />Cargando agenda...
    </p>;
  }
  if (!data) {
    return <div className="rounded-xl border border-red-300 bg-red-50 p-5 text-sm text-red-800">
      <p>{error || 'No se pudo cargar la agenda.'}</p>
      <button type="button" onClick={() => void load()} className={`${primary} mt-3`}>Volver a intentar</button>
    </div>;
  }

  return <div className="space-y-5 text-[#444444]">
    <p className="max-w-prose text-sm">
      Alma solo propone horarios y entrega el enlace de WhatsApp. No crea citas, no las confirma
      y no escribe en calendarios externos. La disponibilidad es orientativa.
    </p>

    <div role="tablist" aria-label="Secciones de sesiones y citas" className="flex flex-wrap gap-1 rounded-lg border border-[#E4E2DC] bg-white p-1">
      {([
        ['servicios', 'Sesiones'],
        ['disponibilidad', 'Disponibilidad'],
        ['citas', 'Solicitudes'],
      ] as [Tab, string][]).map(([id, label]) => <button
        key={id}
        type="button"
        role="tab"
        id={`tab-${id}`}
        aria-selected={tab === id}
        aria-controls={`panel-${id}`}
        onClick={() => { setTab(id); setError(''); setNotice(''); }}
        className={`min-h-11 rounded-md px-4 text-sm font-semibold transition-colors ${tab === id ? 'bg-[#0D3A52] text-white' : 'text-[#444444] hover:bg-[#F3F2EE]'}`}
      >{label}</button>)}
    </div>

    {error && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {notice && <p role="status" aria-live="polite" className="rounded-lg border border-[#BFD3DE] bg-[#EEF4F7] p-3 text-sm text-[#0D3A52]">{notice}</p>}

    {tab === 'servicios' && <section id="panel-servicios" role="tabpanel" aria-labelledby="tab-servicios" className="space-y-4">
      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5">
        <h2 className="text-lg font-semibold">Servicios de Almas</h2>
        <p className="mt-1 text-sm text-[#56554E]">
          Crea y edita cada sesión. Los borradores no aparecen en la disponibilidad pública.
          La confirmación de una cita siempre ocurre por WhatsApp.
        </p>
      </div>

      {!canEdit && <p className="text-sm font-semibold">Solo lectura. Propietario y administrador pueden editar.</p>}

      {canEdit && <form onSubmit={submitService} className="grid gap-4 rounded-xl border border-[#E4E2DC] bg-white p-5 sm:grid-cols-2">
        <h3 className="text-lg font-semibold sm:col-span-2">{editingId ? 'Editar sesión' : 'Nueva sesión'}</h3>
        <label className="text-sm font-semibold">Nombre
          <input required value={serviceForm.name} maxLength={200}
            onChange={event => {
              const name = event.target.value;
              setServiceForm(previous => ({
                ...previous,
                name,
                slug: editingId || previous.slug
                  ? previous.slug
                  : name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''),
              }));
            }}
            className={control} />
        </label>
        <label className="text-sm font-semibold">Enlace
          <input required value={serviceForm.slug} maxLength={120} readOnly={Boolean(editingId)}
            onChange={event => updateService('slug', event.target.value)}
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*" className={control}
            placeholder="tarot-terapeutico-evolutivo" />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">Descripción
          <textarea value={serviceForm.description} maxLength={5000} rows={3}
            onChange={event => updateService('description', event.target.value)}
            className={`${control} py-2`} />
        </label>
        <label className="text-sm font-semibold">Duración (minutos)
          <input required type="number" min={15} max={480} step={5} value={serviceForm.duration}
            onChange={event => updateService('duration', event.target.value)} className={control} />
        </label>
        <label className="text-sm font-semibold">Precio en COP (opcional)
          <input type="number" min={0} step={1000} value={serviceForm.price}
            onChange={event => updateService('price', event.target.value)} className={control}
            placeholder="Vacío significa por confirmar" />
        </label>
        <label className="text-sm font-semibold">Modalidad
          <input value={serviceForm.modality} maxLength={120}
            onChange={event => updateService('modality', event.target.value)} className={control}
            placeholder="Presencial, virtual o a distancia" />
        </label>
        <label className="text-sm font-semibold">Orden
          <input type="number" step={1} value={serviceForm.sortOrder}
            onChange={event => updateService('sortOrder', event.target.value)} className={control} />
        </label>
        <label className="flex min-h-11 items-center gap-3 text-sm font-semibold sm:col-span-2">
          <input type="checkbox" checked={serviceForm.isPublished}
            onChange={event => updateService('isPublished', event.target.checked)}
            className="h-5 w-5 accent-[#0D3A52]" />
          Publicada en la disponibilidad pública
        </label>
        <label className="text-sm font-semibold sm:col-span-2">Enlace externo de reserva (opcional)
          <input type="url" value={serviceForm.bookingUrl} maxLength={500}
            onChange={event => updateService('bookingUrl', event.target.value)} className={control}
            placeholder="https://cal.com/felipe/sesion" />
        </label>
        <p className="text-sm sm:col-span-2">
          Solo se aceptan enlaces HTTPS de Cal.com o Calendly. Se abren fuera del sitio y no crean
          citas desde este panel.
        </p>
        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <button type="submit" disabled={busy} className={primary}>
            <Save size={16} strokeWidth={2} aria-hidden="true" />{busy ? 'Guardando...' : editingId ? 'Guardar cambios' : 'Crear sesión'}
          </button>
          {editingId && <button type="button" disabled={busy} className={button} onClick={startNewService}>
            <X size={16} strokeWidth={2} aria-hidden="true" />Cancelar edición
          </button>}
        </div>
      </form>}

      <ul className="grid gap-4 md:grid-cols-2">
        {data.services.map(service => <li key={service.id} className="rounded-xl border border-[#E4E2DC] bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold">{service.name}</h3>
              <p className="mt-1 text-xs text-[#56554E]">
                {service.modality || 'Modalidad por definir'} · {service.duration_min} min · {money(service.price_cents)}
              </p>
              {service.description && <p className="mt-2 text-sm">{service.description}</p>}
              {service.external_booking_url && <a href={service.external_booking_url} target="_blank" rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0D3A52] underline underline-offset-4">
                <ExternalLink size={16} strokeWidth={2} aria-hidden="true" />Abrir reserva externa
              </a>}
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${service.is_published ? 'bg-[#E3EDF2] text-[#0D3A52]' : 'bg-[#F3F2EE] text-[#56554E]'}`}>
              {service.is_published ? 'Publicada' : 'Borrador'}
            </span>
          </div>
          {canEdit && <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" disabled={busy} onClick={() => startEditService(service)} className={button}>
              Editar
            </button>
            <button type="button" disabled={busy} onClick={() => void toggleService(service)} className={button}>
              {service.is_published
                ? <><X size={16} strokeWidth={2} aria-hidden="true" />Retirar</>
                : <><Check size={16} strokeWidth={2} aria-hidden="true" />Publicar</>}
            </button>
          </div>}
        </li>)}
      </ul>
      {!data.services.length && <p className="text-sm">Todavía no hay sesiones. Crea la primera como borrador.</p>}
    </section>}

    {tab === 'disponibilidad' && <section id="panel-disponibilidad" role="tabpanel" aria-labelledby="tab-disponibilidad" className="space-y-4">
      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5 text-sm">
        <p className="flex items-start gap-2 font-semibold">
          <Info size={16} strokeWidth={2} className="mt-0.5 shrink-0" aria-hidden="true" />
          Disponibilidad manual y orientativa
        </p>
        <p className="mt-2">{APPOINTMENT_ORIENTATIVE_NOTE}</p>
        <p className="mt-2">Zona horaria fija: America/Bogota (UTC-05:00). Aviso mínimo: 24 horas. Horizonte público: 21 días. Se muestran de 3 a 5 cupos por consulta.</p>
        <p className="mt-2 text-[#8A5A00]">
          Google Calendar no está conectado. La integración de solo lectura queda pendiente:
          no hay credenciales, estado simulado ni escritura de eventos.
        </p>
      </div>

      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Clock size={18} strokeWidth={2} aria-hidden="true" />Horarios semanales
        </h2>
        <p className="mt-1 text-sm text-[#56554E]">Cada ventana reserva la duración completa del servicio y evita solapamientos.</p>
        {canEdit && <form onSubmit={async event => {
          event.preventDefault();
          await call('/api/admin/appointments/windows', 'POST', {
            weekday: Number(weekday),
            start_minute: toMinutes(startTime),
            end_minute: toMinutes(endTime),
            is_active: true,
          });
        }} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
          <label className="text-sm font-semibold">Día
            <select value={weekday} onChange={event => setWeekday(event.target.value)} className={control}>
              {WEEKDAYS.map((label, index) => <option key={label} value={index + 1}>{label}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">Inicio
            <input type="time" value={startTime} onChange={event => setStartTime(event.target.value)} className={control} />
          </label>
          <label className="text-sm font-semibold">Fin
            <input type="time" value={endTime} onChange={event => setEndTime(event.target.value)} className={control} />
          </label>
          <button disabled={busy} className={primary}>
            <Plus size={16} strokeWidth={2} aria-hidden="true" />Añadir
          </button>
        </form>}
        <ul className="mt-4 divide-y divide-[#E4E2DC] rounded-lg border border-[#E4E2DC]">
          {data.windows.map(window => <li key={window.id} className="flex min-h-14 flex-wrap items-center justify-between gap-3 px-4 py-2 text-sm">
            <span className={window.is_active ? '' : 'text-[#8A857C]'}>
              {WEEKDAYS[window.weekday - 1]} · {timeLabel(window.start_minute)} a {timeLabel(window.end_minute)}
              {window.is_active ? '' : ' · Inactiva'}
            </span>
            {canEdit && <div className="flex gap-2">
              <button type="button" disabled={busy} className={button}
                onClick={() => void call(`/api/admin/appointments/windows/${window.id}`, 'PATCH', { is_active: !window.is_active })}>
                {window.is_active ? 'Desactivar' : 'Activar'}
              </button>
              <button type="button" disabled={busy} aria-label="Eliminar horario" className={danger} onClick={() => void removeWindow(window)}>
                <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>}
          </li>)}
        </ul>
        {!data.windows.length && <p className="mt-4 text-sm">No hay horarios semanales.</p>}
      </div>

      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Ban size={18} strokeWidth={2} aria-hidden="true" />Fechas bloqueadas
        </h2>
        <p className="mt-1 text-sm text-[#56554E]">Viajes, descansos u otras excepciones. El rango es inclusivo.</p>
        {canEdit && <form onSubmit={async event => {
          event.preventDefault();
          await call('/api/admin/appointments/blocks', 'POST', {
            starts_on: blockStart,
            ends_on: blockEnd || blockStart,
            note: blockNote,
          });
        }} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_1.5fr_auto] sm:items-end">
          <label className="text-sm font-semibold">Desde
            <input required type="date" value={blockStart} onChange={event => setBlockStart(event.target.value)} className={control} />
          </label>
          <label className="text-sm font-semibold">Hasta (opcional)
            <input type="date" value={blockEnd} onChange={event => setBlockEnd(event.target.value)} className={control} />
          </label>
          <label className="text-sm font-semibold">Nota
            <input value={blockNote} maxLength={500} onChange={event => setBlockNote(event.target.value)} className={control} />
          </label>
          <button disabled={busy} className={primary}>
            <Plus size={16} strokeWidth={2} aria-hidden="true" />Bloquear
          </button>
        </form>}
        <ul className="mt-4 divide-y divide-[#E4E2DC] rounded-lg border border-[#E4E2DC]">
          {data.blocks.map(block => <li key={block.id} className="flex min-h-14 flex-wrap items-center justify-between gap-3 px-4 py-2 text-sm">
            <span>{block.starts_on === block.ends_on ? block.starts_on : `${block.starts_on} a ${block.ends_on}`}{block.note ? ` · ${block.note}` : ''}</span>
            {canEdit && <button type="button" disabled={busy} aria-label="Eliminar bloqueo" className={danger} onClick={() => void removeBlock(block)}>
              <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
            </button>}
          </li>)}
        </ul>
        {!data.blocks.length && <p className="mt-4 text-sm">No hay fechas bloqueadas.</p>}
      </div>
    </section>}

    {tab === 'citas' && <section id="panel-citas" role="tabpanel" aria-labelledby="tab-citas" className="space-y-4">
      <div className="rounded-xl border border-[#E4E2DC] bg-white p-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />Solicitudes recibidas
        </h2>
        <p className="mt-1 text-sm text-[#56554E]">
          Son solicitudes, no citas confirmadas. No hay botón de confirmar: el equipo responde por
          WhatsApp y confirma fuera de este panel.
        </p>
      </div>
      {!data.requests.length && <p className="text-sm">No hay solicitudes. Las solicitudes no son citas confirmadas.</p>}
      <ul className="space-y-3">
        {data.requests.map(request => <li key={request.id} className="rounded-xl border border-[#E4E2DC] bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-semibold">{request.service_name}</p>
              <p className="text-sm">{formatBogota(request.starts_at, { dateStyle: 'full', timeStyle: 'short' })} (America/Bogota)</p>
            </div>
            <span className={`inline-flex min-h-9 items-center rounded-lg border px-3 text-xs font-semibold ${request.status === 'requested' ? 'border-[#E7CF9A] bg-[#FFF8E8] text-[#8A5A00]' : 'border-[#E4E2DC] bg-[#F3F2EE] text-[#56554E]'}`}>
              {request.status === 'requested' ? 'Solicitada · sin confirmar' : 'Cancelada'}
            </span>
          </div>
          <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <p><span className="font-semibold">Nombre:</span> {request.customer_name}</p>
            <p><span className="font-semibold">Teléfono:</span> {request.customer_phone}</p>
            <p><span className="font-semibold">Correo:</span> {request.customer_email || 'No indicado'}</p>
            <p><span className="font-semibold">Recibida:</span> {formatBogota(request.created_at, { dateStyle: 'medium', timeStyle: 'short' })}</p>
          </div>
          {request.notes && <p className="mt-2 text-sm"><span className="font-semibold">Nota:</span> {request.notes}</p>}
          <div className="mt-3">
            <a className={button}
              href={customerWhatsApp(request.customer_phone, `Hola ${request.customer_name}, recibimos tu solicitud de ${request.service_name}. Te escribimos para confirmar el horario.`)}
              target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} strokeWidth={2} aria-hidden="true" />Abrir WhatsApp
            </a>
          </div>
        </li>)}
      </ul>
    </section>}
  </div>;
}
