'use client';

import { Info } from 'lucide-react';

function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}`;
}

/**
 * Aviso discreto de borrador restaurado.
 *
 * No es un modal: el visitante sigue donde estaba y puede cerrarlo. Si el
 * catálogo cambió, dice exactamente qué se quitó.
 */
export function DraftNotice({
  dropped,
  onDismiss,
}: {
  dropped: string[];
  onDismiss: () => void;
}) {
  return (
    <section
      role="status"
      className="mt-5 flex flex-wrap items-start gap-3 rounded-xl border border-[#E9E3D6] bg-[#FDF8EE] p-3 text-sm"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6D1F]" strokeWidth={1.8} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-[#3F3A2E]">Retomamos tu pedido.</p>
        <p className="mt-0.5 text-[#5A5445]">
          Lo guardamos en este dispositivo mientras terminabas.
          {dropped.length > 0 && (
            <> Quitamos {joinNames(dropped)} porque ya no está disponible en el catálogo.</>
          )}
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="min-h-11 rounded-full px-3 text-sm font-semibold text-[#8A6D1F] underline underline-offset-4 transition hover:text-[#3F3A2E]"
      >
        Seguir con mi pedido
      </button>
    </section>
  );
}
