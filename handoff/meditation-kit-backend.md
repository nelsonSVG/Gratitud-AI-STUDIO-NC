# Meditation Kit backend

Estado local, 4 de diciembre de 2026. Sin migraciones, seed ni despliegue ejecutados en esta tarea.

## Contrato

- `lib/meditation-kit.ts`: `getMeditationKit(): Promise<MeditationKitRuntime | null>`.
- El tipo se importa y reexporta desde `lib/kit-client.ts`, propiedad de la integración de frontend.
- Resultado: `{ product, productId, stockUnits, priceCents, coffeeChoices, defaultCoffeeId }`.
- `productId` es el UUID del catálogo. `coffeeChoices[].id` y `defaultCoffeeId` públicos son slugs.
- No hay fallback al catálogo estático. Kit no publicado, configuración ausente o variante pública ausente devuelve `null`.
- Precio y disponibilidad vienen de la primera variante publicada propia del kit. `null` significa por consulta; cero existencias significa agotado.
- Los cafés seleccionables tienen una variante publicada de 250 g, con existencias distintas de cero. Existencias desconocidas se presentan como pendientes de consulta.
- No se descuentan existencias del café elegido, no hay reserva ni confirmación de pago. El pedido sigue por confirmación en WhatsApp.

## Persistencia y administración

- `023_meditation_kit.sql` es aditiva. `gratitud.kit_settings.product_id` es PK y FK de productos genéricos.
- Configuración completa: `{ content: MeditationKitProduct, allowed_coffee_ids: string[], default_coffee_id: string | null }`.
- Los identificadores persistidos de café son UUID de productos genéricos. Lista vacía permite todos los cafés elegibles. El predeterminado debe pertenecer a la lista cuando esta no esté vacía.
- `kitRepository()`, `getKitSettings(productId)` y `saveKitSettings(productId, input, actor)` exponen lectura y guardado.
- Guardar exige los siete elementos originales, incluido café de 250 g; valida campos editoriales, pertenencia del kit y referencias a cafés publicados. Audita dentro de la misma transacción.
- `/api/admin/products/[id]/kit`: GET con sesión y roles del catálogo; PUT solo owner/admin, protección de origen igual al catálogo y respuesta `{ settings }`.

## Seed optativo

`npx tsx ops/seed-meditation-kit.ts`, únicamente después de autorización para escribir y aplicar 023. Recibe la conexión por entorno; no carga ni imprime archivos de secretos.

Lee exactamente `MEDITATION_KIT` de `lib/data/shared.ts` y las imágenes existentes de `ASSETS.kit`. En una transacción crea el producto publicado, una variante con precio y stock desconocidos, configuración e imágenes. No sobrescribe contenido, existencias ni galerías existentes. El runtime no importa el seed estático.

## Verificación

Pruebas con PostgreSQL simulado: validación editorial, filtros públicos, desconocimiento de stock, permisos, origen, auditoría, rollback y seed. No prueban SQL real, concurrencia de PostgreSQL ni servicios externos.

Verificación de esta entrega: 11 pruebas del kit y 21 regresiones de productos/medios correctas (32 en total); ESLint específico sin errores. TypeScript global quedó bloqueado por rutas y módulos en edición paralela, sin errores reportados en estos archivos del backend.
