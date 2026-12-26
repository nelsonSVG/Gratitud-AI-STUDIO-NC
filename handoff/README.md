# Handoff de la aplicación

## Estado vigente (verificado el 2026-12-25)

Esta sección manda sobre cualquier nota fechada anterior que diga "en local", "sin push" o "pendiente de publicación". Esas notas describen el momento en que se escribieron y se conservan como historial.

- Repositorio: `web/` es la aplicación activa (`nelsonSVG/Gratitud`, rama `main`, única que publica producción). El último commit funcional es `0a31ec5` ("Corregir busqueda y pausa del reproductor de Interiormente", 2026-12-16 22:25), verificado el 2026-12-25 igual en local, en `origin/main` y en el respaldo `nelsonSVG/Gratitud-AI-STUDIO-NC`, con el árbol limpio y sin commits pendientes en ningún sentido. Los commits posteriores de solo documentación no cuentan como cambio funcional: no alteran la aplicación y `deploy.yml` los ignora.
- Publicación: los jobs Deploy `49967461932` y Backup `49967461822` terminaron en verde para `0a31ec5` (2026-12-17 UTC). Comprobado en vivo el 2026-12-25: `www.gratitud.shop` responde 200, `/admin` redirige 307 al login, `/almas` redirige 308 a `almasengratitud.com`, y `www.almasengratitud.com` responde 200.
- Pruebas: `npm test` rehecho el 2026-12-25 en este Mac sobre `0a31ec5`: 344 pruebas, todas en verde.
- Alcance ya integrado y publicado, posterior a `f8e7916`: la actualización de Almas desde el prompt de Felipe (`8f16809`), la corrección de portapapeles (`7a301f9`), el podcast en modo claro con atajos de servicios (`82bc708`), el reproductor flotante de Spotify con el collage y el visor del Espacio (`559a69d`), el reproductor propio con la retícula del Espacio (`2398e78`) y las correcciones de búsqueda y pausa (`0a31ec5`). El checkout publicado con `f8e7916` también quedó atrás: ya no hay iteración de checkout "solo en local".
- Google AI Studio: el flujo de ida y vuelta quedó documentado en `handoff/ai-studio.md` (revisión base obligatoria, secretos solo con nombres, gates en local, integración a `main` solo desde local). Hecho probado en este proyecto: iterar con prompt o exportación en Studio e integrar en local. Pendiente de confirmar con la sesión de Nelson: qué repositorio tiene vinculado Studio y si su ida y vuelta por Settings > GitHub funciona aquí. Hoy no existe puente de datos sintéticos en Gratitud.
- Entrada para cualquier agente: `AGENTS.md`, `CONTEXT.md`, esta sección, `handoff/ai-studio.md`, `handoff/sistema-visual.md` y `handoff/recursos-visuales.md`. Contrastar siempre con `git status` y `git log`.

## Actualización web de Almas en Gratitud desde el prompt de Felipe (16 de diciembre de 2026)

Integrado, subido y publicado el mismo 2026-12-16 (commits `8f16809` a `0a31ec5`; Deploy y Backup en verde). La frase original "sin push ni publicación" quedó corregida aquí el 2026-12-25. Fuente: `Prompt_actualizacion_web_Almas_en_Gratitud.docx` y cinco fotos entregadas por Felipe, con correcciones del usuario en la sesión: el bloque de portada era el de siete caminos, Experiencias conserva solo el Ritual de Solsticio de Invierno (Inauguración de Armonía sigue en la agenda de Gratitud Coffee), la sección se sigue llamando Almas aliadas y la foto con la carta de tarot es la imagen del podcast.

- Rutas: `/sobre-mi` reemplaza a `/felipe`. En producción, `/felipe` y los enlaces `/almas/felipe` redirigen 308 a `/sobre-mi`; en local, la página `/felipe` redirige relativa. `/aliadas` no cambia. Formación sigue enlazando directo a `/magia-i`.
- Portada nueva en cuatro bloques: hero con "Un espacio para sanarte y expandir tu conciencia", la frase "El autoconocimiento genera soberanía interior" y el emblema dorado; sección propia del podcast Interiormente con foto, descripción oficial de Spotify y reproductor embebido; sección propia del Espacio de Gratitud con las fotos de la galería, dirección, horarios, Cómo llegar y Waze desde `lib/venue.ts`; y seis tarjetas de acceso (Sobre mí, Servicios, Experiencias, Formación, Podcast, Almas aliadas) en tres columnas. Salieron de la portada la banda 2027, trayectoria, servicios, Almas Aliadas, Magia I, solsticio y Meditation Kit.
- Podcast: show verificado en Spotify, `https://open.spotify.com/show/63kFRY3r9w4KNoZRu8jXSm`, embed `open.spotify.com/embed/show/63kFRY3r9w4KNoZRu8jXSm`. Datos en `lib/data/almas-podcast.ts`, con `directAudioUrl` en null hasta que Felipe entregue un archivo de audio. La foto del podcast es `public/assets/almas/fotos/podcast-felipe-carta.jpg`, reencodificada sin metadatos.
- Experiencias: solo eventos de Almas (`organizerBrand === 'almas'`), sin filtro ni calendario rápido. Galería nueva con mosaico editorial y visor (`components/almas/AlmasGallery.tsx`), alimentada por `lib/data/almas-gallery.ts`; las cuatro fotos nuevas quedaron sin EXIF ni GPS en `public/assets/almas/galeria/` y son las mismas que usa la sección del Espacio en la home.
- Sobre mí: textos nuevos del prompt, "Pedir una consulta" como acción principal y "Ver servicios" como secundaria. Salieron "Acompañamiento contemplativo, no clínico" y las tarjetas de Teología, Filosofía y Oficio. Queda una sección Formación académica con espacio reservado hasta que Felipe entregue su información.
- Servicios: título "Servicios", línea "Siete líneas de acompañamiento guiadas por Felipe Trujillo", las siete fichas intactas y el llamado final "Modalidad virtual y presencial".
- Almas aliadas: presentación nueva del prompt, tres líneas de colaboración (salió "Círculos, sonido y talleres temáticos" de `ALMAS_ALIADAS_PILLARS`), oficios artesanales como tienda virtual y llamado "Comparte tu proyecto" hacia el formulario de WhatsApp existente.
- Verificación: 341 pruebas, TypeScript sin errores, lint sin errores (10 avisos preexistentes), build correcto. Navegador local en `almas.localhost:3010` a 1440 y 390 px: rutas 200, redirecciones comprobadas, sin scroll horizontal, sin errores de consola, embed de Spotify presente, visor de galería abierto, avanzado con el botón siguiente y cerrado con Escape.
- Pendiente: información académica de Felipe, archivo de audio directo del podcast si se quiere reproductor propio y pies de foto con nombre y fecha para la galería. La publicación ya ocurrió, ver "Estado vigente".
- Corrección de portapapeles: `lib/clipboard.ts` (`copyTextToClipboard`) nunca lanza; si el navegador niega `writeText` (NotAllowedError, frecuente en vista previa embebida), intenta el respaldo con textarea y devuelve false para que la interfaz pida copiar a mano. Lo usan la bolsa de Gratitud, el panel (medios y pedidos) y los diálogos de pago y recuperación de Almas. Antes, `TestWelcomeForm` llamaba `writeText` sin capturar el rechazo y el overlay de desarrollo mostraba el Runtime Error. Prueba nueva en `lib/clipboard.test.ts`; total 342 pruebas en verde.
- Ajustes pedidos por el usuario (16 de diciembre de 2026, en local): la sección del podcast en la home pasó a modo claro (sin fondo nocturno), con la ilustración dorada del micrófono, icono de audífonos y el titular "Podcast Interiormente". Volvieron los atajos de servicios a la home y a Sobre mí con el componente compartido `AlmasServicesShortcuts` (ilustraciones en ratio 1:1, descripción breve y "Consultar una sesión" por servicio, más tarjeta de orientación). En Servicios, "Modalidad virtual y presencial" ya no es una tarjeta como las demás: es una banda centrada aparte con insignias Virtual y Presencial. El visor de la galería también pasó a fondo claro.
- Reproductor único de Spotify (IFrame API): el embed oficial de show solo muestra el episodio más reciente, sin lista, así que la tarjeta "Últimos episodios" (`PodcastEmbed`) es una lista propia de cinco episodios y todas las filas cargan en un solo controlador de Spotify (`components/almas/PodcastPlayer.tsx`, montado en `app/almas/layout.tsx`). El controlador vive en una barra flotante siempre visible en las páginas de la marca, con play/pausa, anterior, siguiente, enlace a Spotify y botón de minimizar; al dar play en un episodio, los demás se detienen solos porque hay un solo audio. El SDK vigente se carga desde `https://open.spotify.com/embed/iframe-api/v1` (la ruta `/sdk.js` responde 404) y entrega el API como argumento de `window.onSpotifyIframeApiReady`. Al publicar un episodio nuevo, se agrega arriba en `ALMAS_PODCAST_EPISODES` (`lib/data/almas-podcast.ts`) y sale el último de la lista; la actualización automática total requeriría el RSS de Acast, que no está publicado en índices públicos. Verificación en navegador: siguiente cambió el episodio cargado y play/pausa respondieron con un solo iframe activo.
- Espacio de Gratitud Coffee en la home: retícula editorial alineada (`EspacioGallery`): la foto vertical de Felipe con guitarra completa a la izquierda ocupando dos filas (9:16) y, a su derecha, el salón arriba y la mesa de trabajo un poco más abajo. Cualquiera de las tres abre el visor compartido `PhotoLightbox` con tira de miniaturas que recorre las 12 fotos de `lib/data/espacio-photos.ts` (las 4 de los encuentros, el salón, la barra y el café reales de Gratitud Coffee). La Galería de Experiencias usa el mismo visor. Verificación: 344 pruebas, TypeScript, lint sin errores y build correctos; navegador a 1440 y 390 px sin errores de consola ni imágenes rotas.
- Reproductor con interfaz propia (reemplaza la tarjeta azul visible del embebido): la barra flotante ahora es una tarjeta clara centrada abajo, con la foto de acuarela de Felipe, el sello "Podcast Interiormente", el título del episodio, anterior, play/pausa, siguiente, el logo oficial de Spotify como botón circular con reborde dorado y minimizar. El embebido oficial de Spotify queda como motor de audio oculto dentro de la vista (contenedor fijo que envuelve al div que el SDK reemplaza, para conservar la posición). La tarjeta "Últimos episodios" emula las tarjeticas del embebido real en estilo claro: carátula de acuarela, sello dorado, título, fecha y duración, logo oficial de Spotify en un solo botón circular con reborde dorado a un lado y el play al otro. Mientras un episodio carga, el botón muestra un spinner y una línea de carga animada (`podcast-loading-bar` en `app/globals.css`) en la fila y en la barra, en vez de saltar directo a pausa; si el audio no confirma en 7 segundos, la animación se apaga. En móvil la flotante se compacta a título y botones (sin carátula, sin sello, sin fecha, sin logo externo y sin horas), sube sobre el botón de Alma y su línea de tiempo va centrada y angosta para no solapar a Alma en ningún momento. Verificación en navegador: al dar play en una fila distinta, el episodio cargó y el tiempo avanzó (0:02 a 0:07 con pausa visible); siguiente cambió de episodio y play/pausa respondieron con un solo iframe activo.
- Correcciones de búsqueda y pausa (reportadas por el usuario en producción): el IFrame API recibe la posición de búsqueda en segundos, no en milisegundos (enviar milisegundos saltaba al final y al pausar reiniciaba). La búsqueda ahora es con arrastre real (pointerdown/move/up con captura), el destino se fija con el valor del arrastre sin recalcularlo al soltar, los reportes viejos del reproductor se ignoran durante 2 segundos tras buscar si están lejos del destino, y ya no hay reintentos automáticos de play que pisen una pausa del usuario (se quitaron el play forzado a los 2,5 s y el encadenado tras cargar; el arranque confirma con el evento `playback_update`). Verificado en navegador: búsqueda al 50% cayó en 8:15 y siguió avanzando (8:19, 8:23); pausa estable en 8:23 sin reiniciar. El visor `PhotoLightbox` se portaliza a `document.body` porque las animaciones con transform de la página encerraban el `fixed` dentro de la sección; ahora sí tapa toda la ventana con fondo oscuro difuminado, como el de la Galería. La sección del Espacio ensanchó sus fotos (texto en 4 columnas, fotos en 8).

