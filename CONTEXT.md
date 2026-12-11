# CONTEXT

Bitácora corta del proyecto para agentes. El detalle vive en `handoff/`. Este archivo no sustituye la verificación del código.

## Estado actual

- Aplicación: Next.js 15 App Router en `web/`. Rama `main`. Un solo proyecto Vercel `gratitud`.
- Catálogo de cafés persistido en Neon. Los productos físicos no tienen checkout transaccional: el pedido se cierra por WhatsApp.
- Curso Magia I tiene su propio flujo Wompi, separado del comercio de café.
- Meta Pixel y CAPI del curso están suspendidos en código. No hay GA4 activo.

## Sesión 2026-12-10

Visibilidad del catálogo. Interruptor de producto en el panel y ocultamiento automático de agotados, con la regla en `lib/catalog-availability.ts`. Pentacle quedó apagado en la base y fuera del catálogo público, la tienda y el sitemap, sin borrar su historial.

Precios de Felipe cargados (16 variantes) y visibles en las tarjetas del catálogo. Nuevo estado "Próximamente": segundo interruptor en el panel, se ve en la tienda sin permitir pedidos. Meditation Kit quedó marcado así.

Iconografía original integrada: 33 notas, 7 métodos de preparación y 2 estados, con originales en internal/design/iconografia. Precio de PAPAYO Christmas en $50.000, agotado y visible. Pentacle apagado.

Order bump del Kit Navidad activo en local: otra bolsa de Ancestros por $45.000, desmarcada. Aviso de taza no incluida en hero, sección, preguntas y mensaje de WhatsApp. Biblioteca de skills unificada en ~/.agents con 116 skills y 72 enlaces.

Checkout dedicado en /pedido/kit-navidad sin menú, con pasos, modal de cambio de café y total fijo en móvil. Pendiente: canvas visual, persistir solicitudes y medición, persistir solicitudes de WhatsApp, historial de pedidos y analítica (Pixel, CAPI, GA4) con su vista en el panel.

Carrito editable del Kit Navidad. El paso 2, el resumen y el total permiten subir, bajar y quitar cada línea; la sugerencia acepta cantidad y molienda antes y después de agregarse. Cada bolsa adicional lleva su propia molienda y el carrito se guarda en `localStorage` (`gratitud.kit-navidad.borrador.v1`, 7 días) para retomar el pedido tras una recarga. Un token por borrador evita pedidos duplicados si se pierde la respuesta.

Diálogos y tarjetas de marca. El aviso de borrador pasó a un diálogo con resumen y los tres diálogos del checkout comparten marco (`BrandDialog`, `BrandCard`, `BrandSurface`), con la regla escrita en `handoff/sistema-visual.md`. WhatsApp usa el pictograma de la galería en tarjetas y su glifo oficial en botones. La landing nombra la recogida como "Recogida sin costo en Gratitud Coffee" y "Cómo llegar" abre el punto en Google Maps. La miniatura borrosa del paso 3 se corrigió con `sizes` por tamaño real. Commit local, sin push al cerrar esta nota.

## Sesión 2026-12-09

Se construyó la oferta de temporada y el sistema de iconografía.

- Precio publicado: `$199.900` (antes `$185.000` por lanzamiento). Se define en `lib/data/kit-navidad.ts`.
- Producto renombrado a `Kit Navidad`. Ruta `/regalos/kit-navidad`. Se retiró "Kit Espresso Viajero" de código, rutas y copy.
- Landing con hero de producto dominante, badge de edición, urgencia honesta y tres CTAs. Sección de home con el mockup del kit.
- Iconografía: 12 SVG de línea a `currentColor`, 23 pictogramas WebP con originales PNG.
- `lib/asset-registry.ts` es la fuente de verdad de recursos. `handoff/recursos-visuales.md` explica las reglas.
- Descargas de marca en `/admin/branding`.
- Verde eliminado de código: `#34483C` a `#444444`, `#27372D` a `#082B3D`, estados `green-*` a petróleo.
- Botón del encabezado editable en `/admin/ajustes/header-cta`, guardado en `shared.site_settings` (`header_cta`).
- Kit Navidad publicado en el catálogo de productos. `/tienda/kit-navidad` redirige a la landing.
- Logística rediseñada: banda naranja con tres bloques, dirección real, enlace a Google Maps y a WhatsApp. Seis pictogramas nuevos de logística en `public/assets/gratitud/iconos/pictogramas/`.
- El pedido ahora elige entre envío a domicilio y recogida en Gratitud. El envío pide ciudad y dirección; la recogida muestra el local y no pide datos de envío.
- CTA unificado a "Pedir mi kit" en home y landing.

## Decisiones vigentes

1. Gratitud siempre naranja `#FF6100`. Almas siempre dorado `#856632`.
2. Un grabado grande por viewport. Pictogramas de 56 a 96 px. Iconos de línea de 16 a 32 px. Lucide para acciones.
3. El precio se muestra en un solo lugar y sin ancla falsa. No hay precios por separado de máquina ni bolsa.
4. No se promete compra en línea para el kit. El CTA es WhatsApp con pedido precargado.
5. `Purchase` no se cuenta al enviar pedido, solo al confirmar entrega y pago.
6. Escasez solo con datos reales. `unitsLeft` y `lastOrderDate` vacíos muestran "Mientras dure la temporada". Sin contadores ni fechas inventadas.
7. CTAs en primera persona y con verbo de acción: "Pedir mi combo", "Pedir con otro café". Nada de "Ver más" ni "Conocer".
8. El producto ocupa siete de doce columnas en el hero y es el elemento de mayor peso visual después del titular.
9. El botón del encabezado lo controla el equipo, no el código. Destino interno validado, visible y editable sin desplegar.
10. El precio público del kit sale de `lib/data/kit-navidad.ts`. La base guarda el mismo valor para el panel; si cambia, actualizar ambos.
11. Todo diálogo y tarjeta destacada de Gratitud Coffee sigue la receta de `handoff/sistema-visual.md`: un botón por línea, pictogramas de la galería desde 32 px, Lucide solo para acciones y el glifo oficial de WhatsApp en botones y enlaces pequeños.
12. La recogida se nombra por el local ("Recogida en Gratitud Coffee") y debajo la dirección. Los enlaces de ubicación abren el punto en Google Maps (`VENUE.mapsSearch`), no la ruta.

## Pendientes que bloquean

1. Garantía y marca de la máquina de espresso, a cargo de Felipe.
2. Transportadora que acepte recaudo contra entrega.
3. Precio de la bolsa de Ancestros sola, para activar order bumps.
4. Auditar `accentColor` en base de datos: el verde ya no está en código, pero puede seguir guardado.
5. Fecha límite de despacho en diciembre.

## Cómo trabajar

Leer `handoff/README.md`, `handoff/sistema-visual.md` y `handoff/recursos-visuales.md` antes de tocar UI. No leer `.env` ni secretos. No desplegar sin autorización explícita.
