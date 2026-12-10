-- 029 · Kit Navidad en el catálogo y botón destacado del encabezado.
-- Aditivo e idempotente. No toca productos existentes.
-- El precio del kit vive también en lib/data/kit-navidad.ts. Si cambia, actualizar ambos.

create schema if not exists gratitud;
create schema if not exists shared;

-- Producto de temporada. sort_order -1 lo deja al inicio de la tienda.
with product as (
  insert into gratitud.products (slug, name, type, description, status, sort_order, coffee_metadata)
  values (
    'kit-navidad',
    'Kit Navidad',
    'kit',
    'Máquina de espresso portátil y bolsa de 250 g del blend Ancestros, en un solo precio. Edición Navidad 2026. El envío se paga contra entrega y el pedido se confirma por WhatsApp.',
    'published',
    -1,
    jsonb_build_object(
      'kind', 'bundle',
      'badge', 'Edición Navidad',
      'includes', jsonb_build_array('Máquina de espresso portátil', 'Blend Ancestros 250 g')
    )
  )
  on conflict (slug) do update
    set name = excluded.name,
        description = excluded.description,
        status = 'published',
        coffee_metadata = excluded.coffee_metadata
  returning id
)
insert into gratitud.product_variants (product_id, name, sku, price_cents, stock_units, status)
select product.id, 'Kit completo', 'KIT-NAV-2026', 19990000, null, 'published'
from product
where not exists (
  select 1 from gratitud.product_variants v
  where v.product_id = product.id and v.sku = 'KIT-NAV-2026'
);

-- Imagen del producto para la grilla de la tienda.
insert into shared.media_assets (url, pathname, mime_type, bytes, alt, brand, kind)
values (
  '/assets/gratitud/productos/kit-navidad/combo-completo.webp',
  'kit-navidad/combo-completo.webp',
  'image/webp',
  197164,
  'Kit Navidad: máquina de espresso portátil y bolsa de 250 gramos del blend Ancestros',
  'gratitud',
  'image'
)
on conflict (url) do nothing;

insert into gratitud.product_media (product_id, media_id, sort_order)
select p.id, m.id, 0
from gratitud.products p
join shared.media_assets m on m.url = '/assets/gratitud/productos/kit-navidad/combo-completo.webp'
where p.slug = 'kit-navidad'
on conflict do nothing;

-- Botón del encabezado. Si el equipo ya lo cambió desde el panel, se respeta.
insert into shared.site_settings (key, value)
values ('header_cta', '{"label":"Kit Navidad","href":"/regalos/kit-navidad","enabled":true}'::jsonb)
on conflict (key) do nothing;