## Iteración del checkout, pendiente de publicación

- En el paso 2, la sugerencia y los cafés adicionales comparten una tarjeta blanca. Se conserva la alternativa tras rechazar y el selector para agregar otros cafés. Las dos variantes existentes prueban nuevos titulares.
- Los pictogramas de superficies compartidas dejan el círculo naranja; los sobretítulos pasan a naranja y mayor tamaño. Los modales tienen fondo blanco y cabecera cálida tenue. El selector de café usa textos y miniaturas más grandes, sin sobretítulo redundante.
- El diálogo para retomar centra el regalo y el título, y reutiliza la lista del total para mostrar productos, imágenes, molienda y precios. Mantiene la entrega y la confirmación antes de vaciar.
- La marca de agua Phi se extiende desde la cabecera hacia la descripción y se desvanece sobre blanco. En el paso 2, un separador y un botón con borde naranja distinguen la opción de agregar otro café. Se recuperó el texto sobre estrenar la máquina, descubrir sabores y guardar café.
- Ajuste de lectura en local: descripciones principales de 16 px, detalles secundarios de 14 px y controles de molienda sin partir etiquetas. La introducción invita a estrenar la máquina espresso con nuevos sabores, guardar café o compartirlo.
- Publicado con el commit `f8e7916`. Corrección del 2026-12-25: la nota original decía "en local, sin publicar" y quedó superada por esa publicación.

## Diálogos y tarjetas de marca, iconos de WhatsApp y entrega en la landing (10 de diciembre de 2026)

Implementado en local y verificado en navegador a 390 y 1440 px. Commit local, sin push y sin despliegue al momento de escribir esta sección.

- Imagen borrosa en "Revisa tu pedido": la miniatura del kit pedía un archivo de 64 px (`sizes="32px"`) para una caja de 80 px. Ahora cada miniatura declara su tamaño real (80 px en la tarjeta, 32 px en el total); a densidad 3 el navegador elige el archivo de 256 px.
- Retomar el pedido deja de ser un aviso pegado al stepper y pasa a un diálogo con el resumen: kits, bolsas, oferta, entrega y total. "Retomar mi pedido" cierra; "Empezar de nuevo" abre la confirmación de vaciar encima.
- Los diálogos de decisión (falta un dato, vaciar, retomar) comparten marco: insignia naranja con pictograma, símbolo Phi de marca de agua y botones de una sola línea. La especificación quedó como regla en `handoff/sistema-visual.md`, sección "Diálogos y tarjetas de marca".
- La misma receta llegó al selector de café, a "¿Sumamos algo a tu pedido?", a la tarjeta de sugerencia, al resumen de entrega, a "Confirmas por WhatsApp", al aviso de pedido guardado y a la cabecera de la bolsa del catálogo.
- Iconos: pictogramas de la galería (`BrandPictogram`) en las insignias, iconos de línea de marca (`BrandIcon`) en las filas del resumen y Lucide solo para acciones. WhatsApp usa el pictograma `whatsapp` de la galería en la tarjeta "Confirmas por WhatsApp" y el glifo oficial (`WhatsAppIcon`) en los botones "Confirmar por WhatsApp" y "Abrir WhatsApp". El resto de enlaces de WhatsApp de Gratitud y del footer dejaron el globo de chat genérico.
- Landing `/regalos/kit-navidad`: el envío y la recogida de "Pide tu kit" ya no van en una tarjeta, son dos columnas bajo la foto. Dice "Recogida sin costo en Gratitud Coffee" con la dirección. "Cómo llegar" (ahí y en "Tu café, a tu manera") abre el punto de Gratitud Coffee en Google Maps (`VENUE.mapsSearch`), no la ruta. El enlace de recogida dice "Quiero recoger mi kit en Gratitud" y su mensaje pide día y horario.
- Mensajes de pedido por WhatsApp: "Entrega: Recogida en Gratitud Coffee" con el lugar y la pregunta por día y horario. La nota de envío, la pregunta frecuente, el listado del hero, la sección del home y las respuestas de Gracia nombran el local en vez de solo el barrio.
- Componentes nuevos en `components/gratitud/`: `BrandSurface.tsx`, `BrandDialog.tsx`, `BrandCard.tsx`, `useModalBehavior.ts` y `checkout/RestoreDraftDialog.tsx`. Se eliminaron `checkout/DraftNotice.tsx` y el marco provisional `checkout/CheckoutDialog.tsx`.
- Verificación: 339 pruebas, TypeScript sin errores, lint sin errores (10 avisos preexistentes de `<img>`), build correcto y detector de diseño sin hallazgos. Navegador local: 10 rutas de Gratitud a 390 y 1440 px sin errores de consola, sin desplazamiento horizontal ni imágenes rotas. Diálogos con foco, Escape y Tab comprobados; el botón "Confirmar por WhatsApp" cabe hasta 320 px.
- Pendiente: si existe el enlace de compartir del perfil de Google Business, reemplaza `VENUE.mapsSearch` para abrir el punto exacto. Almas Magia, el visor de obras y el panel no usan la regla todavía.

## Carrito editable y borrador del Kit Navidad (10 de diciembre de 2026)

Publicado en `main` con el commit `7c0848a` y servido en producción: el remoto apunta a ese commit y `/pedido/kit-navidad` responde 200 con ese código. Sin migraciones.

- El carrito deja de ser una lista fija: el paso "Súmale", el resumen "Revisa tu pedido" y el panel "Total de productos" permiten subir, bajar y quitar líneas. Quitar muestra un aviso con "Deshacer" durante 7 segundos; el modal de confirmación queda solo para "Empezar de nuevo".
- El kit base nunca baja de 1. La acción secundaria "Empezar de nuevo" pide confirmación y devuelve el pedido al paso 1.
- La sugerencia de café ahora pregunta cuántas bolsas antes de aceptar y deja elegir molienda. Después de aceptada se queda en pantalla para subir, bajar, cambiar la molienda o quitarla.
- Cada bolsa adicional lleva su propia molienda. La línea del pedido, el mensaje de WhatsApp, el correo y el panel usan la molienda de cada bolsa; el kit conserva una molienda propia. Cambiar una bolsa a una molienda que ya existe suma cantidades en una sola línea.
- Borrador en `localStorage` con clave `gratitud.kit-navidad.borrador.v1`, esquema 1 y vencimiento a 7 días: carrito, molienda, entrega, ciudad, dirección, nota, nombre, teléfono y correo. Al recargar se restaura el paso y se abre un diálogo con el resumen (antes un aviso discreto, reemplazado en la sección anterior). Se borra al confirmar el pedido.
- Al restaurar, el borrador se sanea contra el catálogo vigente: quita cafés que ya no existen, mezcla duplicados y ajusta cantidades a los límites publicados.
- Duplicados: el navegador genera un token por borrador y lo envía al guardar. El servidor busca `metadata->>'clientToken'` antes de insertar; si ya existe, devuelve el pedido y no reenvía correo. No se creó índice único: requiere autorización.
- Los endpoints de cotización y pedido aplican los límites y exclusiones publicados del funnel (cantidad máxima, máximo por café, bolsas desactivadas o excluidas), no lo que envíe el navegador.
- Con el pedido ya guardado, el resumen queda en solo lectura y la acción principal pasa a "Abrir WhatsApp"; se puede empezar un pedido nuevo sin duplicar el anterior.
- Se corrigió el reinicio de estado al navegar entre pasos: antes permitía reenviar un pedido ya guardado.
- Verificación: 336 pruebas, TypeScript sin errores, lint sin errores (10 avisos preexistentes) y build correcto. No se probó en navegador real: no hay entorno de pruebas de React en el repositorio.
- Revisado a 390 y 1440 px y publicado. El aviso de borrador y la miniatura del kit se reemplazaron en la sesión de diálogos y tarjetas (sección anterior).

## Pedidos, panel y avisos de Gracia (10 de diciembre de 2026)

Implementado en local y listo para producción. Migraciones `037_kit_orders_payments.sql` y `038_order_operations.sql` aplicadas en la base compartida.

- El checkout funciona solo por WhatsApp. Cada confirmación guarda un pedido en `shared.orders` con código `KIT-AAAAMMDD-XXXX`, líneas exactas, total, contacto, entrega, molienda y metadata. El precio se recalcula en el servidor.
- El panel tiene `/admin/pedidos` con dos pestañas: Pedidos y Leads. Cada pedido se abre en detalle con cliente, entrega, pedido exacto, nota y ficha de despacho.
- Estados del pedido: Nuevo, Confirmado, Enviado, Entregado y Cancelado. El pago va aparte: pendiente, pagado, fallido o reembolsado.
- La ficha de despacho permite completar cédula, departamento, barrio, referencia, transportadora, guía y URL. Se puede copiar o imprimir en `/admin/pedidos/[id]/imprimir`.
- Cada pedido nuevo crea una notificación en `shared.admin_notifications`. El nav tiene campana con contador y la página `/admin/notificaciones` permite marcarlas leídas.
- El inicio del panel muestra una tarjeta de Gracia con los pedidos nuevos, el más reciente y las notificaciones sin leer. El copilot recibe pedidos y notificaciones en su contexto.
- Leads: `shared.leads` para Gratitud y el conteo de `leads_arcano` con enlace a `/admin/leads`. La captura propia de Gratitud queda pendiente.
- Wompi queda pendiente. No hay pasarela activa ni variables de OnePay. El aviso por correo con Resend también queda pendiente de llaves.
- Verificación: 311 pruebas, TypeScript y lint sin errores, build correcto. Las rutas del panel se revisaron con sesión autenticada y los endpoints de pedidos y notificaciones con datos de prueba eliminados después.

## Checkout del Kit Navidad como funnel propio (10 de diciembre de 2026)

Trabajo en local, pendiente de aprobación del usuario antes de desplegar.

