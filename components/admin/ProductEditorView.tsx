'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { CatalogProvider } from '@/lib/catalog-store';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import type { CoffeeProduct, LabelConfig } from '@/lib/types';
import type { ProductInput, ProductVariantInput, ProductType, ProductStatus, JsonObject } from '@/lib/product-validation';
import { TYPE_LABELS, STATUS_LABELS } from './ProductsView';

const LabelEditor = dynamic(() => import('./LabelEditorView').then(module => module.LabelEditorView));
const Mockups = dynamic(() => import('./MockupsStudioView').then(module => module.MockupsStudioView));
const ProductMedia = dynamic(() => import('./ProductMediaView').then(module => module.ProductMediaView));
const INPUT = 'mt-1 min-h-11 w-full rounded-lg border border-[var(--admin-border)] bg-white px-3 py-2 text-sm';
const slugFromName = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
type EditableProduct = {
  id: string; slug: string; name: string; type: ProductType; description: string;
  status: ProductStatus; coming_soon?: boolean; sort_order: number; coffee_metadata: JsonObject;
  variants: ProductVariantInput[]; label?: { template_style: string; config: JsonObject } | null;
};
type Tab = 'datos' | 'inventario' | 'imagenes' | 'etiqueta' | 'mockup' | 'publicacion';

