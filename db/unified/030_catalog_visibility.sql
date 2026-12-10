-- 030 · Visibilidad del catálogo.
-- Aditivo e idempotente. No borra productos ni historial.
--
-- Regla: un producto apagado usa status = 'archived' y deja de mostrarse en la
-- tienda. El catálogo público también oculta lo que esté agotado en todas sus
-- presentaciones (stock_units = 0). Stock nulo significa "por confirmar" y no
-- se trata como agotado.

-- Pentacle se retira de la venta por pedido del negocio. Se conserva como
-- apagado para no perder sus etiquetas, medios ni historial. Puede volver a
-- encenderse desde /admin/productos.
update gratitud.products
   set status = 'archived'
 where slug = 'pentacle-ombligon-decaf'
   and status <> 'archived';
