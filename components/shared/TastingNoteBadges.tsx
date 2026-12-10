import Image from 'next/image';
import { parseTastingNotes } from '@/lib/tasting-notes';
import { noteIconPath } from '@/lib/note-icons';

/**
 * Badges de notas de cata.
 *
 * Mismo patrón que la ficha del Kit Navidad: píldora blanca, icono naranja y el
 * texto de la nota. El icono es la iconografía original de Gratitud.
 */
export function TastingNoteBadges({
  notes,
  className = '',
  max = 6,
}: {
  notes: string;
  className?: string;
  max?: number;
}) {
  const parsed = parseTastingNotes(notes, max);
  if (!parsed.length) return null;

  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`.trim()}>
      {parsed.map(note => (
        <li
          key={note.label}
          className="inline-flex items-center gap-2 rounded-full border border-[#E4E2DC] bg-white px-3.5 py-2 text-sm text-[#444444]"
        >
          {note.slug ? (
            <Image
              src={noteIconPath(note.slug)}
              alt=""
              width={24}
              height={24}
              unoptimized
              aria-hidden="true"
              className="h-6 w-6 shrink-0"
            />
          ) : null}
          {note.label}
        </li>
      ))}
    </ul>
  );
}
