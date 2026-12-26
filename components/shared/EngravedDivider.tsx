import React from 'react';
import Image from 'next/image';

/**
 * Divisor grabado de campaña.
 *
 * Ilustración horizontal con transparencia para separar bloques sin cortar el
 * ritmo de lectura. Es decorativo: no comunica contenido, así que se marca
 * aria-hidden y su texto alternativo queda vacío.
 *
 * Uso: máximo uno por página. No va dentro de tarjetas ni sobre fondos oscuros.
 */
export function EngravedDivider({
  className = '',
  size = 'default',
}: {
  className?: string;
  size?: 'default' | 'compact';
}) {
  const width = size === 'compact' ? 820 : 1040;

  return (
    <div className={`flex justify-center ${className}`} aria-hidden="true">
      <Image
        src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/banner-cafe-estrellas.webp"
        alt=""
        width={2172}
        height={724}
        sizes={`(max-width: 768px) 92vw, ${width}px`}
        className="h-auto w-full"
        style={{ maxWidth: width }}
      />
    </div>
  );
}