- Ruta dedicada `/pedido/kit-navidad` con su propio encabezado, sin navegación, footer ni chat. La ruta anterior redirige allí.
- Tres pasos: tu kit, súmale, confirma. Se avanza solo con la acción principal; el stepper solo permite volver a pasos completados.
- El total vive siempre a la vista: tarjeta fija en escritorio y barra inferior fija en móvil. La acción principal está dentro de la tarjeta del total, junto al número.
- El cambio de café se presenta como un solo ítem: "Kit Navidad con café X", precio anterior tachado, precio final y "Diferencia +$X". La cotización, el mensaje de WhatsApp y el resumen usan la misma regla. No se suma el precio completo del café nuevo.
- La sugerencia de café adicional aclara que se suma al kit y no lo reemplaza, muestra notas de cata y permite elegir grano o molido.
- La cotización se confirma en `POST /api/funnel/kit-navidad/quote`; el navegador nunca calcula precios.
- Se corrigió un desbordamiento horizontal del paso 1 en móvil: la columna del funnel tomaba el ancho mínimo del contenido y la tarjeta del kit se salía de la pantalla.
- Verificación: 306 pruebas correctas, TypeScript y lint sin errores, build correcto. Revisado en 390 px y 1440 px.
- Pendiente: aprobación del usuario para desplegar, guardar la solicitud como lead antes de abrir WhatsApp y medición.

## Ficha de café, estados de producto y pedidos (10 de diciembre de 2026)

Trabajo en local, sin desplegar. Verificación: 289 pruebas, TypeScript sin errores, lint con 0 errores (10 avisos preexistentes) y build correcto.

- Cada café muestra sus notas de cata como badges con icono, igual que el Kit Navidad. `lib/tasting-notes.ts` reconoce la nota por palabra clave y `components/shared/TastingNoteBadges.tsx` la dibuja. Si no reconoce una nota, conserva el texto y usa el grano como respaldo.
- Cinco iconos nuevos de línea: `berry`, `citrus`, `floral`, `honey`, `spice`, `tropical`, más `whole-bean` y `grind` para la molienda. Reemplazan la taza y las estrellas de Lucide, que se veían genéricas.
- Un solo campo de estado: `gratitud.products.availability` con `available`, `coming_soon` y `sold_out` (`db/unified/033_product_availability.sql`). Reemplaza el booleano `coming_soon` para no tener dos fuentes de verdad.
- PAPAYO Christmas Edition quedó en Agotado y se mantiene visible, sin precio y sin compra. Meditation Kit quedó en Próximamente. Ambos muestran un enlace de WhatsApp para avisar al cliente.
- El panel usa un interruptor de visibilidad y un selector de tres estados. Ya no existen dos interruptores que puedan contradecirse.
- Precio de la ficha con la jerarquía del Kit: etiqueta pequeña, número grande en extrabold con cifras tabulares y la presentación debajo. En las tarjetas, el precio sube de tamaño.
- `font-gratitud-display` no existe como utilidad de Tailwind: el precio del kit siempre se dibujó con la fuente base. Se replicó ese resultado y no se usó la clase muerta en el código nuevo.
- Lista de pendientes en `handoff/pendientes.md`.
- Sin push ni despliegue: pendiente de revisión del usuario en `localhost:3010`.

## Precios, "Próximamente" y control de visibilidad (10 de diciembre de 2026)

- Precios de Felipe cargados en `gratitud.product_variants` con `db/unified/031_catalog_prices.sql` (16 filas). La tarjeta del catálogo ahora muestra el precio; antes solo la ficha lo tenía y por eso "no se veía" el importe. PAPAYO Christmas Edition queda sin precio.
- `db/unified/032_coming_soon.sql` agrega `gratitud.products.coming_soon`. El Meditation Kit quedó marcado como Próximamente.
- Segundo interruptor en el panel: "Aviso de disponibilidad próxima". El producto se ve en la tienda como "Disponible próximamente" y no permite pedidos. El primer interruptor sigue siendo encendido/apagado.
- Reglas en `lib/catalog-availability.ts`: `isProductListed` decide si aparece; `isProductPurchasable` decide si se puede pedir. Próximamente se lista pero no se compra. Agotado sin aviso no se lista.
- Se retiró del catálogo público la nota interna de revisión de duplicados; ahora dice "Lote de edición limitada".
- El precio vive solo en la base porque `lib/data/coffees.ts` está en la línea base protegida. Se edita desde el panel.
- `ops/apply-sql.mjs` aplica un archivo SQL puntual sin correr todas las migraciones pendientes.
- Verificación: 283 pruebas, TypeScript y lint sin errores, build correcto. En local, 9 precios distintos visibles en `/cafes`, Pentacle ausente, `$45.000` en Ancestros, Meditation Kit con aviso de próximamente y su ficha sin compra.

## Visibilidad del catálogo (10 de diciembre de 2026)

Implementado, verificado en local y aplicado a la base de datos. Sin desplegar todavía al momento de escribir esta sección.

- Interruptor "Disponible en el catálogo" en la pestaña Publicación del producto. Encendido deja el producto en `published`; apagado lo pasa a `archived` y conserva historial, fotos, etiquetas y ventas. También permite devolverlo a borrador.
- Regla de existencias: si todas las presentaciones publicadas están en cero, el producto deja de aparecer aunque siga encendido. Al reponer vuelve solo. Cantidad vacía significa "por confirmar" y cuenta como disponible, nunca como agotado.
- La regla vive en `lib/catalog-availability.ts` y se aplica en la tienda, el catálogo de cafés, sus fichas y el sitemap. Nueve pruebas la cubren.
- La lista del panel muestra el estado real del cliente: En el catálogo, Agotado oculto, Borrador o Apagado. El filtro abre por defecto en todos los estados para encontrar los apagados.
- Pentacle queda apagado en la base (`db/unified/030_catalog_visibility.sql`, aplicado con `ops/catalog-visibility.mjs`). Sigue visible y editable en el panel. Retirado del catálogo público, de la tienda y del sitemap. OMBLIGÓN Decaf se conserva.
- El respaldo estático del sitio excluye los cafés retirados con `lib/catalog-visibility.ts`, para que Pentacle no reaparezca si la base no responde.
- No se editaron `lib/data/coffees.ts` ni `lib/types.ts`: están en la línea base protegida de empaques.
- Precios recibidos de Felipe, pendientes de cargar al catálogo. Cafés de 250 g: Ancestros 45.000; Golden y Asis 60.000; Hermetic y Anubis 65.000; Samsara y Ombligón Decaf 75.000; Dharma 85.000; Sacred, Sidra Hidrohoney y Papayo Hidrohoney 95.000. Competencia de 150 g: Papayo y SL28 130.000; Bourbon Ají 145.000; Sudán Rumé y Geisha 175.000. PAPAYO Christmas Edition sigue sin precio confirmado.
- Verificación: 279 pruebas correctas, TypeScript y lint sin errores, build correcto. En local, `/cafes` y `/tienda` no muestran Pentacle, conservan OMBLIGÓN Decaf y suman 19 productos visibles. La base reporta 1 producto apagado y ninguna variante publicada en cero.

## Oferta de temporada: Kit Navidad (9 de diciembre de 2026)

Implementado en local, sin despliegue. Verificación: 263 pruebas correctas, TypeScript sin errores, lint sin errores nuevos y build correcto.

- Botón del encabezado configurable desde `/admin/ajustes/header-cta`. Se guarda en `shared.site_settings`, clave `header_cta`, con etiqueta, destino interno y visibilidad. Aplica al encabezado de escritorio y al menú móvil.
- Valor por defecto y actual: `Kit Navidad` hacia `/regalos/kit-navidad`. El layout de Gratitud es dinámico para leer el ajuste en cada petición. Si la base falla, el sitio usa el valor por defecto.
- El Kit Navidad también vive en el catálogo de productos: migración `029_kit_navidad_catalog.sql`, producto publicado, variante de `$199.900` y su imagen. Aparece al inicio de `/tienda` con la etiqueta "Edición Navidad" y `/tienda/kit-navidad` redirige a la landing.
- Logística: banda naranja con tres bloques y seis pictogramas nuevos (`delivery`, `pickup`, `order-confirmed`, `cash-on-delivery`, `location`, `whatsapp`). Dirección y enlaces viven en `lib/venue.ts`, compartido con `/espacio`. Sin fondo petróleo.
- Pedido con dos modalidades: envío a domicilio, que pide ciudad y dirección, y recogida en Gratitud, que muestra el local y no pide datos de envío. El mensaje de WhatsApp cambia según la modalidad.
- CTA unificado a "Pedir mi kit" en home y landing. La dedicatoria no existe.
- Pasos rediseñados: números 01, 02, 03 en naranja pleno y gran escala, encadenados con una línea fina. El primer paso queda marcado como opcional porque la mayoría pide el café molido.
- Se intercambiaron los grabados: el kit cierra el bloque de pasos y la brújula cierra la landing.
- Hero reconstruido con cinco capas alineadas y paralaje GSAP: órbitas, taza, máquina y bolsa. La composición desborda el contenedor hacia la derecha y hacia la sección siguiente. Sin sombras ni halos.
- Precio en naranja oficial con etiqueta en carbón.
- H1 nuevo: "Esta Navidad, regala una máquina de espresso portátil". Nombra el producto y evita que se lea como café suelto.
- En móvil el orden es titular, composición y precio. El paralaje también corre en móvil con un recorrido del 35%.
- El mockup completo vive en dos lugares: grande en "Qué incluye" junto a la suma de las dos piezas, y al ancho de la columna en "Pide tu kit". Sin sombras ni halos.
- Aparición suave en todo el sitio: las secciones revelan sus elementos internos en cascada (titular, texto, grilla) con un desfase de 55 ms y 560 ms por elemento. Las grillas de tienda, catálogo, home, kit y preguntas escalonan sus tarjetas. Usa CSS e IntersectionObserver, se ejecuta una vez por elemento y respeta movimiento reducido.
- El encabezado entra con una animación CSS sin depender de JavaScript. El footer aparece al llegar al final.
- Las clases y atributos son `data-reveal-group` para contenedores en cascada y `data-reveal` para bloques sueltos.
- El hero del kit sigue al puntero sobre la composición en equipos con mouse fino. Cada capa se desplaza distinto, hasta 18 px en la órbita frontal, y vuelve al centro al salir.
- En móvil el paralaje usa el mismo recorrido con un factor de 1.5, anclado a la composición, y un zoom de entrada de 0.94 a 1.
- El checkout pasó de "Arma tu kit" a "Pide tu kit", porque el kit ya está armado.
- Gracia y Alma tienen una capa de respuestas guionadas en `lib/assistant-script.ts`, separada por marca. Resuelven preguntas frecuentes antes de llamar al modelo y funcionan sin llaves. Lo que no está en el guion se intenta con el modelo; si no hay modelo o falla, se escala a WhatsApp. Nunca se responde que el asistente no está disponible.
- La conversación se guarda en la pestaña con `sessionStorage`, máximo 10 mensajes, y se envía al modelo como contexto. No se persiste en servidor.
- Gracia conoce el Kit Navidad: contenido, precio de $199.900, envío contra entrega, recogida en Modelia, enlace de pedido, taza no incluida, cambio de café y garantía pendiente. El bloque solo entra en el prompt de Gratitud; Alma no lo recibe.
- Gracia y Alma siguen activos como botones flotantes en todo el sitio público. Se retiró el bocadillo automático que cubría contenido; el panel de chat se abre al hacer clic. Elimina el solapamiento con los botones de compra sin perder el acceso al asistente.
- El Kit Navidad entró al menú de Cafés y al footer. Se retiró "Todos los cafés" del submenú porque el enlace principal ya lleva al catálogo.
- La suma de las dos piezas usa dos columnas y el signo más se superpone en el centro, de 32 px en móvil y 40 en escritorio. La descripción de cada pieza se muestra en todos los tamaños.
- Los íconos de navegación y el borde del más quedaron a color pleno, sin opacidad.
- Las cinco capas del hero se sirven sin recompresión de Next (`unoptimized`) desde sus WebP de 1440 × 1800, para que el móvil no reciba una versión ampliada y borrosa.
- Modo presentación para grabar video con `?demo=1`: flecha abajo inicia un desplazamiento continuo, flecha arriba o Escape lo detiene, espacio pausa o reanuda. Velocidad opcional con `&velocidad=80`. Solo se activa con el parámetro, no cambia el scroll de los visitantes, y desactiva el encaje por secciones mientras dura.
- Scroll con encaje suave en modo proximidad en `/`, `/regalos/kit-navidad` y `/meditation-kit`. No secuestra la rueda ni aplica en páginas de producto. La franja corta del kit queda fuera con `data-snap="off"`.
- Botón "Volver arriba" después de 800 px, centrado abajo, discreto: 40 px, fondo blanco translúcido, borde neutro e ícono gris que se vuelve naranja al pasar el mouse. Respeta movimiento reducido.
- Banda naranja del kit rediseñada en líneas: kicker, "Por solo", precio grande en blanco, "el Kit Navidad completo" en serif itálica, qué incluye, urgencia y botón. Todo centrado, con el precio como elemento dominante.
- Enlace "Saltar al contenido" como primer foco y `scroll-padding-top` de 5 rem para que las anclas no queden bajo el encabezado.
- Los pictogramas de "Para quién es" suben a 72 px y el borde del más baja a 1,5 px. La opacidad calculada era 1; la sensación de palidez venía del grosor del trazo.
- La sección del Kit Navidad en la home se reorganizó en móvil: primero la imagen, luego badges, titular, precio y botones, con la misma jerarquía de la landing.
- Flotación ambiental en el hero: las dos órbitas y la taza se mueven entre 6 y 10 px en ciclos de 6,5 a 8 segundos, sin mouse ni scroll. La máquina y la bolsa quedan fijas para no romper la composición. Respeta movimiento reducido.
- En móvil, el hero, "Para quién es" y la logística quedan centrados.
- En tablet (768 a 1279 px) el hero, la sección del kit en la home y el mockup de "Pide tu kit" quedan centrados y alineados entre sí. El titular y la composición comparten eje. El mockup de la tienda se limita a 520 px para no empujar el formulario.

