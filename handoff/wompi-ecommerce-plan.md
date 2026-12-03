# Planificación técnica: E-commerce Gratitud Coffee con Wompi (Colombia)

## Alcance actual vs. fase transaccional

Actualmente el catálogo público opera en modo **solicitud directa por WhatsApp a Felipe**, conservando la configuración real del pedido:
- Selección de presentación (`En grano entero` o `Molido`).
- Técnica de molienda cuando es molido (`V60 / Origami`, `Espresso`, `Moka Italiana`, `AeroPress`, `Prensa Francesa`, `Cold Brew`, `Filtro clásico`).
- Cantidad de bolsas y notas adicionales.

## Capas listas para activar Wompi

1. **Modelo de pedido (`lib/commerce.ts` y `lib/catalog-store.tsx`)**:
   - Cada línea del carrito (`OrderBagItem`) guarda `productId`, `productType`, `presentation`, `beanFormat`, `grindTechniqueId` y `quantity`.
2. **Contratos criptográficos Wompi (`lib/wompi.ts`)**:
   - `buildWompiCheckoutDraft`: convierte la bolsa en un `WompiCheckoutIntentDraft` en `COP`.
   - `computeWompiIntegritySignature`: calcula `SHA256(referencia + montoEnCentavos + moneda + secretoIntegridad)`.
   - `verifyWompiWebhookChecksum`: valida el `checksum` enviado por Wompi usando `signature.properties`, `timestamp` y `WOMPI_EVENTS_SECRET`.
3. **Endpoints servidor**:
   - `POST /api/wompi/checkout-intent`: cuando existan precios unitarios en COP y variables `NEXT_PUBLIC_WOMPI_PUBLIC_KEY`, `WOMPI_INTEGRITY_SECRET` y `WOMPI_EVENTS_SECRET`, devuelve la intención firmada; mientras falten, responde con `mode: "whatsapp_confirmation"` y el enlace prellenado a Felipe.
   - `POST /api/wompi/webhook`: valida eventos `transaction.updated` antes de confirmar orden y descontar inventario en base de datos.

## Siguientes pasos para activar cobro real

1. Confirmar tarifas COP vigentes por referencia en base de datos (Neon/PostgreSQL).
2. Cargar llaves Wompi (`sandbox` o `production`) en variables de entorno del servidor.
3. Persistir órdenes en tabla `orders` (`PENDING`, `APPROVED`, `DECLINED`, `VOIDED`) y descontar stock al recibir `APPROVED` verificado en `/api/wompi/webhook`.
