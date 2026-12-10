-- 035 · Precio de PAPAYO Christmas Edition.
-- Aditivo e idempotente. El café sigue agotado y visible; solo se publica su
-- precio confirmado por Felipe: 50.000 COP.

update gratitud.product_variants v
   set price_cents = 5000000
  from gratitud.products p
 where v.product_id = p.id
   and p.slug = 'papayo-christmas-edition'
   and v.status = 'published'
   and v.price_cents is distinct from 5000000;

-- Pentacle queda definitivamente apagado: el Decaf vive en OMBLIGÓN Decaf.
update gratitud.products
   set status = 'archived', availability = 'available'
 where slug = 'pentacle-ombligon-decaf'
   and status <> 'archived';