- Nombre comercial: `Kit Navidad`. Ruta: `/regalos/kit-navidad`. El nombre anterior, Kit Espresso Viajero, se retiró del código, las rutas y la copy.
- Precio único de campaña: `$199.900`. Anterior `$185.000`. Se define solo en `lib/data/kit-navidad.ts`.
- Landing con hero de producto a gran escala, badge de edición, urgencia honesta, tres CTAs propios y banda intermedia de compra.
- Sección de la home bajo el hero con copy de compra y el mockup del kit, no una ilustración.
- El bloque de contenido separa las dos piezas con un signo más en el punto medio.
- El divisor grabado se usa en la home y en la landing. El grabado del kit cierra la landing. La caja de regalo queda en reserva para correo y redes.
- El pedido se cierra por WhatsApp con cantidad, molienda y ciudad. No hay cobro en línea ni pedido persistido. No presentarlo como checkout.
- Order bumps, upsell y downsell quedan preparados como decisión de producto, no implementados: falta el precio de la bolsa sola.
- Assets de campaña en `public/assets/gratitud/productos/kit-navidad/` y `public/assets/gratitud/ilustraciones/campana-navidad/`, en WebP.
- Post original guardado en `internal/design/campanas/navidad/`. Muestra `$185.000`; no republicar sin actualizar precio.
- Sistema de iconografía en `handoff/recursos-visuales.md` y `lib/asset-registry.ts`.
- Verde eliminado del código: `#34483C` a `#444444`, `#27372D` a `#082B3D`, estados `green-*` del panel a tintes de petróleo.
- Descargas de marca e iconografía en `/admin/branding`. Paquetes en `public/descargas/`.
- Pendientes: garantía y marca de la máquina, transportadora con recaudo contra entrega, precio de la bolsa sola, auditoría de `accentColor` persistidos y fecha límite de despacho.
- Decisión pendiente: el Meditation Kit sigue publicado con CTA comercial aunque su producto no está listo. Se recomienda pasarlo a "próximamente"; no se cambió sin autorización.

## Decisiones de venta y persuasión

Registradas el 9 de diciembre de 2026. Aplican a la oferta de temporada y sirven de criterio para las siguientes.

1. **Precio psicológico.** `$199.900` rompe la barrera de 200.000 y usa la terminación 900 del retail colombiano. Se descartaron `$200.000` por redondo y `$197.999` porque el 999 no es convención local.
2. **Escasez honesta.** `unitsLeft` y `lastOrderDate` viven en la configuración y solo se llenan con datos reales. Mientras estén vacíos, la página dice "Mientras dure la temporada". No hay contadores, cupos ni fechas inventadas.
3. **Un solo precio.** No se publican precios de la máquina ni de la bolsa por separado. Sin ancla tachada.
4. **CTAs por intención.** "Pedir mi combo" en primera persona para la acción principal. "Pedir con otro café" para la variante. "Ver el combo" y "Conocer más" se descartaron por pasividad.
5. **Jerarquía del precio.** Etiqueta pequeña en naranja, número grande en tinta con `tabular-nums`, línea de valor debajo. El naranja no se usa en el número.
6. **Jerarquía visual.** El producto ocupa siete de doce columnas en el hero y es el elemento de mayor peso después del titular.
7. **Estacionalidad explícita.** "Kit Navidad", "Edición 2026" y "Esta Navidad" aparecen en hero, home, metadatos y mensaje de WhatsApp. El nombre del producto sobrevive a enero; la edición cambia.
8. **Medición.** `Purchase` solo con pago aprobado. Con contra entrega, la optimización de anuncios va por pedido confirmado, no por compra.

## Tienda: imágenes y enlaces de cafés

- La tienda muestra la bolsa oficial con etiqueta para cada café cuando no hay una foto de galería. Usa las etiquetas públicas guardadas y cae en la etiqueta por defecto si falta.
- Los cafés conservan su categoría, variedad y proceso visible en la tarjeta.
- Al abrir un café desde la tienda se va a `/cafes/<slug>`, no a la ficha genérica de producto.
- `/tienda/<slug>` redirige a `/cafes/<slug>` si el producto es café. El kit sigue yendo a su landing.
- Verificado en local: 19 productos, 18 enlaces a cafés, 22 imágenes sin errores y sin desbordamiento horizontal.
- 246 pruebas, TypeScript, lint sin errores y build correcto.

## Copilot interno Gracia: primera fase

- `/admin/copilot` con Gracia interna, conversaciones persistentes por usuario y contexto del panel: productos, eventos, programas, sesiones y medios.
- La conversación se guarda en `shared.admin_conversations` y `shared.admin_messages`, aislada por usuario. Migración `028_admin_copilot` aplicada.
- El system prompt prohíbe inventar datos, revelar credenciales y afirmar que ejecutó cambios. Entrega pasos y enlaces al panel.
- Si no hay llave y modelo configurados, la API responde 503 con `setupRequired` antes de crear una conversación vacía. El panel enlaza a Asistentes.
- Verificado: página, atajos y manejo de configuración pendiente. Sin llaves reales todavía no se puede probar una respuesta del modelo.
- Pendiente: propuestas de escritura con confirmación humana, generación de landings por layouts, adjuntar imágenes y transcripción de audio.

## Sesiones y agenda de citas

- Migración `027_sessions_calendar.sql` preparada para revisión. No ejecutada en esta sesión y sin despliegue.
- Seed `ops/seed-sessions.ts` preparado desde `ALMAS_SERVICES`. No ejecutado. Deja los servicios como borradores hasta confirmar duración, precio y modalidad.
- Panel `/admin/sesiones` para crear y editar servicios y `/admin/citas` para horarios semanales, fechas bloqueadas y solicitudes.
- Disponibilidad pública en `/api/appointments/availability?service=<slug>&limit=3..5`, con 24 horas de anticipación, horizonte de 21 días y cupos sin colisión en America/Bogota.
- La interfaz y la API declaran que la disponibilidad es orientativa y se confirma por WhatsApp. Alma no crea, confirma ni escribe en calendarios externos. Google Calendar queda pendiente en solo lectura, sin credenciales ni estado simulado.
- Solicitudes públicas en `/api/appointments/requests`, con consentimiento explícito y estado `requested`, nunca confirmado.
- Verificación de esta sesión: 244 pruebas correctas, TypeScript sin errores y lint sin errores (10 avisos preexistentes de `<img>`). Las pruebas de disponibilidad y API usan datos simulados, no una base real. Sin build ni verificación en navegador.
- Pendiente: aplicar la migración en el entorno autorizado, ejecutar el seed, probar contra PostgreSQL real, integrar la disponibilidad en la conversación pública de Alma y conectar Google Calendar en solo lectura cuando Felipe autorice el acceso.
- Pendiente de privacidad: definir retención y borrado de solicitudes y un límite de envíos para el formulario público.

## Asistentes públicos: configuración de llaves y modelos

- Panel `/admin/asistentes` con estado de Groq y Google AI Studio, llaves cifradas, prueba de conexión, listado de modelos y ajustes por marca para Gracia y Alma.
- La llave solo la puede cambiar el propietario. El administrador ve estado y ajustes. El formulario de llave tiene mostrar y ocultar con nombre accesible y área de 44 px.
- `AI_KEY_ENCRYPTION_SECRET` configurado en Vercel para Production, Preview y Development con el procedimiento ciego, y en `.env.local` local. No se registró su valor.
- Verificado: guardar una llave temporal devolvió 200, el estado la marcó como configurada y el cifrado se reportó listo. La llave temporal se eliminó de la base.
- Sin llaves reales todavía no se puede probar el proveedor ni elegir modelo. El chat público sigue respondiendo con el respaldo de WhatsApp hasta configurar un modelo.
- La memoria persistente y la transcripción de audio todavía no están activas. Los ajustes de retención quedan preparados.

## Navegación, home del panel, programas y ajustes de portada

