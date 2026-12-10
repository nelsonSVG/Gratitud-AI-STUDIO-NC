import { resolveNoteIconSlug } from './note-icons';

/**
 * Convierte las notas de cata del catálogo en badges con icono.
 *
 * Regla de honestidad: solo se asigna icono cuando existe uno que representa la
 * nota. Si no hay coincidencia, la nota se muestra sin icono.
 */

export type TastingNote = {
  label: string;
  slug?: string;
};

export function parseTastingNotes(raw: string, max = 6): TastingNote[] {
  const parts = raw
    .split(/[,·]|\s-\s/)
    .map(part => part.trim())
    .filter(Boolean);

  const seen = new Set<string>();
  const notes: TastingNote[] = [];

  for (const part of parts) {
    const key = part.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    notes.push({ label: part, slug: resolveNoteIconSlug(part) });
    if (notes.length >= max) break;
  }

  return notes;
}