export function ProductEditorView({ product, coffee }: { product?: EditableProduct; coffee?: CoffeeProduct }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('datos');
  const [name, setName] = useState(product?.name ?? '');
  const [slug, setSlug] = useState(product?.slug ?? '');
  const [type, setType] = useState<ProductType>(product?.type ?? 'coffee');
  const [description, setDescription] = useState(product?.description ?? '');
  const [status, setStatus] = useState<ProductStatus>(product?.status ?? 'draft');
  const [comingSoon, setComingSoon] = useState<boolean>(product?.coming_soon ?? false);
  const [metadata, setMetadata] = useState<JsonObject>(product?.coffee_metadata ?? {
    presentation: '250g', variety: '', process: '', tasting_notes: '', region: '', country: 'Colombia',
    template_style: 'editorial', recommended_bag: 'azul-petroleo',
  });
  const [variants, setVariants] = useState<ProductVariantInput[]>(product?.variants.length ? product.variants : [
    { name: '250g', sku: null, price_cents: null, stock_units: null, status: 'published' },
  ]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [dirty, setDirty] = useState(false);

  async function persist(patch: ProductInput) {
    const res = await fetch(product ? `/api/admin/products/${product.id}` : '/api/admin/products', {
      method: product ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? 'No se pudieron guardar los cambios.');
    return data.product;
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true); setError(''); setMessage('');
    try {
      const saved = await persist({
        ...(!product ? { slug } : {}), name, type, description, status, coming_soon: comingSoon,
        sort_order: product?.sort_order ?? 0, variants,
        ...(type === 'coffee' ? { coffee_metadata: metadata } : {}),
      });
      setVariants(saved.variants);
      setDirty(false);
      setMessage('Cambios guardados.');
      if (!product) router.replace(`/admin/productos/${saved.id}`);
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : 'Error al guardar.'); }
    finally { setBusy(false); }
  }

  const tabs: [Tab, string][] = [
    ['datos', 'Información'], ['inventario', 'Precio y existencias'],
    ...(product ? [['imagenes', 'Imágenes']] as [Tab, string][] : []),
    ...(product && type === 'coffee' ? [['etiqueta', 'Etiqueta'], ['mockup', 'Mockup']] as [Tab, string][] : []),
    ['publicacion', 'Publicación'],
  ];
  const label = coffee ? {
    ...labelConfigFromCoffee(coffee, 'es'), ...(product?.label?.config ?? {}),
    linkedCoffeeId: coffee.id,
  } as LabelConfig : null;
  const updateVariant = (index: number, patch: Partial<ProductVariantInput>) =>
    setVariants(current => current.map((item, position) => position === index ? { ...item, ...patch } : item));
  const hasAvailableVariant = variants.some(variant => variant.status === 'published' && variant.stock_units !== 0);

  return <div className="space-y-4">
    <Link href="/admin/productos" className="inline-block py-2 text-sm font-semibold text-[var(--brand-petrol)] transition hover:underline">Volver a productos</Link>
    <div className="flex flex-wrap gap-1 rounded-lg border border-[var(--admin-border)] bg-white p-1" aria-label="Secciones del producto">
      {tabs.map(([id, title]) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => {
        if ((id === 'etiqueta' || id === 'mockup') && dirty) { setError('Guarda los cambios de información antes de abrir la etiqueta o el mockup.'); return; }
        setTab(id); setError('');
      }} className={`min-h-11 rounded-md px-4 text-sm font-semibold transition-colors ${tab === id ? 'bg-[var(--brand-petrol)] text-white' : 'text-[var(--brand-gray)] hover:bg-[var(--color-canvas)]'}`}>{title}</button>)}
    </div>
    {error && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {message && <p role="status" className="rounded-lg bg-[var(--color-canvas)] p-3 text-sm">{message}</p>}
    {tab === 'imagenes' && product ? <ProductMedia productId={product.id} /> : tab === 'etiqueta' || tab === 'mockup' ? coffee && label && <CatalogProvider key={`${product?.id}-${product?.label ? JSON.stringify(product.label) : ''}`} initialCoffees={[coffee]} initialLabels={{ [coffee.id]: label }} isolated>
      {tab === 'etiqueta' ? <LabelEditor onPersist={async config => {
        await persist({ label: { template_style: config.templateStyle, config: config as unknown as JsonObject } });
        router.refresh();
      }} /> : <Mockups />}
    </CatalogProvider> : <form onSubmit={save} onChange={() => { setDirty(true); setMessage(''); }} className="rounded-xl border border-[var(--admin-border)] bg-white p-5 sm:p-6">
      {tab === 'datos' && <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Nombre del producto<input required value={name} onChange={event => {
          if (!product && slug === slugFromName(name)) setSlug(slugFromName(event.target.value));
          setName(event.target.value);
        }} className={INPUT} /></label>
        <label className="text-sm font-semibold">Tipo<select value={type} disabled={Boolean(product)} onChange={event => setType(event.target.value as ProductType)} className={INPUT}>{Object.entries(TYPE_LABELS).map(([key, title]) => <option key={key} value={key}>{title}</option>)}</select></label>
        {!product && <label className="text-sm font-semibold sm:col-span-2">Enlace del producto<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="ejemplo-cafe" value={slug} onChange={event => setSlug(event.target.value)} className={INPUT} /><span className="mt-1 block text-xs font-normal">Se completa con el nombre. Usa minúsculas y guiones; queda fijo al crear el producto.</span></label>}
        <label className="text-sm font-semibold sm:col-span-2">Descripción<textarea value={description} onChange={event => setDescription(event.target.value)} rows={4} className={INPUT} /></label>
        {type === 'coffee' && ([
          ['variety', 'Variedad'], ['process', 'Proceso'], ['edition', 'Edición'],
          ['tasting_notes', 'Notas de cata'], ['region', 'Región'], ['country', 'País'],
        ] as const).map(([key, title]) => <label key={key} className="text-sm font-semibold">{title}<input value={String(metadata[key] ?? '')} onChange={event => setMetadata(current => ({ ...current, [key]: event.target.value }))} className={INPUT} /></label>)}
        {!product && <p className="text-xs sm:col-span-2">Crea el producto para abrir su etiqueta y mockup. No se publica automáticamente.</p>}
      </div>}
      {tab === 'inventario' && <div className="space-y-5">
        <p className="text-sm">Cada presentación tiene su propio precio y cantidad. Vacío significa que falta confirmar el dato, no que sea gratis.</p>
        {variants.map((variant, index) => <fieldset key={variant.id ?? index} className="grid gap-3 rounded-lg border border-[var(--admin-border)] p-4 sm:grid-cols-3">
          <legend className="px-2 text-sm font-semibold">Presentación {index + 1}</legend>
          <label className="text-sm">Nombre<input required value={variant.name} onChange={event => updateVariant(index, { name: event.target.value })} className={INPUT} /></label>
          <label className="text-sm">Precio (COP)<input type="number" min="0" step="1" value={variant.price_cents == null ? '' : variant.price_cents / 100} onChange={event => updateVariant(index, { price_cents: event.target.value === '' ? null : Math.round(Number(event.target.value) * 100) })} className={INPUT} /></label>
          <label className="text-sm">Existencias<input type="number" min="0" step="1" value={variant.stock_units ?? ''} onChange={event => updateVariant(index, { stock_units: event.target.value === '' ? null : Number(event.target.value) })} className={INPUT} /></label>
          <label className="text-sm">SKU (opcional)<input value={variant.sku ?? ''} onChange={event => updateVariant(index, { sku: event.target.value || null })} className={INPUT} /></label>
          <label className="text-sm">Estado<select value={variant.status} onChange={event => updateVariant(index, { status: event.target.value as ProductStatus })} className={INPUT}>{Object.entries(STATUS_LABELS).map(([key, title]) => <option key={key} value={key}>{title}</option>)}</select></label>
        </fieldset>)}
        <button type="button" onClick={() => { setVariants(current => [...current, { name: '', sku: null, price_cents: null, stock_units: null, status: 'draft' }]); setDirty(true); }} className="min-h-11 rounded-lg border border-[var(--brand-petrol)] px-4 text-sm font-semibold text-[var(--brand-petrol)] transition hover:bg-[var(--color-canvas)]">Agregar presentación</button>
      </div>}
      {tab === 'publicacion' && <div className="max-w-lg space-y-5">
        <div className="rounded-lg border border-[var(--admin-border)] p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Disponible en el catálogo</p>
              <p className="mt-1 text-xs text-[var(--brand-gray)]">
                Encendido aparece en la tienda. Apagado se retira sin borrar su historial, sus fotos ni sus ventas.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={status === 'published'}
              aria-label="Disponible en el catálogo"
              onClick={() => { setStatus(status === 'published' ? 'archived' : 'published'); setDirty(true); setMessage(''); }}
              className={`relative inline-flex h-11 w-[4.25rem] shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-petrol)] motion-reduce:transition-none ${
                status === 'published'
                  ? 'border-[var(--brand-orange)] bg-[var(--brand-orange)]'
                  : 'border-[var(--admin-border)] bg-[var(--color-canvas)]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`ml-1.5 h-8 w-8 rounded-full bg-white shadow-sm transition-transform duration-200 motion-reduce:transition-none ${
                  status === 'published' ? 'translate-x-[2.15rem]' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
          <p className="mt-3 text-xs font-semibold text-[var(--brand-gray)]">
            {status === 'published' ? 'Encendido: visible para clientes' : 'Apagado: oculto para clientes'}
          </p>
        </div>

        {status === 'published' && (
          <div className="rounded-lg border border-[var(--admin-border)] p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">Aviso de disponibilidad próxima</p>
                <p className="mt-1 text-xs text-[var(--brand-gray)]">
                  Muestra el producto como &ldquo;Disponible próximamente&rdquo;. Se ve en el catálogo, pero no se puede pedir.
                  Úsalo para anunciar algo antes de tener existencias.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={comingSoon}
                aria-label="Aviso de disponibilidad próxima"
                onClick={() => { setComingSoon(!comingSoon); setDirty(true); setMessage(''); }}
                className={`relative inline-flex h-11 w-[4.25rem] shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-petrol)] motion-reduce:transition-none ${
                  comingSoon
                    ? 'border-[var(--brand-orange)] bg-[var(--brand-orange)]'
                    : 'border-[var(--admin-border)] bg-[var(--color-canvas)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`ml-1.5 h-8 w-8 rounded-full bg-white shadow-sm transition-transform duration-200 motion-reduce:transition-none ${
                    comingSoon ? 'translate-x-[2.15rem]' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            <p className="mt-3 text-xs font-semibold text-[var(--brand-gray)]">
              {comingSoon ? 'Visible como Próximamente, sin pedidos' : 'Sin aviso: se pide normal si hay existencias'}
            </p>
          </div>
        )}

        <div className="space-y-2 rounded-lg bg-[var(--color-canvas)] p-4 text-sm">
          <p className="font-semibold">Existencias y visibilidad</p>
          <p className="text-xs text-[var(--brand-gray)]">
            Si todas las presentaciones están en cero, el producto deja de aparecer en el catálogo aunque siga encendido. Al reponer existencias vuelve solo.
            Una cantidad vacía significa que falta confirmarla, no que esté agotado.
          </p>
          {status === 'published' && !comingSoon && !hasAvailableVariant && (
            <p role="status" className="text-xs font-semibold text-[#8A4B00]">
              Ahora mismo no se muestra: todas las presentaciones están agotadas o sin publicar. Activa el aviso de próximamente si quieres mantenerlo visible.
            </p>
          )}
        </div>

        {status === 'draft' && <p className="text-xs text-[var(--brand-gray)]">Este producto sigue en borrador. Enciéndelo para publicarlo.</p>}
        {status === 'archived' && (
          <button type="button" onClick={() => { setStatus('draft'); setDirty(true); setMessage(''); }} className="min-h-11 rounded-lg border border-[var(--admin-border)] px-4 text-sm font-semibold transition hover:bg-[var(--color-canvas)]">
            Devolver a borrador
          </button>
        )}
        {product && <p className="text-xs">Identificador: {product.slug}. {status === 'published' && <a href={`/tienda/${product.slug}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--brand-petrol)] underline">Ver producto en la tienda</a>}</p>}
      </div>}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--admin-border)] pt-5">
        <button disabled={busy} type="submit" className="min-h-11 rounded-lg bg-[var(--brand-orange)] px-5 text-sm font-semibold text-white transition hover:brightness-90 disabled:opacity-50">{busy ? 'Guardando...' : product ? 'Guardar cambios' : 'Crear producto'}</button>
        <span className="text-xs text-[var(--brand-gray)]">{dirty ? 'Cambios sin guardar' : 'Los cambios se guardan al pulsar el botón.'}</span>
      </div>
    </form>}
  </div>;
}