- Copy pública sin conteos de cafés: "Explorar nuestros cafés", "Microlotes documentados" y "Ver catálogo completo". El filtro del catálogo dice "Todos" sin número.
- `/admin` ya no redirige a Catálogo. El middleware permite renderizar el nuevo inicio y el login regresa a `/admin`. El encabezado del sidebar enlaza al inicio y se añadió "Inicio" a la navegación.
- Nuevo inicio modular con tarjetas reales: Productos, Eventos, Programas, Medios, Pedidos en borrador y Configuración. Incluye accesos rápidos y actividad reciente de auditoría.
- Programas: listado y creación de un programa nuevo con título, enlace, descripción, modalidad, fecha, horario, duración, precio y módulos. Se crea como borrador. Verificado con un programa temporal creado por API y eliminado después.
- Espacio de trabajo por programa en `/admin/programas/[id]` con pestañas Resumen, Contenido, Inscritos, Interesados, Resultados y Ajustes. Edición de módulos y lecciones con guardado y control de revisión. Registro manual de inscritos e interesados con consentimiento. Verificado con un programa temporal: edición de módulo persistida y alta de interesado correcta; el registro temporal se eliminó.
- Magia I conserva su flujo histórico de inscripción y pagos, y enlaza a su curso actual desde el espacio de trabajo.
- Corregido el error de lectura de inscritos en programas: `course_payment_attempts` no tiene columna `id`, usa `reference`.
- Etiquetas con imagen personalizada ya se publican en la ficha del café. Se validan solo PNG, JPEG o WebP como data URL, con límite de tamaño; se rechazan SVG, HTML y URLs externas. Se probó en SAMSARA y se restauró la etiqueta original.
- Eventos: flujo completo verificado con un evento temporal, crear, editar, publicar, ver en la lista y retirar. El evento de prueba se eliminó.
- Landing del kit: nueva sección de oferta con selección de café, molienda, siete elementos y CTA a WhatsApp. El hero ahora lleva a "Elegir mi kit" en lugar de agregar directamente.
- La portada y las páginas públicas usan un respaldo si la base falla, para no tumbar todo el sitio por una consulta.
- Verificación: 219 pruebas, TypeScript correcto, lint con 0 errores (10 avisos) y build correcto.

## Cierre del Bloque 2: productos, etiquetas y Meditation Kit

- Flujo completo verificado en local: crear accesorio, subir imagen a Blob, vincular galería, publicar, abrir su ficha pública y retirarlo. Tras retirarlo, la ficha responde 404. El producto y la imagen de prueba se eliminaron.
- Las etiquetas guardadas se reflejan en la ficha pública del café. Se probó un cambio temporal en SAMSARA, se confirmó en `/cafes/samsara-ombligon` y se restauró la etiqueta original.
- Meditation Kit integrado al catálogo genérico y al inventario. Usa `gratitud.kit_settings`, conserva sus 7 elementos y su landing y ficha propias. La selección de café usa productos publicados con presentación de 250 g; el inventario del kit es independiente y no descuenta café. La landing muestra el café elegido y la preparación, y el pedido se confirma por WhatsApp.
- Migraciones aplicadas: `023_meditation_kit`, `024_event_channels`, `025_program_management`, `026_assistant_configuration`. El seed del kit quedó ejecutado.
- Editor de eventos disponible en `/admin/eventos`, con lectura verificada de los 2 eventos. Se añadió al menú como `Eventos > Calendario`.
- Verificación final: 218 pruebas correctas, TypeScript correcto, lint con 0 errores (10 avisos) y build correcto.
- Desplegado y verificado en producción: `/meditation-kit` y `/productos/meditation-kit` muestran el café incluido y los 7 elementos; `/tienda` incluye el kit; SAMSARA y la agenda responden; `/admin/productos` muestra 19 productos y `/admin/eventos` los 2 eventos con sesión de `felipe`.
- Pendiente inmediato: interfaz de reglas del kit, etiquetas `custom_image` en público (hoy usan fallback seguro), escritura completa de eventos, espacio de trabajo multiprograma, sesiones y citas, y panel de asistentes. Los archivos parciales de esos bloques existen y compilan, pero no deben presentarse como funciones terminadas.

## Navegación pública y modalidades de cata: ajustes locales

- Menú de Gratitud Coffee: Cafés, Catas, Visítanos, Agenda y Almas en Gratitud. Tienda deja de competir como entrada principal. Cafés incluye un desplegable con todos los cafés, Meditation Kit y todos los productos; en móvil estos enlaces quedan anidados.
- Catálogo de cafés conserva su protagonismo, con enlaces secundarios al Meditation Kit y a las catas después de los productos. La tienda general deja de usar "Objetos para tu ritual".
- Header y footer de Almas muestran "Almas aliadas". Header y footer de Gratitud usan "Visítanos".
- Las cuatro modalidades de cata tienen imágenes en marcos cuadrados 1:1, sin padding ni texto superpuesto. Se usa `object-contain` para conservar las ilustraciones completas. Se añadió estado de selección accesible.
- Verificado en navegador local: cuatro marcos de 449 × 449 px en escritorio y 333 × 333 px a 390 px de ancho, sin desbordamiento horizontal en móvil. TypeScript correcto, 173 pruebas correctas y lint con 0 errores (8 avisos existentes).
- Sin commit ni despliegue de estos ajustes. La integración completa del Meditation Kit al catálogo persistente sigue pendiente.

## Bloque 2 en desarrollo: productos y navegación

- Cambios de aplicación todavía locales, sin commit ni despliegue de esta tanda.
- El encabezado del panel se llama **Panel de administración**, con `Gratitud Coffee · Almas en Gratitud` debajo. No usar "Administración unificada" como nombre visible.
- Navegación simplificada: Gratitud Coffee > Productos, Almas en Gratitud > Programas y Configuración. No se muestran herramientas independientes de etiquetas, mockups o medios en el sidebar. Marca y biblioteca quedan accesibles desde Configuración.
- Productos admite café, kit, accesorio y otro. Ficha con información, precio y existencias por presentación, imágenes, etiqueta, mockup y publicación. El editor de etiqueta y el mockup existentes se reutilizan sin cambiar las fuentes protegidas.
- Migraciones aditivas `021_products.sql` y `022_product_media.sql` aplicadas a la misma base Neon. Los 18 cafés conservan slugs e identificadores. Tablas históricas sin borrar. Las pruebas de API crearon un accesorio técnico y lo archivaron, nunca se publicó.
- APIs de productos y galerías con sesión, validación y auditoría transaccional. Mutaciones limitadas a owner/admin. Borrado de medios bloqueado cuando un producto, evento o programa lo usa.
- El código local del catálogo público, fichas de café y sitemap lee productos publicados desde la base. `localStorage` conserva solo el carrito; no importa ni sobrescribe borradores antiguos. Se conserva la clave antigua para poder rescatar esos borradores manualmente.
- Tienda general local en `/tienda` y `/tienda/[slug]`, con presentaciones y solicitud por WhatsApp, sin cobros ni reservas automáticas.
- Verificación: 171 pruebas correctas, TypeScript correcto y lint sin errores (8 avisos existentes). Navegador local: nombre del panel, 18 productos, ficha con editor embebido, tienda y creación/actualización/archivo de un accesorio contra la API.
- Pendiente: verificación completa del formulario y galería, adaptación de etiquetas personalizadas a las vistas públicas, migración del Meditation Kit actual y sus páginas estáticas, pruebas de regresión y build final antes de publicar. Eventos, sesiones, agenda de citas, programas multi-curso y asistentes siguen en sus bloques posteriores; no presentar estos editores como activos.

Backend local del Bloque 2: ver [contrato de productos genéricos](products-backend.md). Migración preparada sin ejecutar, sin despliegue. El registro detalla permisos, adaptadores y límites de verificación.

## Cimientos de base de datos, medios y ajustes de portada

- Base única confirmada: se usa la Neon de Almas, que ya contiene usuarios, pagos e inscripciones. No se creó otra base. El proyecto de Neon se puede renombrar a "Gratitud" en la consola sin cambiar la cadena de conexión.
- Esquemas nuevos: `gratitud` para cafés, etiquetas e inventario; `shared` para medios, eventos, programas, asistentes, pedidos, leads y auditoría. `public` conserva las tablas de Almas sin cambios.
- Migración `db/unified/020_foundation.sql` aplicada. Runner `npm run db:migrate` con `public.schema_migrations`; las migraciones históricas de `db/almas` quedan como baseline y no se reejecutan.
- Seed `npm run db:seed`: 18 cafés, 18 etiquetas, 2 eventos y 1 programa con 8 módulos. Es idempotente y no sobrescribe registros existentes.
- Blob store `gratitud-media` creado en Vercel (público, iad1) y conectado a Production, Preview y Development. `BLOB_READ_WRITE_TOKEN` disponible en el proyecto.
- Panel `Contenido > Medios` en `/admin/medios`: subida de imágenes con texto alternativo, filtro por marca, copia de URL y borrado. Límite 5 MB, JPG, PNG, WebP o AVIF. Probado en local y en producción. El afiche del solsticio quedó registrado como primer medio real en Blob.
- Portada: "Cada taza es" en Archivo y "un ritual" en Bodoni italic naranja, en el hero con video y en la variante sin video.
- Evento de solsticio: usa el afiche oficial `RITUAL_DEL_SOLSTICIO_245e42b7.jpeg` en la agenda de Gratitud y de Almas, con `imageFit: contain` para no cortar el texto del flyer.
- Verificado en producción: home con "Cada taza es" y "un ritual", agenda de Gratitud y experiencias de Almas con el afiche, `/admin/medios` con sesión de `felipe`, API de medios en 200 y subida real en Blob.
- Pendiente de esta fase: conectar catálogo, inventario, eventos y programas a la base (Bloques 2 a 4). Hoy el catálogo del panel sigue leyendo `localStorage`; la base ya tiene los datos pero la interfaz aún no los consume.

## Hero con video, manifiesto del Buda y panel unificado

- Hero de Gratitud con video de fondo (fachada del local) en bucle, silenciado, 1080p/720p con póster; overlay negro atenuado para legibilidad; símbolo Phi oficial naranja a la derecha. Respeta `prefers-reduced-motion`. Interruptor `VIDEO_IN_HERO` en `GratitudHomeView`: `true` para hero, `false` para la banda entre cafés y catas.
- Manifiesto propio antes de "Cafés con procesos diferenciados": Buda en naranja grande al centro, texto evocador a la izquierda y los tres pilares a la derecha (Café de especialidad, Saberes ancestrales, Conciencia). Botón "Explorar los cafés disponibles". Identidad: Specialty Coffee | Ancestral | Holistic.
- Horarios reales publicados (lunes a viernes 8:30 a. m. a 7:00 p. m., sábados 9:00 a. m. a 7:00 p. m., domingos y festivos 10:00 a. m. a 6:00 p. m.), tomados del aviso del local visible en el video.
- Asistentes: botones flotantes con fondo lleno (Gracia naranja, Alma dorado, texto blanco), icono de WhatsApp y bocadillo alineado al margen derecho.
- Panel unificado en `www.gratitud.shop/admin`: un solo login con la base `app_users` (felipe owner, salvaje admin; la cuenta genérica `admin` quedó desactivada), shell con identidad Gratitud y secciones de café y de Almas/Magia (curso, inscritos, leads, medición, configuración, usuarios). `/admin` de Almas redirige al panel central. APIs del curso reexportadas bajo `/api/admin/*`.
- Pendiente: backtest de Wompi en sandbox (hoy sigue en llaves de producción), revisión visual final en móvil y cambio de contraseñas por parte de los usuarios.

## Panel de administración habilitado con dos usuarios

- `/admin` respondía 404 porque `ADMIN_ENABLED` estaba apagado (cierre seguro). Se habilitó en producción.
- El panel del café pasó de un usuario por variables a varios usuarios con hash scrypt: `ADMIN_USERS` (mapa usuario → hash), `ADMIN_ENABLED=true` y `ADMIN_SESSION_SECRET` generado. El token de sesión ahora incluye el nombre del usuario y se valida contra los usuarios conocidos.
- Cuentas creadas: `felipe` y `salvaje`, con contraseñas entregadas por el usuario. Verificado en producción: ambos inician sesión y llegan a `/admin/catalogo`; contraseña incorrecta devuelve error. Las contraseñas no se registran en este documento.
- Nota del panel actualizada: el catálogo se guarda en el navegador; su persistencia en base de datos sigue pendiente.

