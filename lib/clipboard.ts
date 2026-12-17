/**
 * Copia texto al portapapeles sin lanzar nunca.
 * Devuelve true si copió y false si el navegador lo impidió (por ejemplo, sin
 * permiso en el iframe de vista previa). El respaldo usa un textarea temporal
 * con execCommand para navegadores sin la Clipboard API.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    throw new Error('Clipboard API no disponible.');
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      textarea.remove();
      return copied;
    } catch {
      return false;
    }
  }
}
