'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Check, Copy, Image as ImageIcon, Loader2, Search, Trash2, Upload } from 'lucide-react';
import { copyTextToClipboard } from '@/lib/clipboard';

interface MediaAsset {
  id: string;
  url: string;
  pathname: string | null;
  mime_type: string;
  bytes: number | null;
  alt: string;
  brand: 'gratitud' | 'almas' | 'shared';
  uploaded_by: string | null;
  created_at: string;
}

const BRAND_LABELS: Record<MediaAsset['brand'], string> = {
  gratitud: 'Gratitud',
  almas: 'Almas',
  shared: 'Compartido',
};

function formatBytes(bytes: number | null): string {
  if (!bytes) return 'Sin dato';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MediaLibraryView() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [brandFilter, setBrandFilter] = useState<'all' | MediaAsset['brand']>('all');
  const [search, setSearch] = useState('');
  const [alt, setAlt] = useState('');
  const [brand, setBrand] = useState<MediaAsset['brand']>('shared');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadAssets = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/media', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? 'No se pudo cargar la biblioteca.');
      setAssets(data.media ?? []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Error al cargar.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // La carga es asíncrona; el estado se actualiza después de la petición.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadAssets();
  }, [loadAssets]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (nextFile: File | null) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(nextFile);
    setPreviewUrl(nextFile ? URL.createObjectURL(nextFile) : null);
  };

  const handleUpload = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!file || !alt.trim()) {
      setError('Selecciona una imagen y escribe el texto alternativo.');
      return;
    }

    setUploading(true);
    setError(null);
    setNotice(null);

    try {
      const form = new FormData();
      form.append('file', file);
      form.append('alt', alt.trim());
      form.append('brand', brand);

      const res = await fetch('/api/admin/media', { method: 'POST', body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? 'No se pudo subir la imagen.');

      setAssets((prev) => [data.asset as MediaAsset, ...prev]);
      setNotice('Imagen subida y registrada.');
      setFile(null);
      setPreviewUrl(null);
      setAlt('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Error al subir.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (asset: MediaAsset) => {
    const confirmed = window.confirm(`¿Eliminar "${asset.alt}"? Esta acción no se puede deshacer.`);
    if (!confirmed) return;

    setError(null);
    try {
      const res = await fetch(`/api/admin/media/${asset.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? 'No se pudo eliminar.');
      setAssets((prev) => prev.filter((item) => item.id !== asset.id));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Error al eliminar.');
    }
  };

  const handleCopy = async (asset: MediaAsset) => {
    if (await copyTextToClipboard(asset.url)) {
      setCopiedId(asset.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } else {
      setError('No se pudo copiar la URL. Copiala a mano desde el campo del activo.');
    }
  };

  const filtered = assets.filter((asset) => {
    if (brandFilter !== 'all' && asset.brand !== brandFilter) return false;
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return [asset.alt, asset.pathname ?? '', asset.uploaded_by ?? '']
      .join(' ')
      .toLowerCase()
      .includes(query);
  });

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleUpload}
        className="bg-white rounded-xl border border-[#E4E2DC] p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1E8] text-[#FF6100]">
            <Upload className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-gratitud-display text-base font-bold text-[#20201D]">
              Subir una imagen
            </h2>
            <p className="text-xs text-[#56554E] mt-1">
              JPG, PNG, WebP o AVIF. Máximo 5 MB. La imagen queda en Vercel Blob y disponible para
              eventos, cafés y cursos.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <label
              htmlFor="media-file"
              className="block text-xs font-semibold text-[#444444] mb-1.5"
            >
              Archivo
            </label>
            <input
              ref={fileInputRef}
              id="media-file"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={(event) => handleFileChange(event.target.files?.[0] ?? null)}
              className="block w-full text-xs text-[#56554E] file:mr-3 file:rounded-lg file:border-0 file:bg-[#0D3A52] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:brightness-110"
            />
            {previewUrl && (
              <div className="mt-3 relative h-32 w-full overflow-hidden rounded-lg border border-[#E4E2DC] bg-[#F8F7F2]">
                <Image
                  src={previewUrl}
                  alt="Vista previa de la imagen seleccionada"
                  fill
                  unoptimized
                  className="object-contain p-2"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div>
              <label
                htmlFor="media-alt"
                className="block text-xs font-semibold text-[#444444] mb-1.5"
              >
                Texto alternativo
              </label>
              <input
                id="media-alt"
                value={alt}
                onChange={(event) => setAlt(event.target.value)}
                placeholder="Describe la imagen para accesibilidad"
                className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg focus:outline-none focus:border-[#FF6100]"
              />
            </div>
            <div>
              <label
                htmlFor="media-brand"
                className="block text-xs font-semibold text-[#444444] mb-1.5"
              >
                Marca
              </label>
              <select
                id="media-brand"
                value={brand}
                onChange={(event) => setBrand(event.target.value as MediaAsset['brand'])}
                className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg focus:outline-none focus:border-[#FF6100]"
              >
                <option value="shared">Compartido</option>
                <option value="gratitud">Gratitud Coffee</option>
                <option value="almas">Almas en Gratitud</option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-3 flex items-end">
            <button
              type="submit"
              disabled={uploading || !file || !alt.trim()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF6100] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Upload className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              )}
              {uploading ? 'Subiendo' : 'Subir imagen'}
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="rounded-lg border border-[#F0C4B8] bg-[#FDF1ED] px-3 py-2 text-xs text-[#9D2900]">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="rounded-lg border border-[#BFDCC8] bg-[#EEF8F1] px-3 py-2 text-xs text-[#1E6B34]">
            {notice}
          </p>
        )}
      </form>

      <div className="bg-white rounded-xl border border-[#E4E2DC] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#E4E2DC] bg-[#F8F7F2] p-1">
            {(['all', 'gratitud', 'almas', 'shared'] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setBrandFilter(value)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  brandFilter === value
                    ? 'bg-[#0D3A52] text-white'
                    : 'text-[#56554E] hover:text-[#20201D]'
                }`}
              >
                {value === 'all' ? 'Todas' : BRAND_LABELS[value]}
              </button>
            ))}
          </div>
          <span className="text-xs text-[#56554E]">
            {filtered.length} de {assets.length} imágenes
          </span>
        </div>

        <label className="relative block w-full sm:w-72">
          <span className="sr-only">Buscar imágenes</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A857C]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por texto o archivo"
            className="w-full rounded-lg border border-[#E4E2DC] bg-[#F8F8F6] py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-[#FF6100]"
          />
        </label>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-56 animate-pulse rounded-xl border border-[#E4E2DC] bg-[#F3F2EE]" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#D8D3C8] bg-white p-10 text-center">
          <ImageIcon className="mx-auto h-8 w-8 text-[#B9B3A6]" strokeWidth={1.4} aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[#20201D]">Aún no hay imágenes</p>
          <p className="mt-1 text-xs text-[#56554E]">
            Sube el primer flyer o foto para usarlo en el contenido del sitio.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((asset) => (
            <li
              key={asset.id}
              className="group overflow-hidden rounded-xl border border-[#E4E2DC] bg-white"
            >
              <div className="relative h-44 w-full bg-[#F3F2EE]">
                <Image
                  src={asset.url}
                  alt={asset.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <span className="absolute left-2 top-2 rounded-full bg-[#20201D]/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                  {BRAND_LABELS[asset.brand]}
                </span>
              </div>
              <div className="space-y-3 p-3">
                <p className="line-clamp-2 text-xs font-medium text-[#20201D]">{asset.alt}</p>
                <p className="text-[11px] text-[#8A857C]">
                  {formatBytes(asset.bytes)} · {asset.uploaded_by ?? 'equipo'}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopy(asset)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E4E2DC] px-2 py-1.5 text-[11px] font-semibold text-[#0D3A52] transition hover:border-[#0D3A52]"
                  >
                    {copiedId === asset.id ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                    )}
                    {copiedId === asset.id ? 'Copiada' : 'Copiar URL'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(asset)}
                    aria-label={`Eliminar ${asset.alt}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E2DC] text-[#9D2900] transition hover:border-[#9D2900] hover:bg-[#FDF1ED]"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