## Ajustes de CTA, alineación y llave Bre-B

- Asistentes con botón en estilo line: Gracia en naranja sobre blanco y Alma en dorado `#856632` sobre blanco. El contenedor flotante usa `items-end`, así el bocadillo y el botón comparten el margen derecho y no se desalinean.
- Carrito de café: se agregó la llave Bre-B `0091999955` visible con botón "Copiar" y texto seleccionable. El mensaje de WhatsApp incluye la llave y la solicitud del comprobante. El QR de Bre-B queda pendiente de la imagen.
- Verificación local: 131 pruebas, TypeScript, lint y build correctos. Navegador: borde derecho de bocadillo y botón coinciden en Gracia y Alma; colores correctos; carrito con llave y botón de copiar.

## Ajustes de marca, enlaces entre dominios y pago por transferencia

- Identidad de Gratitud Coffee ajustada a `COFFEE, ANCESTRAL & HOLISTIC` (sin "SPECIALTY") en home y footer.
- Corregido el enlace Almas → Gratitud: los hipervínculos relativos volvían a la home de Almas en su propio dominio. Se añadió `CROSS_SITE` con URLs absolutas y se aplicó en header, home, experiencias y footer. Verificado: en Almas el enlace apunta a `https://www.gratitud.shop`, y los enlaces a Meditation Kit y espacio también son absolutos.
- Asistentes: etiqueta solo `Gracia` / `Alma`, icono de WhatsApp (SVG propio), bocadillo con mensaje corto y panel con introducción y CTA ("Ver cafés" / "Ver sesiones" y "Escribir por WhatsApp"). Se quitó "Guía y WhatsApp".
- Pedidos de café: el carrito muestra bloque "Pago por transferencia" (Nequi/Bre-B) y el mensaje de WhatsApp incluye medios de pago y la instrucción de enviar el comprobante. No se inventó llave Nequi ni QR: se configuran en `lib/payment-info.ts` cuando el negocio los entregue. Se retiró el texto de "checkout Wompi" del configurador.
- Wompi del curso: verificado en producción `ALMAS_WOMPI_ENVIRONMENT=production`, checkout habilitado, llave pública de producción y privada/eventos/integridad presentes; webhook `/api/wompi/eventos` responde 401 sin firma. No está en modo test. La URL del webhook no cambió de ruta, así que la configuración anterior del comercio sigue apuntando al mismo endpoint.
- Verificación local: 131 pruebas, TypeScript y build correctos, lint sin errores (8 avisos preexistentes). Navegador: bocadillo y panel de Gracia, enlaces absolutos desde Almas y bloque de pago en el carrito.

## Actualización de contenido de Gratitud Coffee (documento de Felipe)

- Implementadas las instrucciones del documento maestro: identidad `SPECIALTY COFFEE, ANCESTRAL & HOLISTIC`, hero "Cada taza es un ritual" y "Todo es energía", catálogo "Cafés con procesos diferenciados", tienda física con dirección `Carrera 82 # 23D-23`, kit con los 7 elementos indicados, agenda reducida a dos eventos, sección corporativa simplificada y bloque de Almas con la nueva frase.
- Nombres comerciales en MAYÚSCULA solo en la web (catálogo, fichas, home) mediante presentación; no se cambiaron los datos ni las etiquetas físicas, que siguen protegidas por la base de hashes.
- Agenda: quedan `Ritual de Solsticio de Invierno` (lunes 21 de diciembre de 2026) e `Inauguración de Armonía` (sábado 19 de diciembre de 2026). Se retiraron los eventos 2027 y Ancestral Brews. La agenda ya no mezcla las modalidades de cata.
- Espacio: dirección visible, mapa de Google embebido, enlaces "Cómo llegar", Waze y "Ver reseñas en Google"; se retiraron los textos bajo las fotos y el bloque "Salón compartido".
- Meditation Kit: contenido actualizado a la lista de Felipe (incluye resina de copal, sin vial ni audio QR), fotos editoriales del kit integradas en `public/assets/gratitud/conceptos/kit-*` y registro `ASSETS.kit`. No se publicaron precios, puntaje SCA ni nombres de productor o finca.
- Horarios de atención: siguen sin dato confirmado; la web enlaza a WhatsApp en lugar de inventarlos. Pendiente recibirlos para publicarlos.
- Verificación: 131 pruebas, TypeScript y build correctos, lint sin errores (8 avisos preexistentes). Navegador local: home, espacio (mapa, Waze, reseñas), agenda de dos eventos, catálogo en mayúsculas, catas y kit sin imágenes rotas.
- Publicado: commit `ac56c02`, Deploy `47226983450` correcto. Verificado en vivo: home con identidad y hero nuevos, catálogo en mayúsculas, espacio con dirección, mapa, Waze y reseñas, agenda con los dos eventos, catas con el nuevo título y kit con resina de copal y fotos nuevas. Recursos del kit responden 200. Almas sigue publicada en `/magia-i` (200). Sin imágenes rotas ni desbordamiento.

## Consolidación de carpeta y fuente del curso

- Aplicación activa trasladada de `/Users/user/Documents/SVG DEVS/GRATITUD` a `/Users/user/Documents/SVG DEVS/GRATITUD COFFEE/web`, incluyendo `.git`, configuración local y todos los cambios pendientes. La carpeta hermana anterior ya no existe; no se creó enlace ni copia adicional.
- Fuente canónica del curso solicitada por el usuario: `../CURSO MAGIA AI STUDIO/`. Se conserva intacta. La importación anterior se basaba en `../almas-en-gratitud/`, que tiene cambios funcionales posteriores, no solo diferencias de ubicación.
- Comparación: 106 archivos productivos originales, 87 idénticos a Git, 18 diferentes y `MarketingConsent.tsx` ausente en Git. Original: 85 pruebas correctas. Las diferencias incluyen consentimiento, teléfono, métricas, CAPI y modo inicial de registro manual. Reconciliación local en curso con el original como referencia; no declararla terminada.
- Acceso local: `almas.localhost` es tenant Almas solo en desarrollo. `localhost/magia-i` y `localhost/arcano-2027` redirigen allí conservando puerto y parámetros; `/almas/formacion` deja de abrir la ficha resumida y redirige al curso completo. El namespace interno sigue bloqueado.
- Reconciliación con la fuente original completada localmente: se restauraron los archivos originales de formularios, consentimiento explícito, simulación manual por defecto, teléfono opcional y CAPI suspendido; `MarketingConsent` volvió y el píxel activo no se monta. Los archivos exclusivos de Git quedaron archivados en `internal/integration/github-only/`, no borrados. Las ilustraciones integradas y los empaques no se tocaron.
- Rutas de recursos del curso corregidas a las carpetas por marca: logo, retrato, símbolo Phi y cartel del curso. Verificación local: build correcto, `tsc` correcto, lint sin errores (8 avisos preexistentes de imágenes), 131 pruebas correctas.
- Navegador local: curso completo en `almas.localhost:3040/magia-i` con hero, programa, precios, arcano y aviso de medición opcional; sin imágenes rotas. `localhost/magia-i` redirige conservando puerto. Panel sin sesión redirige al login, API privada 401 y namespace interno 404. Gratitud sigue sirviendo la ficha de café con Gracia y sin la rama decorativa.
- Sin cambio de dominio, base de datos, credenciales, push ni despliegue de esta tanda.
- Despliegue del 3 de diciembre de 2026: commit `9cdd0f6`, Deploy `47205580501` y Backup `47205580493` correctos; el respaldo remoto quedó en `9cdd0f6`. URL del despliegue: `https://gratitud-fm91lkhlz-svgs-projects-75254813.vercel.app`.
- Configuración del curso en el proyecto Vercel `gratitud`: copiadas `ALMAS_DATABASE_URL`, `ALMAS_APP_URL`, `ALMAS_RESEND_FROM` y `ALMAS_META_CAPI_TOKEN`; creadas desde la bóveda `ALMAS_WOMPI_PUBLIC_KEY`, `ALMAS_WOMPI_PRIVATE_KEY`, `ALMAS_WOMPI_EVENTS_SECRET`, `ALMAS_WOMPI_INTEGRITY_SECRET` y `ALMAS_RESEND_API_KEY`; generada `ALMAS_ADMIN_SESSION_SECRET`; activados `ALMAS_SITE_ENABLED=true`, `ALMAS_WOMPI_CHECKOUT_ENABLED=true` y `ALMAS_WOMPI_ENVIRONMENT=production`. Sin valores impresos. La clave de sesión nueva invalida sesiones anteriores del panel del curso.
- Verificación en vivo de `www.gratitud.shop`: `/`, `/cafes`, `/catas`, `/espacio`, `/agenda`, `/meditation-kit`, `/productos/meditation-kit`, `/api/health/db`, `/sitemap.xml` y `/robots.txt` responden 200; `/magia-i` y `/admin` responden 404 (aislados del dominio del café); recursos nuevos del curso (logo y arcanos) responden 200.
- El dominio `almasengratitud.com` sigue en el proyecto `almas-en-gratitud`. Verificar el tenant Almas en producción requiere que el usuario reasigne el dominio al proyecto `gratitud` y ajuste DNS. Con `ALMAS_SITE_ENABLED=true`, el tenant queda activo al llegar la primera petición del dominio. Vercel rechaza la suplantación del Host contra la URL de despliegue (421), por lo que esa comprobación se hará después del cambio.
- Efecto transitorio: los enlaces de sección `/almas/*` desde el dominio del café conservan la ruta (`/servicios`, `/felipe`), que el proyecto anterior no sirve; quedan funcionales cuando el dominio apunte al proyecto `gratitud`. Los enlaces a la home sí funcionan ya.
- Pendiente tras el cambio de DNS: comprobar home de Almas, `/magia-i`, `/arcano-2027`, panel con sesión, webhook, resultado de pago y bienvenida; probar pago real pequeño con devolución y confirmar correo. No se probaron pagos ni correos reales.
- Corrección posterior al primer despliegue: `ALMAS_DATABASE_URL`, `ALMAS_RESEND_FROM` y `ALMAS_META_CAPI_TOKEN` se habían copiado como texto cifrado de Vercel. Se reemplazaron con los valores reales leídos del proyecto origen mediante `vercel env pull` en una carpeta temporal y escritura ciega; la carpeta temporal se eliminó. Verificación ciega: la base conecta, 10 tablas públicas, una fila de `course_settings`, enlace de grupo configurado y 3 usuarios activos. Redespliegue del mismo commit: Deploy `47206297900` correcto. Producción del café sigue 200 y `Gracia` visible; `/magia-i` sigue 404 en el dominio del café.
- Para el corte, el usuario debe quitar `almasengratitud.com` y `www` del proyecto `almas-en-gratitud`, añadirlos al proyecto `gratitud` y apuntar DNS a Vercel (registros que indique el panel). Después del corte, verificar home, curso, arcano, panel y webhook. La clave `ALMAS_ADMIN_SESSION_SECRET` es nueva: las sesiones anteriores del panel del curso no sirven.
- Corte del 3 de diciembre de 2026 completado por el usuario: `vercel domains inspect` confirma `almasengratitud.com` y `www` asignados al proyecto `gratitud`; el DNS resuelve a Vercel (apex 216.150.1.1, www con Vercel DNS). Despliegue `47210063494` correcto.
- Verificación en vivo de `https://www.almasengratitud.com`: home de Almas 200 con "Alma" y sin "Gracia"; `/magia-i` 200 con hero original, CTA de inscripción y aviso de medición opcional; `/arcano-2027` 200; `/admin` 307 al login; `/admin/login` 200; `/api/admin/users` 401; `/bienvenida?token=inválido` 200 con "Enlace no disponible" y sin datos; `/pago/resultado` 200; sitemap y robots propios de Almas con `/magia-i` y sin `/cafes`; recursos del curso 200. El ápex redirige a `www` con 308. Sin imágenes rotas ni desbordamiento.
- Enlaces del café verificados: `gratitud.shop/almas`, `/almas/servicios` y `/almas/felipe` redirigen 308 a las rutas equivalentes de Almas y responden 200. `/magia-i` sigue 404 en el dominio del café.
- Analítica: `GET /api/track` 405 y POST inválido 400, sin escribir eventos de prueba en producción. La conexión a la base del curso se verificó antes del corte.
- Pendiente: pago real pequeño con devolución, correo real y confirmación de `Purchase`; revisión de que el webhook de Wompi apunte al dominio definitivo. El curso conserva la estética naranja de su código original; unificarlo al dorado de Almas sería un cambio visual aparte, aún no aprobado.

