import Image from 'next/image';
import type { ProductAvailability } from '@/lib/product-validation';
import { STATE_ICONS } from '@/lib/note-icons';

/**
 * Badge de estado del producto.
 *
 * Relleno plano y frase normal, sin borde ni mayúsculas diminutas: se lee como
 * información, no como alarma. El color y el icono distinguen los estados.
 */
const STYLES: Record<Exclude<ProductAvailability, 'available'>, { label: string; className: string; icon: string }> = {
  coming_soon: {
    label: 'Disponible próximamente',
    className: 'bg-[#E7EEF1] text-[#0D3A52]',
    icon: STATE_ICONS.coming_soon,
  },
  sold_out: {
    label: 'Agotado',
    className: 'bg-[#EFEBE2] text-[#5A564D]',
    icon: STATE_ICONS.sold_out,
  },
};

export function ProductAvailabilityBadge({
  availability,
  className = '',
}: {
  availability?: ProductAvailability;
  className?: string;
}) {
  if (!availability || availability === 'available') return null;
  const style = STYLES[availability];

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${style.className} ${className}`.trim()}>
      <Image
        src={style.icon}
        alt=""
        width={16}
        height={16}
        unoptimized
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
      />
      {style.label}
    </span>
  );
}
