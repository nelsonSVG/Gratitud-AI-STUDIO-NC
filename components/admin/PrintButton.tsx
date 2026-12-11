'use client';

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0D3A52] px-5 text-sm font-semibold text-white transition hover:brightness-110"
    >
      Imprimir ficha
    </button>
  );
}