## Gracia, Alma y operación unificada: aprobado y pendiente

- Nombres finales aprobados por el usuario: **Gracia** para Gratitud Coffee y **Alma** para Almas en Gratitud. Gracia sustituye a Coffee; las propuestas Satori, Ánima y Aura también quedan descartadas. Implementación local en botón, cabecera, saludo, accesibilidad, campo de consulta e instrucciones al modelo. El código publicado aún usa Alba; no se ha desplegado esta tanda.
- Ajuste local de producto: retirada la rama `coffeeBranch` que se mostraba debajo del empaque en las fichas de café. La ilustración sigue disponible en el registro y en su carpeta, sin modificar sus bytes ni los mockups.
- Verificación de esta tanda: 146 pruebas correctas y build integrado correcto. Navegador local de ficha Samsara: rama ausente, botón Coffee presente, ninguna imagen cargada rota ni desbordamiento de escritorio. HTTP local por Host de Almas: home 200, botón Alma presente y Alba ausente. Pendiente publicación; no mezclar una publicación parcial con la migración del curso todavía en revisión.
- Dirección solicitada: respuestas cálidas, claras y contemplativas basadas primero en contenido revisado, con poca o ninguna generación de IA. Cada marca tiene su propio ámbito y deriva a la otra con un enlace cuando corresponde. No prometer diagnósticos, resultados terapéuticos o predicciones.
- Capacidades futuras solicitadas, no activas: Satori ayuda a preparar pedidos y reservas de catas; Ánima ayuda a reservar sesiones y consultar cursos. Un resumen revisado por el cliente precede cualquier confirmación. Un mensaje del asistente no acredita pago, inventario reservado ni cita confirmada.
- Propuesta técnica pendiente de aprobación detallada: núcleo transaccional de pedidos, clientes, inventario y reservas en servidor, compartido con el panel y los canales manuales. La IA solo interpreta intenciones, nunca determina precios, disponibilidad, permisos o estados de pago.
- Agenda propuesta: Google Calendar como calendario principal visible para Felipe; evaluar Cal.com administrado como primera capa de reservas antes de construir disponibilidad y sincronización propias. Confirmar cuenta real, duración de sesiones, cupos, recursos, buffers, cancelaciones, zonas horarias y necesidades de Apple Calendar. Ninguna integración conectada.
- Notificaciones propuestas: comenzar con correo y un canal interno elegido por Felipe; Telegram puede simplificar la operación inicial. WhatsApp automático requiere API oficial y sus condiciones, no equivale a los enlaces de WhatsApp actuales. Solicitudes de ayuda quedan como pendientes trazables, sin prometer respuesta inmediata.
- Datos mínimos propuestos para pedidos: nombre, contacto, productos/variantes/cantidad y retiro o envío. Dirección solo para envío; documento de identidad solo si existe una necesidad de facturación o transporte confirmada. No capturar tarjetas en chat. Definir autorización, finalidad, acceso y conservación antes de almacenar datos.
- Estado comercial existente: bolsa y consulta por WhatsApp, sin órdenes persistidas de café. Pagos e inscritos del curso no son un sistema general de pedidos. Catálogo de café aún sin persistencia en Neon.
- Pendientes de descubrimiento con Felipe: software actual y posibilidades de exportación/API, inventario inicial, facturación, logística, medios de pago, calendario y canal de avisos. No se aprobó reemplazar contabilidad, facturación ni software operativo existente. Medusa/Saleor y un sistema propio son alternativas por evaluar, no dependencias elegidas.
- Armonía: el usuario plantea experiencias musicales viernes y sábados a las 19:30 desde el 19 de diciembre, con nombre todavía por confirmar para la campaña de expectativa. Flyer no recibido en esta conversación; piano de cola, año, intérpretes, precio y reservas pendientes de confirmación. No publicado.

## Integración del curso: trabajo local en curso

- Inspección por GitHub CLI: `nelsonSVG/almas-en-gratitud`, rama `main`, commit `b1d285e1f73cbd895e45f00e9ac2a4a278ab568c`. Copia local limpia al iniciar. Origen del curso conservado, sin modificar.
- Vercel CLI confirma dos proyectos: `gratitud` y `almas-en-gratitud`. El dominio `almasengratitud.com` y su `www` siguen asignados al segundo. No se movieron dominios.
- `vercel domains inspect gratitud.shop` devuelve falta de acceso bajo el equipo actual, aunque el proyecto Gratitud y su URL productiva aparecen en el inventario. Pendiente revisar la asignación exacta antes del corte; no modificar DNS por inferencia.
- Integración propuesta en namespaces aislados: bibliotecas `lib/almas`, componentes `components/almas/magia` y rutas internas `app/sites/almas`. Conservar webhook, resultado de pago y bienvenida en sus URLs públicas originales.
- Se conservará inicialmente la base existente del curso con variables `ALMAS_*`, sin mezclar sus tablas con `gratitud-db`. No se han consultado valores de secretos ni datos personales.
- Bloqueos antes de publicar: curso mantiene referencias comerciales al 23 de noviembre y seguimiento con consentimiento implícito; no declarar esas decisiones corregidas ni renovadas por migrarlo. El cierre del panel deshabilitado ya se corrigió localmente, no está publicado.
- Importación local de 37 componentes, 48 bibliotecas/pruebas, 15 migraciones y 28 recursos, con procedencia registrada en `internal/integration/almas-magia-provenance.json`. Importación y rutas conservan variables `ALMAS_*` para no reutilizar credenciales de café.
- Enrutador conectado localmente al middleware, activación de Almas detrás de `ALMAS_SITE_ENABLED=true`. Comprobación HTTP local por Host: ambas homes 200, curso y arcano 200, panel sin sesión redirige, API privada 401 y namespace interno directo 404. El curso no carga el chat de café. Build integrado correcto antes de los últimos ajustes de metadatos; verificar nuevamente antes de publicar.
- Suite completa reportada por el agente de importación: 143 pruebas correctas; pendiente repetición final independiente. Las credenciales de producción aún no se copiaron. Un consumidor ciego de Vercel encontró cuatro configuraciones disponibles en la consulta inicial, otras requieren resolver lectura por entrada. Sin valores en contexto, cambios de base, push, despliegue ni reasignación de dominios.

## Sesión del 3 de diciembre de 2026: consistencia de marca y recursos

- Aprobado por el usuario: naranja oficial `#FF6100` en componentes de Gratitud, incluidos botones con texto blanco. Se informó que esa combinación no cumple AA para texto pequeño; no presentar el sitio como conforme por este cambio.
- Se mantiene la señal cruzada: enlaces hacia Gratitud en naranja, enlaces hacia Almas en dorado. Los hover propios de Almas no deben cambiar a naranja.
- Dorado sobre superficies claras: `#856632`. Se conserva la variante documentada `#C6A56D` sobre noche cálida. Los fondos suaves son superficies, no acentos nuevos.
- El usuario autorizó archivar los archivos sin uso dentro de `internal/`, sin borrarlos. Los empaques conservan sus bytes y sus hashes.
- Organización: 70 recursos públicos por marca y categoría, 13 recursos públicos sin uso y 14 importaciones archivados. Acceso rápido en [ASSETS.md](../ASSETS.md), con carpetas de ilustraciones separadas por marca. Registro de 97 movimientos con hashes en `internal/design/asset-moves.json`.
- Verificación local: 33 pruebas correctas, TypeScript y build correctos, lint sin errores con ocho avisos de imágenes. Navegador: CTA naranja `rgb(255, 97, 0)`, chat de Almas dorado, sin imágenes cargadas rotas ni desbordamiento en escritorio.
- Publicado: commit `4acedfe`, Deploy `47053196029` y Backup `47053196036` correctos. URL CLI: `https://gratitud-m4h1auq0x-svgs-projects-75254813.vercel.app`. Verificados 78 recursos y rutas en `www.gratitud.shop` con respuesta 200. En navegador de producción: botones naranja oficial con texto blanco, sin imágenes cargadas rotas ni desbordamiento. Almas comprobado mediante `vercel curl` autenticado: 200, rutas nuevas y botones secundarios propios. La URL Vercel de Almas requiere autenticación en navegador. No se reasignó `almasengratitud.com`, que continúa separado. El catálogo continúa sin persistencia en Neon.

Actualizado: 2 de diciembre de 2026. Directorio `/Users/user/Documents/SVG DEVS/GRATITUD`. Rama de trabajo vigente: `main`. Por instrucción del usuario, por ahora se desarrolla directamente allí, sin crear nuevas ramas.

El 2 de diciembre se integró una actualización de AI Studio (`a7f5847`) con fichas por café, bolsa de pedido, preparación de Wompi y una nueva pasada visual. La entrega se corrigió antes de publicar: seis imágenes referenciadas no existían en Git, cuatro composiciones completas habían quedado en `public/` y el endpoint de Wompi firmaba montos enviados por el cliente. Esos bloqueos se resolvieron y el despliegue pasa por GitHub Actions con token.

Comprobado en esta sesión: 27 pruebas, lint sin errores, TypeScript y build correctos; 14 rutas públicas con 200, sin imágenes rotas ni desbordamiento horizontal. Wompi sigue en modo WhatsApp, sin cobro real.

## Leer primero

- [Sistema visual y procedencia](sistema-visual.md): autoridad, originales, exclusiones, slots y pendientes.
- Contexto histórico externo: `/Users/user/Documents/SVG DEVS/GRATITUD COFFEE/handoff/README.md`. Contiene varios proyectos y estados históricos; no trasladar funciones del curso a esta aplicación por inferencia.
- Prompts externos: `/Users/user/Documents/SVG DEVS/GRATITUD COFFEE/SISTEMA-VISUAL/00-LEEME.md`.

## Alcance comprobado por inspección

Next.js App Router con vistas de Gratitud, revisión de Almas y panel. El catálogo y los borradores usan estado React en `lib/catalog-store.tsx`, sin persistencia en base de datos. La bolsa de pedido (`lib/commerce.ts`, `OrderBagDrawer`) también vive en el cliente. Recargar o reiniciar el contexto puede perder selecciones y ediciones.

