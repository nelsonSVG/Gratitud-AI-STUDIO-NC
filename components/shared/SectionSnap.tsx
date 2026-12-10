'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Activa el encaje suave entre secciones solo en las páginas largas.
 * Usa `scroll-snap-type: y proximity` desde CSS: no secuestra el scroll,
 * solo acerca a la sección cuando el usuario se detiene cerca de ella.
 */
const SNAP_ROUTES = new Set(['/', '/regalos/kit-navidad', '/meditation-kit']);

export function SectionSnap() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const enabled = SNAP_ROUTES.has(pathname ?? '');
    root.classList.toggle('snap-sections', enabled);
    return () => root.classList.remove('snap-sections');
  }, [pathname]);

  return null;
}
