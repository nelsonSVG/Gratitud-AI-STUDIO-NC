'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type Asset = { id: string; url: string; alt: string };
export function ProductMediaView({ productId }: { productId: string }) {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [alt, setAlt] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch('/api/admin/media').then(res => { if (!res.ok) throw new Error(); return res.json(); }),
      fetch(`/api/admin/products/${productId}/media`).then(res => { if (!res.ok) throw new Error(); return res.json(); }),
    ]).then(([library, gallery]) => {
      if (cancelled) return;
      setAssets(library.media);
      setSelected(gallery.media.map((asset: Asset) => asset.id));
    }).catch(() => { if (!cancelled) setError('No se pudieron cargar las imágenes.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [productId]);

  async function save(ids = selected) {
    const res = await fetch(`/api/admin/products/${productId}/media`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ media_ids: ids }),
    });
    if (!res.ok) throw new Error('No se pudo guardar la galería.');
  }

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) return;
    setBusy(true); setError(''); setMessage('');
    const formElement = event.currentTarget;
    try {
      const form = new FormData();
      form.append('file', file); form.append('alt', alt); form.append('brand', 'gratitud');
      const res = await fetch('/api/admin/media', { method: 'POST', body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'No se pudo subir la imagen.');
      setAssets(current => [data.asset, ...current]);
      const next = [...selected, data.asset.id];
      await save(next); setSelected(next);
      setFile(null); setAlt(''); formElement.reset();
      setMessage('Imagen subida y agregada al producto.');
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo subir la imagen.'); }
    finally { setBusy(false); }
  }

  return <section className="space-y-5 rounded-xl border border-[var(--admin-border)] bg-white p-5">
    <h2 className="text-lg font-semibold">Imágenes del producto</h2>
    <p className="text-sm">Sube una foto o selecciona una de la biblioteca. La primera seleccionada será la portada.</p>
    <form onSubmit={upload} className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm">Imagen (JPG, PNG, WebP o AVIF, máximo 5 MB)<input required type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={event => setFile(event.target.files?.[0] ?? null)} className="mt-2 block w-full text-sm" /></label>
      <label className="text-sm">Descripción de la imagen<input required value={alt} onChange={event => setAlt(event.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-[var(--admin-border)] px-3" /></label>
      <button disabled={busy || selected.length >= 20} className="min-h-11 rounded-lg bg-[var(--brand-orange)] px-4 text-sm font-semibold text-white transition hover:brightness-90 disabled:opacity-50">{busy ? 'Guardando...' : 'Subir y agregar'}</button>
    </form>
    {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
    {message && <p role="status" className="text-sm">{message}</p>}
    {loading ? <p role="status">Cargando imágenes...</p> : <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {assets.map(asset => <label key={asset.id} className={`cursor-pointer rounded-lg border p-2 transition-colors ${selected.includes(asset.id) ? 'border-[var(--brand-orange)]' : 'border-[var(--admin-border)]'}`}>
        <div className="relative h-32"><Image src={asset.url} alt={asset.alt} fill sizes="200px" className="object-contain" /></div>
        <span className="mt-2 flex items-start gap-2 text-xs">
          <input type="checkbox" checked={selected.includes(asset.id)} disabled={!selected.includes(asset.id) && selected.length >= 20}
            onChange={event => { setMessage(''); setSelected(current => event.target.checked ? [...current, asset.id] : current.filter(id => id !== asset.id)); }} />
          {asset.alt}{selected[0] === asset.id ? ' (Portada)' : ''}
        </span>
      </label>)}
    </div>}
    <button type="button" disabled={busy || loading} onClick={async () => {
      setBusy(true); setError('');
      try { await save(); setMessage('Galería guardada.'); }
      catch (err) { setError(err instanceof Error ? err.message : 'No se pudo guardar.'); }
      finally { setBusy(false); }
    }} className="min-h-11 rounded-lg border border-[var(--brand-petrol)] px-4 text-sm font-semibold text-[var(--brand-petrol)] transition hover:bg-[var(--color-canvas)] disabled:opacity-50">Guardar selección</button>
  </section>;
}
