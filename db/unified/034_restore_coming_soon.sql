-- 034 · Compatibilidad temporal con el código publicado.
--
-- La migración 033 reemplazó `coming_soon` por `availability`. El despliegue
-- público todavía lee `coming_soon`, así que la columna se restaura para no
-- romper la tienda hasta publicar la versión nueva.
--
-- Es una columna puente: el código nuevo no la usa. Se puede eliminar en una
-- migración posterior, después del despliegue.

alter table gratitud.products
  add column if not exists coming_soon boolean not null default false;

update gratitud.products
   set coming_soon = (availability = 'coming_soon')
 where coming_soon is distinct from (availability = 'coming_soon');
