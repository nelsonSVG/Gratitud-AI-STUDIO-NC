'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import type { ProductType, ProductStatus } from '@/lib/product-validation';

export interface ProductSummary {
  id: string;
  slug: string;
  name: string;
  type: ProductType;
  status: ProductStatus;
  coming_soon?: boolean;
  variants: { price_cents: number | null; stock_units: number | null; status: ProductStatus }[];
}

export const TYPE_LABELS = { coffee: 'Café', kit: 'Kit', accessory: 'Accesorio', other: 'Otro' };
export const STATUS_LABELS = { draft: 'Borrador', published: 'Publicado', archived: 'Archivado' };

/**
 * Estado que ve el cliente, no solo la base: un producto encendido pero sin
 * existencias no aparece en la tienda.
 */
export function catalogStateLabel(product: ProductSummary): string {
  if (product.status === 'archived') return 'Apagado';
  if (product.status === 'draft') return 'Borrador';
  if (product.coming_soon) return 'Próximamente';
  const available = product.variants.some(variant => variant.status === 'published' && variant.stock_units !== 0);
  return available ? 'En el catálogo' : 'Agotado, oculto';
}

export function ProductsView({ products }: { products: ProductSummary[] }) {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('all');
  const visible = products.filter(product =>
    (status === 'all' || (status === 'active' ? product.status !== 'archived' : product.status === status)) &&
    (!type || product.type === type) &&
    `${product.name} ${product.slug}`.toLowerCase().includes(search.toLowerCase()));

  return <section className="overflow-hidden rounded-xl border border-[var(--admin-border)] bg-white">
    <div className="flex flex-wrap items-center gap-3 border-b border-[var(--admin-border)] p-5">
      <label className="relative min-w-48 flex-1">
        <span className="sr-only">Buscar productos</span>
        <Search aria-hidden="true" className="absolute left-3 top-3 h-4 w-4" strokeWidth={1.5} />
        <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar un producto"
          className="min-h-11 w-full rounded-lg border border-[var(--admin-border)] bg-[var(--color-canvas)] pl-10 pr-3 text-sm" />
      </label>
      <label><span className="sr-only">Estado del producto</span>
        <select value={status} onChange={event => setStatus(event.target.value)} className="min-h-11 rounded-lg border border-[var(--admin-border)] px-3 text-sm">
          <option value="all">Todos los estados</option><option value="active">En uso</option>
          {Object.entries(STATUS_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      <label><span className="sr-only">Tipo de producto</span>
        <select value={type} onChange={event => setType(event.target.value)} className="min-h-11 rounded-lg border border-[var(--admin-border)] px-3 text-sm">
          <option value="">Todos los tipos</option>
          {Object.entries(TYPE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      <Link href="/admin/productos/nuevo" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--brand-orange)] px-4 text-sm font-semibold text-white transition hover:brightness-90">
        <Plus aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />Nuevo producto
      </Link>
    </div>
    <p className="px-5 py-3 text-xs text-[var(--brand-gray)]">{visible.length} productos. Abre uno para editar sus datos, inventario e imágenes.</p>
    <ul className="divide-y divide-[var(--admin-border)]">
      {visible.map(product => <li key={product.id}>
        <Link href={`/admin/productos/${product.id}`} className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 transition-colors hover:bg-[var(--color-canvas)]">
          <div><p className="font-semibold text-[var(--brand-gray)]">{product.name}</p>
            <p className="mt-1 text-xs text-[var(--brand-gray)]">{TYPE_LABELS[product.type]} · {product.variants.length} presentación(es)</p>
          </div>
          <div className="text-right text-sm">
            <span className={`rounded-full px-3 py-1 text-xs ${
              product.status === 'archived'
                ? 'bg-[var(--color-canvas)] text-[var(--brand-gray)]'
                : product.status === 'draft'
                  ? 'border border-dashed border-[var(--admin-border)] text-[var(--brand-gray)]'
                  : catalogStateLabel(product) === 'Próximamente'
                    ? 'bg-[#EFEAF6] text-[#4B3B6B]'
                    : catalogStateLabel(product) === 'En el catálogo'
                      ? 'bg-[#EDF3EC] text-[#2C5138]'
                      : 'bg-[#FBEFE3] text-[#8A4B00]'
            }`}>{catalogStateLabel(product)}</span>
            <p className="mt-2 text-xs">{product.variants[0]?.price_cents == null ? 'Precio por definir' : new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(product.variants[0].price_cents / 100)}</p>
          </div>
        </Link>
      </li>)}
    </ul>
    {!visible.length && <p className="p-8 text-center text-sm">No hay productos con estos filtros.</p>}
  </section>;
}