Hay fichas públicas por café en `/cafes/[slug]` para las 18 referencias. La consulta se arma con presentación, molienda y cantidad, y termina en WhatsApp. No hay checkout productivo ni órdenes persistidas.

`/api/wompi/checkout-intent` permanece siempre en `whatsapp_confirmation`, ignora montos del cliente y no entrega firma ni llave pública. `/api/wompi/webhook` verifica el checksum y responde con `persisted: false`; no confirma pagos ni descuenta inventario. Ver `wompi-ecommerce-plan.md`.

El panel es de uso local en esta etapa. `middleware.ts` exige `ADMIN_ENABLED=true` incluso en localhost; si falta devuelve 404. Una vez habilitado exige sesión, salvo login. Hay login y logout, pero no se afirma una administración productiva activa. No se consultaron variables ni servicios.

Las compras y consultas se orientan a WhatsApp. No atribuir a esta base pagos, matrículas, correo, podcast publicado o funciones del proyecto anterior sin revisar su implementación. Precios, existencias, composición comercial del kit, horarios y próximas fechas requieren confirmación.

## Mapa de rutas y archivos

| Ruta | Archivo de ruta | Vista |
| --- | --- | --- |
| `/` | `app/(gratitud)/page.tsx` | `components/gratitud/GratitudHomeView.tsx` |
| `/cafes` | `app/(gratitud)/cafes/page.tsx` | `CoffeeCatalogView.tsx` |
| `/catas` | `app/(gratitud)/catas/page.tsx` | `TastingsView.tsx` |
| `/espacio` | `app/(gratitud)/espacio/page.tsx` | `SpaceView.tsx` |
| `/agenda` | `app/(gratitud)/agenda/page.tsx` | `AgendaGratitudView.tsx` |
| `/meditation-kit` | `app/(gratitud)/meditation-kit/page.tsx` | `MeditationKitLandingView.tsx` |
| `/productos/meditation-kit` | `app/(gratitud)/productos/meditation-kit/page.tsx` | `MeditationKitPdpView.tsx` |
| `/cafes/[slug]` | `app/(gratitud)/cafes/[slug]/page.tsx` | `CoffeePdpView.tsx` |

Las seis vistas abreviadas anteriores están en `components/gratitud/`.

| Ruta Almas | Archivo bajo `app/almas/` | Vista bajo `components/almas/` |
| --- | --- | --- |
| `/almas` | `page.tsx` | `AlmasHomeView.tsx` |
| `/almas/felipe` | `felipe/page.tsx` | `FelipeBioView.tsx` |
| `/almas/servicios` | `servicios/page.tsx` | `AlmasServicesView.tsx` |
| `/almas/experiencias` | `experiencias/page.tsx` | `AlmasExperiencesView.tsx` |
| `/almas/formacion` | `formacion/page.tsx` | `MagiaTrainingView.tsx` |
| `/almas/podcast` | `podcast/page.tsx` | `PodcastEmptyView.tsx` |

`app/almas/layout.tsx` declara `noindex`. En los hosts de Gratitud, el middleware redirige `/almas/*` a `https://almasengratitud.com`. Las rutas antiguas `/demo/*` redirigen; no son el mapa actual.

Panel: `app/admin/{login,catalogo,inventario,etiquetas,mockups,mapa}/page.tsx`. `/admin` se resuelve en middleware hacia `/admin/catalogo`. Componentes en `components/admin/`. APIs: `app/api/admin/login/route.ts`, `app/api/admin/logout/route.ts`, `app/api/chat/route.ts` y `app/api/health/db/route.ts`. Su presencia no prueba disponibilidad externa.

Fuentes transversales: `lib/links.ts` (rutas y activos), `lib/visual-assets.ts` (ilustraciones, procedencia funcional y placeholders), `components/shared/VisualArtwork.tsx`, `lib/commerce.ts` (bolsa y mensajes de pedido), `lib/wompi.ts` (contratos criptográficos), `lib/data/brands.ts`, `lib/data/shared.ts`, `lib/data/coffees.ts`, `lib/catalog-store.tsx`, `lib/catalog-logic.ts`, `lib/label-svg.ts`, `lib/mockup-warp.ts`, `components/shared/BrandFooter.tsx`.

Despliegue: `.github/workflows/deploy.yml` corre pruebas y Vercel CLI con token en cada push. `main` publica producción, otras ramas publican vista previa. La compilación ocurre en Vercel. `vercel.json` desactiva la integración Git. Detalle en `ops/DESPLIEGUE.md`.

Respaldo: `.github/workflows/backup.yml` copia cada push a `main` hacia `nelsonSVG/Gratitud-AI-STUDIO-NC`, rama `main`, con force push del mismo commit. Es una réplica exacta, no una rama de trabajo. No editar el respaldo a mano. Los workflows solo se ejecutan en `nelsonSVG/Gratitud`; en el respaldo quedan omitidos.

## Registro de integración local

- Pull del 2 de diciembre de 2026: `a7f5847` trajo fichas por café, bolsa de pedido, preparación de Wompi y una nueva pasada visual de AI Studio. Se conservaron los mockups y el catálogo.
- Corrección de release: las referencias a `hero_solar_coffee_phi`, `footer_lunar_mountains_art`, `catas_botanical_coffee_branch` y tres piezas de Almas no existían en Git. Se mapearon a las ilustraciones aprobadas ya versionadas; Almas usa sus SVG originales. Cuatro composiciones completas se movieron de `public/assets/aistudio` a `internal/design/references/upstream`, con hashes. La prueba de assets ahora recorre todo `ASSETS` y detecta cualquier archivo registrado que falte.
- Wompi: el endpoint ya no firma montos del cliente. Sin precios ni órdenes persistidas no hay cobro; la respuesta sigue siendo WhatsApp con `amountInCents: null`. Regresión en `lib/wompi-release.test.ts`.
- Icono de pestaña: `app/icon.svg` con el sol de marca.
- Verificación previa al push: 27 pruebas aprobadas; lint sin errores y cinco avisos preexistentes de `<img>`; TypeScript y build correctos. Navegador local en 14 rutas, sin imágenes rotas ni desbordamiento. `/admin` sin sesión redirige al login.

- Confirmado por encargo: cuatro composiciones aprobadas como dirección; el atlas es la referencia principal. Empaques actuales y fotografías reales se preservan.
- Archivos: cuatro referencias completas en `internal/design/references/`, seis ilustraciones raster PNG extraídas, dos recortes fotográficos conceptuales y dos copias WebP de fotos reales. Procedencia y coordenadas en `internal/design/extraction-manifest.json`.
- Gratitud: hero de taza solar sin fotografía degradada, productos sin tarjetas anidadas y con los mockups actuales, catas con cuatro modalidades, espacio real, kit, agenda con tres enlaces de evento, cotización institucional/internacional y enlace a Almas. No se cambió el catálogo.
- Almas: retrato original sin degradado superpuesto, dos cartas ilustradas, nombre Interiormente y placeholders P06/P07 para escucha y formación. Resto de contenido y taxonomía antigua conservados, por actualizar en otra tarea. No es un rediseño completo de Almas.
- Compartido: luna antes del footer, sin modificar el crédito SVG como última línea. Nueva tipografía acotada a `.visual-journal`, sin alterar fuentes de etiquetas.
- Prompts: ocho markdowns completos en el paquete externo `SISTEMA-VISUAL/prompts/`, con copias en `internal/design/prompts/`. P01/P02 para originales de alta resolución; P06/P07 cubren espacios reservados.
- Verificación: 19 pruebas aprobadas; `npm run lint` sin errores y con cinco avisos de `<img>` preexistentes; `npx tsc --noEmit` correcto; `npm run build` correcto. Ocho fuentes de mockups, etiquetas y catálogo conservan hashes idénticos a la base.
- Navegador local: home de Gratitud y Almas a 390 y 1440 px, sin desbordamiento horizontal. Imágenes de ambas decodificadas sin fallos, retrato original presente y etiquetas P06/P07 visibles solo en desarrollo. Se comprobó que el crédito queda último. Las seis rutas comerciales públicas consultadas respondieron 200.
- La inspección de diseño automática solo señaló el Arial preexistente en `.oryzo-legal`; no se cambió porque pertenece a la tipografía legal/etiquetas fuera del alcance.
- Un intento de captura que cambió `loading` antes de terminar la hidratación provocó un aviso de la herramienta; una navegación nueva sin esa mutación quedó sin errores de consola. No se añadió un parche para ocultarlo.
- Sin credenciales consultadas, cambios de base de datos, pagos o despliegue manual. Entrega de código autorizada por el usuario e integrada en `main`. Verificar su sincronización con `git status -sb` y el remoto antes de continuar.
- Regla operativa posterior: trabajar directamente en `main` por ahora. No crear nuevas ramas de desarrollo; no borrar las históricas sin autorización.

## Despliegue del 2 de diciembre de 2026

- Commit desplegado: `3230fc4`.
- Workflow: GitHub Actions ejecución `47016106712`, concluida en verde en 1 min 26 s.
- URL del despliegue: `https://gratitud-lezp2o7ux-svgs-projects-75254813.vercel.app`.
- Respaldo: ejecución `47016106765` en verde. `nelsonSVG/Gratitud-AI-STUDIO-NC` quedó en el mismo commit que `main`. Se usa una llave de despliegue ed25519 con escritura, guardada como `BACKUP_SSH_KEY`.
- Producción: `https://www.gratitud.shop`, con alias a `gratitud.shop` y `gratitud-ecosistema.vercel.app`.
- Pruebas en Actions: 27 aprobadas. La compilación la hace Vercel de forma remota porque `next/font` falló al descargar fuentes en el runner de GitHub; el build local y el de Vercel sí terminan correctos.
- Verificación en vivo: home, catálogo, ficha de café, catas, espacio, agenda, Meditation Kit y ficha del kit responden 200; `/admin` responde 404 sin sesión; `/almas` redirige 308 a `almasengratitud.com`; sitemap e icono 200.
- Navegador en producción: ocho rutas sin imágenes rotas ni desbordamiento horizontal; cero errores de consola tras desactivar el prefetch de `/admin` y de los enlaces cruzados a Almas.
- Wompi en producción: `POST /api/wompi/checkout-intent` responde `whatsapp_confirmation`, `wompiReady: false`, `amountInCents: null`, sin firma ni llave pública. No se ejecutó ningún cobro.
- Secretos del repositorio: `VERCEL_TOKEN`, `VERCEL_ORG_ID` y `VERCEL_PROJECT_ID` cargados. El token se envió por stdin desde la bóveda, sin imprimirlo.

## Siguiente trabajo

1. El usuario genera y entrega las piezas P01/P02 y P06/P07; revisar escala, transparencia y coherencia antes de actualizar `lib/visual-assets.ts`.
2. Validar visualmente los homes con el usuario. Las extracciones actuales proceden de imágenes de 793 × 1983 y no sustituyen originales de alta resolución.
3. Extender el sistema a páginas interiores y terminar el rediseño de Almas sin perder sus servicios.
4. Continúan pendientes el lápiz de inventario, el espacio conjunto de etiquetas/mockups, el editor visual de cajas y la persistencia en Neon. No se implementaron en esta sesión.
