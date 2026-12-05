'use client';

export default function ProductsError({ reset }: { reset: () => void }) {
  return <div className="mx-auto my-16 max-w-lg space-y-4 rounded-xl border p-6">
    <h1 className="text-xl font-semibold">No se pudieron cargar los productos</h1>
    <p>La base de datos no respondió. Tus cambios guardados no se han borrado.</p>
    <button onClick={reset} className="min-h-11 rounded-lg bg-[var(--brand-orange)] px-4 text-white transition hover:brightness-90">Volver a intentar</button>
  </div>;
}
