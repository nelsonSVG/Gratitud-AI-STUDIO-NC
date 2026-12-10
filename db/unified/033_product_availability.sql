-- 033 · Estado de disponibilidad del producto.
-- Aditivo, idempotente y reversible desde el panel.
--
-- Un solo campo reemplaza el booleano `coming_soon` para no tener dos fuentes
-- de verdad. Valores públicos:
--   available   -> se vende si hay existencias; se oculta si todas están en cero
--   coming_soon -> visible con aviso "Disponible próximamente", sin pedidos
--   sold_out    -> visible con aviso "Agotado", sin pedidos

alter table gratitud.products
  add column if not exists availability text not null default 'available';

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'gratitud' and table_name = 'products' and column_name = 'coming_soon'
  ) then
    execute $mig$
      update gratitud.products
         set availability = 'coming_soon'
       where coming_soon = true and availability = 'available'
    $mig$;
    execute 'alter table gratitud.products drop column coming_soon';
  end if;
end $$;

alter table gratitud.products drop constraint if exists products_availability_check;
alter table gratitud.products
  add constraint products_availability_check
  check (availability in ('available', 'coming_soon', 'sold_out'));

-- PAPAYO Christmas Edition: se agotó y se mantiene visible. Da credibilidad.
update gratitud.products
   set availability = 'sold_out'
 where slug = 'papayo-christmas-edition'
   and availability is distinct from 'sold_out';

-- Meditation Kit: todavía no hay existencias, pero queremos anunciarlo.
update gratitud.products
   set availability = 'coming_soon'
 where slug = 'meditation-kit'
   and availability is distinct from 'coming_soon';
