'use client';

import { useEffect, type RefObject } from 'react';

/**
 * Comportamiento compartido por los diálogos y paneles de Gratitud Coffee.
 *
 * - Bloquea el desplazamiento del fondo mientras haya uno abierto.
 * - Mueve el foco al panel y mantiene Tab dentro.
 * - Escape cierra cuando se pasa `onClose`.
 * - Al cerrar, el foco vuelve al diálogo de debajo o a lo que lo abrió.
 *
 * Solo el último diálogo abierto responde al teclado, así se pueden apilar
 * dos (retomar el borrador y, encima, la confirmación de vaciar).
 */

let openDialogs = 0;
let overflowBeforeLock = '';

function isTopmost(overlay: HTMLElement | null) {
  if (!overlay) return false;
  const dialogs = document.querySelectorAll('[role="dialog"][aria-modal="true"]');
  return dialogs[dialogs.length - 1] === overlay;
}

export function useModalBehavior({
  overlayRef,
  panelRef,
  onClose,
}: {
  /** Contenedor con `role="dialog"` y `aria-modal="true"`. */
  overlayRef: RefObject<HTMLElement | null>;
  /** Panel con `tabIndex={-1}`, hijo directo del contenedor. */
  panelRef: RefObject<HTMLElement | null>;
  onClose?: () => void;
}) {
  useEffect(() => {
    openDialogs += 1;
    if (openDialogs === 1) {
      overflowBeforeLock = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    return () => {
      openDialogs = Math.max(0, openDialogs - 1);
      if (openDialogs === 0) document.body.style.overflow = overflowBeforeLock;
    };
  }, []);

  // El foco entra en el panel, no en el botón: el diálogo se anuncia sin pintar
  // un anillo de foco que parezca un borde de error.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    panel.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !isTopmost(overlayRef.current)) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      const remaining = document.querySelectorAll<HTMLElement>(
        '[role="dialog"][aria-modal="true"] > [tabindex="-1"]',
      );
      const underneath = remaining[remaining.length - 1];
      if (underneath) underneath.focus({ preventScroll: true });
      else if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [overlayRef, panelRef]);

  useEffect(() => {
    if (!onClose) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !isTopmost(overlayRef.current)) return;
      event.preventDefault();
      onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [overlayRef, onClose]);
}
