# Planificación técnica: E-commerce Gratitud Coffee con Wompi (Colombia)

## Alcance actual vs. fase transaccional

Actualmente el catálogo público opera en modo **solicitud directa por WhatsApp a Felipe**, conservando la configuración real del pedido:
- Selección de presentación (`En grano entero` o `Molido`).
- Técnica de molienda cuando es molido (`V60 / Origami`, `Espresso`, `Moka Italiana`, `AeroPress`, `Prensa Francesa`, `Cold Brew`, `Filtro clásico`).
- Cantidad de bolsas y notas adicionales.

## Base técnica disponible, cobro real pendiente

1. **Modelo de pedido (`lib/commerce.ts` y `lib/catalog-store.tsx`)**:
   - Cada línea del carrito (`OrderBagItem`) guarda `productId`, `productType`, `presentation`, `beanFormat`, `grindTechniqueId` y `quantity`.
2. **Contratos criptográficos Wompi (`lib/wompi.ts`)**:
   - `buildWompiCheckoutDraft`: convierte la bolsa en un `WompiCheckoutIntentDraft` en `COP`.
   - `computeWompiIntegritySignature`: calcula `SHA256(referencia + montoEnCentavos + moneda + secretoIntegridad)`.
   - `verifyWompiWebhookChecksum`: valida el `checksum` enviado por Wompi usando `signature.properties`, `timestamp` y `WOMPI_EVENTS_SECRET`.
3. **Endpoints servidor**:
    - `POST /api/wompi/checkout-intent`: permanece en `mode: "whatsapp_confirmation"` y `wompiReady: false`, incluso con llaves configuradas. Ignora el monto enviado por el cliente: el borrador conserva `amountInCents: null` y `pricingStatus: "pending_commercial_prices"`. No entrega firma ni llave pública; devuelve el enlace prellenado a Felipe.
    - `POST /api/wompi/webhook`: solo verifica el checksum del payload y devuelve los datos del evento con `persisted: false`. No confirma órdenes, no persiste pagos ni descuenta existencias. La conciliación transaccional sigue pendiente.

El catálogo y la bolsa siguen en estado local de React. La configuración de llaves no habilita cobros: faltan precios autoritativos del servidor y persistencia de pedidos.

## Siguientes pasos para activar cobro real

1. Confirmar tarifas COP vigentes por referencia en base de datos (Neon/PostgreSQL).
2. Calcular el total en el servidor a partir de referencias, cantidades y precios persistidos; nunca firmar un monto recibido del cliente.
3. Persistir órdenes en tabla `orders` (`PENDING`, `APPROVED`, `DECLINED`, `VOIDED`) antes de emitir una intención de pago.
4. Implementar conciliación idempotente en `/api/wompi/webhook`, verificando orden, referencia, monto y moneda antes de confirmar pago y descontar stock.
5. Configurar llaves de sandbox mediante el camino autorizado, probar el flujo completo y habilitar cobros solo después de validar las capas anteriores. La configuración productiva y su activación siguen pendientes.

## Registro de corrección de release

2 de diciembre de 2026: se elimina la emisión de intenciones firmadas desde montos del cliente. Los helpers criptográficos se conservan para pruebas y trabajo futuro. La regresión local se verifica con `npx tsx --test lib/wompi-release.test.ts`: fallback con valores sintéticos configurados y monto positivo, y rechazo de colecciones de productos vacías o malformadas. No se consultaron credenciales ni se verificó un pago productivo.
