-- 032 · Estado "Próximamente" en el catálogo.
-- Aditivo e idempotente.
--
-- `coming_soon` mantiene el producto visible en la tienda con el aviso
-- "Disponible próximamente", sin permitir pedidos. Sirve para productos que
-- todavía no tienen stock pero sí queremos anunciar, como el Meditation Kit.

alter table gratitud.products
  add column if not exists coming_soon boolean not null default false;

update gratitud.products
   set coming_soon = true
 where slug = 'meditation-kit'
   and coming_soon is distinct from true;
