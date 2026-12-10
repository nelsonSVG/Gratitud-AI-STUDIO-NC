-- 031 · Precios confirmados por Felipe (10 de diciembre de 2026).
-- Aditivo e idempotente. Solo actualiza importes de variantes publicadas.
-- El precio vive en gratitud.product_variants.price_cents (centavos de COP).
--
-- Cafés de 250 g según catálogo; los cinco cafés de competencia son de 150 g.
-- PAPAYO Christmas Edition no tiene precio confirmado y queda como está.

with precios(slug, price_cents) as (
  values
    ('ancestros-blend',            4500000),
    ('golden-blend',               6000000),
    ('asis-blend',                 6000000),
    ('hermetic-bourbon-sidra',     6500000),
    ('anubis-bourbon-amarillo',    6500000),
    ('samsara-ombligon',           7500000),
    ('ombligon-decaf',             7500000),
    ('dharma-geisha',              8500000),
    ('sacred-typica-mejorado',     9500000),
    ('sidra-hidrohoney',           9500000),
    ('papayo-hidrohoney',          9500000),
    ('competencia-papayo',        13000000),
    ('competencia-sl28',          13000000),
    ('competencia-bourbon-aji',   14500000),
    ('competencia-sudan-rume',    17500000),
    ('competencia-geisha',        17500000)
)
update gratitud.product_variants v
   set price_cents = precios.price_cents
  from precios
  join gratitud.products p on p.slug = precios.slug
 where v.product_id = p.id
   and v.status = 'published'
   and v.price_cents is distinct from precios.price_cents;
