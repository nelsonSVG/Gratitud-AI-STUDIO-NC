# Pendientes de Gratitud Coffee

Actualizado: 10 de diciembre de 2026.
Estado: cambios en local (`localhost:3010`), sin desplegar la última tanda.

## A. Skills compartidas

Completado:
- Biblioteca canónica en `~/.agents/skills` con 116 skills.
- Instaladas ocho comerciales de Marketing Skills y tres marcos de Wondelai, con commit fijado y licencia.
- `direct-response-commerce` recuperada al canónico.
- 72 enlaces a OpenCode, Claude, Hermes, OpenClaw, ZCode y Antigravity.
- Manifiesto en `~/.agents/SKILLS-LIBRARY-MANIFEST.md` y respaldo en `~/.agents/backups/2026-12-10/`.

Pendiente:
1. **Probar la carga en cada cliente.** Abrir sesión nueva en OpenCode, Claude Code, Hermes, OpenClaw, ZCode, Antigravity y Codex, y confirmar que la skill aparece y se activa sin nombrarla.
2. **Crear `funnel-research`.** Investigación de ofertas competidoras con evidencia, fuente y fecha.
3. **Ampliar `direct-response-commerce`.** Complementarios, agregar contra reemplazar, físico y digital.
4. **Resolver la copia duplicada de `direct-response-commerce`** en OpenCode: hoy conviven la carpeta física y el enlace.

## B. Pedidos y clientes

5. **Persistir solicitudes de WhatsApp.** Guardar qué se pidió, con un código, antes de abrir el chat.
6. **Historial con estados.** Enviada, contactada, confirmada, entregada, descartada.
7. **Inventario con cantidades.**
8. **Panel de pedidos.**

## C. Medición

9. **Meta Pixel de Gratitud.**
10. **Conversions API.**
11. **Google Analytics 4.**
12. **Eventos propios.**
13. **Vista de métricas en el panel.**
14. **Consentimiento y su retiro.**

## D. Catálogo y presentación

15. **Ilustraciones con transparencia real.** El Buda y los grabados son JPG sin alfa.
16. **Traducir las notas que están en inglés.**
17. **Cambiar disponibilidad desde el listado del panel.**

## E. Oferta y funnels

Completado:
- Flujo dedicado en `/pedido/kit-navidad`, en tres pasos: kit, súmale, confirma. Los CTA del kit llevan ahí y la ruta anterior redirige.
- Cambio de café con diferencia de precio: resta el valor de Ancestros y suma el elegido.
- Bolsas extra de cualquier café con cantidad, más upsell de café de competencia y downsell de un café más barato.
- Precio en servidor: `POST /api/funnel/kit-navidad/quote`. El mensaje de WhatsApp se arma desde esa cotización.
- Motor versionado: tablas `gratitud.funnels` y `gratitud.funnel_versions`, con publicación, rollback y auditoría.
- Panel en `/admin/funnels` para editar ofertas, guardar borrador, publicar y revertir.
- Checkout con layout propio, estado persistente entre pasos y stepper que permite volver y avanzar a pasos completados. Si falta un dato, modal con la lista exacta.
- Persistencia del pedido en `shared.orders` antes de abrir WhatsApp, solo con este canal por ahora.
- Panel `/admin/pedidos` con detalle, estados, pago aparte y ficha de despacho para la transportadora.
- Notificaciones internas con campana y tarjeta de Gracia en el inicio.
- Regla nueva en la skill `direct-response-commerce`: todo funnel se construye así.

Pendiente:
18. **Canvas visual del funnel.** Hoy el panel edita las reglas con un formulario, no con nodos.
19. **Wompi.** Integrar la pasarela reutilizando `lib/wompi.ts`, con webhook y conciliación. Hoy no hay pago en línea.
20. **Resend.** Cargar llaves, remitente y correo del equipo para que Gracia avise por correo.
21. **Guía automática de la transportadora.** Hoy la ficha se copia o se imprime; falta generar guía y sticker desde el panel.
22. **Captura de leads de Gratitud.** La pestaña existe y lee `shared.leads`; falta el primer formulario de captura (por ejemplo, aviso de reposición).

## F. Operación del Kit Navidad

Completado:
- Aviso explícito de que la taza no está incluida, en el hero, en "Qué incluye", en las preguntas y en el mensaje de WhatsApp.

Pendiente:
23. **Garantía y marca de la máquina.**
24. **Transportadora y recaudo.** Confirmar si al recibir se paga solo el envío o también el pedido.
25. **Costo del envío.** Definir tarifa por ciudad y si entra en el pago en línea cuando se active Wompi.
26. **Tiempos de entrega.** No publicar plazos hasta acordarlos con Felipe y la transportadora.
27. **Fecha límite de despacho de diciembre.**

## G. Cursos y Almas

28. **Cohorte vigente de Magia I.**
29. **Entrega digital protegida.**
30. **Reintento de correo tras un pago aprobado.**
31. **Unificar leads del Arcano en `shared.leads`.** Hoy viven en `leads_arcano` y se ven en `/admin/leads`.
32. **Formación académica de Felipe (Almas).** La página `/sobre-mi` quedó con un espacio reservado. Falta que Felipe entregue títulos, fechas y detalle para publicar esa sección sin inventar datos.
33. **Audio directo del podcast Interiormente.** La web ya embebe Spotify (show `63kFRY3r9w4KNoZRu8jXSm`). Si Felipe entrega un archivo .mp3, se carga en `directAudioUrl` de `lib/data/almas-podcast.ts` y aparece el reproductor propio.
34. **Pies de foto de la galería de Experiencias.** Las cuatro fotos actuales describen el salón y el encuentro; faltan nombres y fechas que Felipe pueda dictar para cada registro.

## Notas de estado

- Precios cargados: 17 variantes, incluida PAPAYO Christmas en `$50.000`.
- Pentacle: apagado.
- Meditation Kit: Próximamente.
- PAPAYO Christmas Edition: Agotado, visible.
