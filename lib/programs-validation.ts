export class ProgramValidationError extends Error {}
export class ProgramNotFoundError extends Error {}
export class ProgramConflictError extends Error {}
export const PROGRAM_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export type ProgramActor = { id: string; username: string; role: string };
export type ProgramLessonInput = { title: string; content: string; video_url: string; duration_label: string; is_free: boolean };
export type ProgramModuleInput = { title: string; summary: string; focus: string; activity: string; goal: string; safety_note: string; lessons: ProgramLessonInput[] };
export type ProgramInput = {
  title: string; slug?: string; subtitle: string; summary: string; modality: string;
  schedule_label: string; duration_label: string; start_date: string | null;
  price_cents: number | null; status: 'draft' | 'published' | 'archived';
  modules: ProgramModuleInput[]; revision?: string;
  settings?: { contact_phone: string; enrollment_note: string };
  members?: string[];
};
export function object(raw: unknown): Record<string, unknown> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new ProgramValidationError('Objeto requerido.');
  return raw as Record<string, unknown>;
}
export function text(raw: unknown, max = 500, required = false): string {
  if (raw === undefined || raw === null) raw = '';
  if (typeof raw !== 'string' || raw.length > max || (required && !raw.trim())) throw new ProgramValidationError('Texto no válido.');
  return raw.trim();
}
function list(raw: unknown, max: number): unknown[] {
  if (!Array.isArray(raw) || raw.length > max) throw new ProgramValidationError('Lista no válida.');
  return raw;
}
function video(raw: unknown) {
  const value = text(raw, 2000);
  if (value) {
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:' || url.username || url.password) throw new Error();
    } catch { throw new ProgramValidationError('El vídeo requiere una URL HTTPS.'); }
  }
  return value;
}
export function parseProgramInput(raw: unknown, update = false): ProgramInput {
  const value = object(raw);
  const status = value.status ?? 'draft';
  if (!['draft', 'published', 'archived'].includes(String(status))) throw new ProgramValidationError('Estado no válido.');
  const price = value.price_cents ?? null;
  if (price !== null && (typeof price !== 'number' || !Number.isSafeInteger(price) || price < 0 || price > 2147483647)) {
    throw new ProgramValidationError('Precio no válido.');
  }
  const result: ProgramInput = {
    title: text(value.title, 200, true), subtitle: text(value.subtitle),
    summary: text(value.summary, 20000), modality: text(value.modality),
    schedule_label: text(value.schedule_label), duration_label: text(value.duration_label),
    start_date: value.start_date ? text(value.start_date, 10) : null,
    price_cents: price as number | null, status: status as ProgramInput['status'],
    modules: list(value.modules ?? [], 100).map(rawModule => {
      const m = object(rawModule);
      return { title: text(m.title, 200, true), summary: text(m.summary, 10000),
        focus: text(m.focus, 10000), activity: text(m.activity, 10000),
        goal: text(m.goal, 10000), safety_note: text(m.safety_note, 10000),
        lessons: list(m.lessons ?? [], 100).map(rawLesson => {
          const l = object(rawLesson);
          if (l.is_free !== undefined && typeof l.is_free !== 'boolean') throw new ProgramValidationError('Estado de lección no válido.');
          return { title: text(l.title, 200, true), content: text(l.content, 50000),
            video_url: video(l.video_url), duration_label: text(l.duration_label),
            is_free: l.is_free === true };
        }) };
    }),
  };
  if (result.start_date && (!/^\d{4}-\d{2}-\d{2}$/.test(result.start_date)
    || Number.isNaN(Date.parse(result.start_date)) || new Date(result.start_date).toISOString().slice(0, 10) !== result.start_date)) {
    throw new ProgramValidationError('Fecha no válida.');
  }
  if (update) {
    if (value.slug !== undefined) throw new ProgramValidationError('El slug no se cambia.');
    result.revision = text(value.revision, 50, true);
    if (Number.isNaN(Date.parse(result.revision))) throw new ProgramValidationError('Revisión requerida.');
  } else {
    result.slug = text(value.slug, 120, true);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(result.slug) || result.slug === 'magia-i') {
      throw new ProgramValidationError('Slug no válido o reservado.');
    }
  }
  if (value.settings !== undefined) {
    const s = object(value.settings);
    if (Object.keys(s).some(k => !['contact_phone', 'enrollment_note'].includes(k))) throw new ProgramValidationError('Ajuste no permitido.');
    result.settings = { contact_phone: text(s.contact_phone, 50), enrollment_note: text(s.enrollment_note, 5000) };
  }
  if (value.members !== undefined) result.members = [...new Set(list(value.members, 50).map(v => text(v, 100, true)))];
  return result;
}
