# Sistema visual de Gratitud y Almas

Fecha: 2 de diciembre de 2026. Estado: dirección aprobada e integración parcial verificada en local. La aprobación estética no certifica todos los objetos, textos ni escenas de las imágenes generadas.

## Jerarquía de autoridad

1. Instrucciones explícitas del usuario: conservar los empaques actuales; usar el lugar y los retratos reales; mantener todas las ofertas.
2. Originales de marca y fuentes actuales de empaque y etiquetas.
3. Cuatro composiciones aprobadas, exclusivamente para lenguaje gráfico, ritmo y composición. El atlas es la referencia principal.
4. Extracciones rasterizadas de estas composiciones: material derivado provisional con procedencia.
5. Prompts y futuras generaciones: propuestas pendientes de revisión, nunca sustituciones automáticas.

Las instrucciones históricas que describen direcciones anteriores no anulan esta aprobación. Ante conflicto con contenido comercial o identidad real, prevalecen los originales y se consulta al usuario.

## Fuentes y procedencia

Originales indicados por el usuario en `~/Downloads/`:

- `Gratitud Coffee_ atlas de símbolos.png`: cuarta imagen aprobada. Taza grabada naranja con sol y hojas de café para hero; luna y montañas antes del footer.
- `Cartel vivo_ café y gratitud.png`.
- `Gratitud Coffee_ café, luz y sombra.png`.
- `Ritual abierto en Gratitud Coffee.png`.

Las cuatro imágenes de 793 × 1983 px se comprobaron y copiaron a `internal/design/references/`, fuera de la web pública, y a `SISTEMA-VISUAL/referencias/` en el proyecto de contexto. El atlas está en `03-atlas-simbolos.png`. `internal/design/extraction-manifest.json` registra recortes, transformaciones y hashes. No se ha hecho una auditoría legal de derechos.

Cada derivado debe registrar original, zona recortada, transformaciones, dimensiones, transparencia y responsable de revisión. No identificar una extracción como original vectorial. No envolver un PNG en SVG y llamarlo vector. No inventar trazados ni procedencias.

## Lenguaje compartido

Grabado editorial de línea fina con trama orgánica, símbolos solares y lunares, café y botánica:
- **Gratitud Coffee**: naranja `#FF6100` sobre papel `#F8F7F2` / blanco, y blanco `#FFFFFF` sobre azul petróleo `#0D3A52` (ej. Catas).
- **Almas en Gratitud y Almas Aliadas**: dorado `#856632` sobre marfil `#FAF7F2` / blanco, y `#C6A56D` sobre noche cálida `#221E19`.
- **Gris oficial de logos**: `#444444` (`--brand-gray`).
- **Favicon oficial**: símbolo Phi (`BRANDING/SVG/SIMBOLO 3.svg`) en `#FF6100` (`app/icon.svg`).
- **Proporción fotográfica**: relación `1:1` para fotografías editoriales y tarjetas destacadas.
- **Panel de branding**: documentado en `/admin/branding` (`BrandingAdminView.tsx`).

El Buda meditando con taza Phi dirige la apertura de Gratitud (`buddhaCoffee`), la taza solar (`solarCoffee`) abre `/cafes`, y el horizonte lunar/holístico cierra antes del footer (`lunarMountains` en Gratitud, `holisticHorizonGold` en Almas). Almas cuenta con 7 ilustraciones únicas en `#856632` para sus 7 servicios, bloque propio de Almas Aliadas, Magia I y Podcast en `#856632`, y navegación superior bidireccional hacia Gratitud Coffee.

Las capturas no identifican fuentes tipográficas con certeza. No afirmar que una familia está aprobada ni instalar una fuente por parecido. Revisar el código actual y validar cualquier cambio tipográfico por separado. Las piezas gráficas no contienen textos, logos ni interfaces.

## Diálogos y tarjetas de marca (Gratitud Coffee)

Ajuste en local pendiente de publicación: el usuario pidió pictogramas naranjas sin círculo, sobretítulos más legibles y modales blancos con cabecera cálida que se desvanece a blanco. La cabecera usa el icono junto al título; retomar el pedido centra el regalo y el título. El selector de café elimina el sobretítulo redundante. Las reglas históricas de insignia circular y color de sobretítulo de esta sección quedan sustituidas por esta decisión.

Aprobado por el usuario el 10 de diciembre de 2026 a partir de los diálogos del checkout del Kit Navidad. Es la regla para todo lo que interrumpe al visitante en Gratitud Coffee. Almas no la usa todavía.

Piezas en `components/gratitud/`:

- `BrandSurface.tsx`: insignia, marca de agua, sobretítulo y clases de botón. Valores únicos; nadie los reescribe.
- `BrandDialog.tsx`: diálogos, con o sin botón de cerrar y con cuerpo desplazable.
- `BrandCard.tsx`: la misma receta en tarjetas. `stacked` para bloques que abren un paso, `inline` para datos del pedido.
- `useModalBehavior.ts`: foco, Escape, Tab y bloqueo de desplazamiento. Lo comparten el diálogo y la bolsa del catálogo.

Receta:

- Papel `#FFFDF9`. Cabecera con degradado radial muy tenue (`#FFF0E2` a `#FDF7ED`, fundido al papel).
- Insignia circular naranja `#FF6100` de 40 px con el pictograma de la galería en blanco. Si no existe un pictograma con ese significado (aviso, reiniciar), icono de Lucide en blanco con trazo 2.2.
- Marca de agua con el símbolo Phi oficial (`SIMBOLO_3_585aa869.svg`), esquina superior derecha, rotado 12 grados, opacidad 0.08. Siempre decorativa.
- Sobretítulo de 10 px en `#8A4B00`. Solo cuando nombra un estado (pedido guardado, falta un dato, en tu pedido). Nunca como adorno sobre un título.
- Título de 22 a 24 px, peso 700. Botones apilados, ancho completo, altura mínima 48 px y texto de una sola línea.
- Profundidad declarada una vez: el diálogo lleva sombra, la tarjeta lleva borde fino `#E8E1D3` y ninguna de las dos lleva ambos.
- Movimiento: una sola entrada de 200 ms (`dialog-in`), desactivada con `prefers-reduced-motion`.

Reglas:

- Iconos: pictograma de la galería a 32 px o más; icono de línea de marca (`BrandIcon`) de 16 a 20 px; Lucide para acciones (cerrar, flechas, más, menos). El pictograma de línea se pierde por debajo de 32 px.
- WhatsApp usa el pictograma `whatsapp` de la galería en bloques expresivos y su glifo oficial (`WhatsAppIcon`) en botones y enlaces pequeños.
- Solo el último diálogo abierto responde al teclado. Escape cierra, Tab circula dentro y el foco vuelve a lo que abrió el diálogo.
- Un botón por línea. Si la etiqueta no cabe, se ensancha el diálogo (440 o 560 px); el texto no se parte.
- Vaciar un pedido siempre pide confirmación, también desde el diálogo de retomar.

Dónde está aplicado (verificado en local a 390 y 1440 px, pendiente de producción):

- `/pedido/kit-navidad`: aviso de datos faltantes, confirmación de vaciar, retomar el pedido (ahora es un diálogo con resumen), selector de café, tarjeta "¿Sumamos algo a tu pedido?", tarjeta de sugerencia, resumen de entrega, "Confirmas por WhatsApp" y aviso de pedido guardado.
- `/regalos/kit-navidad`: envío y recogida bajo la foto de "Pide tu kit", sin tarjeta. "Cómo llegar" abre el punto de Gratitud Coffee en Google Maps (`VENUE.mapsSearch`), no la ruta.
- Bolsa del catálogo (`OrderBagDrawer`): cabecera y comportamiento del diálogo.

Criterio de copy sobre la recogida: se nombra el local ("Recogida sin costo en Gratitud Coffee") y debajo la dirección. El mensaje de WhatsApp pide día y horario. No se usa "Modelia" como nombre del lugar.

Fuera de alcance por ahora: diálogos de Almas Magia, visor de obras (`VisualArtwork`) y panel de administración. Heredan la regla cuando se toque su interfaz; Almas necesita la variante dorada.

## Fuentes protegidas: conservar exactamente

No editar, regenerar, recolorear, reemplazar ni sobrescribir en esta integración:

- `components/shared/StudioBagMockup.tsx`.
- `components/shared/LabelHtmlArtboard.tsx`.
- `lib/mockup-warp.ts` y `lib/label-svg.ts`.
- Fuentes actuales de etiquetas y sus logos, incluido `public/assets/aistudio/ETIQUETA_LOGO_75b55813.svg`.
- PNG oficiales `public/assets/aistudio/gratitud_azul_32f18d1f.png`, `gratitud_transparente_257da25d.png` y `gratitud_rojo_512a6761.png`.
- Datos y asignaciones vigentes de acabado en `lib/data/coffees.ts`, `lib/types.ts` y `lib/links.ts`.

No copiar de las composiciones las bolsas, etiquetas, colores de empaque ni nombres inventados. El azul petróleo actual, el transparente y el rojo mantienen sus reglas existentes. La dirección visual no autoriza cambiar el mockup, su perspectiva, etiqueta colgante, cordón o acabado.

Las fotografías originales del espacio y de Felipe son autoridad sobre arquitectura y personas. `lib/links.ts`, sección `ASSETS.photos`, localiza las fuentes actuales. No sustituirlas por locales fabricados o retratos sintéticos. Una fotografía generada de preparación genérica no es evidencia del lugar.

## Contrato de integración previsto

Implementación local: `lib/visual-assets.ts`, `components/shared/VisualArtwork.tsx`, estilos `.visual-journal` en `app/globals.css`, home de Gratitud y ajustes parciales a Almas y `BrandFooter`. El catálogo sigue usando `StudioBagMockup` con sus fuentes y asignaciones originales.

Archivo conserva titulares, ahora en caja natural y peso 800 en las superficies nuevas; Source Sans 3, ya cargada, se utiliza para lectura. Son decisiones locales de implementación, no familias deducidas de los píxeles ni una aprobación tipográfica adicional. Tokens `--visual-*`: papel `#F9FAF4`, tinta `#23251F`, naranja `#FF6100`, petróleo `#124B4E`. No afectan las fuentes de las etiquetas.

Las composiciones completas permanecen internas. Solo ilustraciones aisladas revisadas pueden ir a `public/assets/visual/illustrations/`. Preservar contenido y navegación, footer SVG como última línea y acceso discreto al equipo.

| ID de slot | Uso previsto | Extracción pública prevista | Estado documental |
| --- | --- | --- | --- |
| `solarCoffee` | Hero de Gratitud | `/assets/visual/illustrations/solar-coffee.png` | Integrado, raster 480 × 478, original de alta resolución pendiente P01 |
| `lunarMountains` | Cierre de ambas marcas antes del footer | `/assets/visual/illustrations/lunar-mountains.png` | Integrado, raster 330 × 188, P02 |
| `coffeeBranch` | Recurso disponible para catas | `/assets/visual/illustrations/coffee-branch.png` | Extraído, no colocado todavía en el home, P03 |
| `meditation` | Sección del kit, símbolo no inventario | `/assets/visual/illustrations/meditation.png` | Integrado a pequeña escala, P04 |
| `tarot` | Bajo el retrato real de Almas | `/assets/visual/illustrations/tarot-pair.png` | Integrado, no sustituye cartas oficiales, P05 |
| sin slot activo | Reserva botánica | `/assets/visual/illustrations/botanical-sun.png` | Extraído, sin colocación activa; no confundir con pieza final |
| `podcast` | Escucha y podcast | `src: null` | Placeholder local, P06, sin estudio ni episodios inventados |
| `formation` | Formación | `src: null` | Placeholder local, P07, sin inventar programa |
| `VISUAL_PHOTOS.pour` | Cata genérica | `/assets/visual/photos/conceptual/coffee-pour.webp` | Recorte del atlas integrado; P08 para reemplazo de alta resolución |

Los placeholders tienen espacio reservado y un identificador P06/P07 visible solo en desarrollo. No son imágenes finales y no cargan una URL rota. Las instrucciones completas no se envían al navegador. En producción se oculta la etiqueta técnica. El registro tipado permite sustituir el `src` después de revisar cada entrega.

Las extracciones conservan su resolución limitada, sin ampliación artificial. Se aisló tinta naranja o negra, se recoloreó a naranja y se retiraron residuos de texto y la marca generada dentro de la taza. No son originales vectoriales.

`VISUAL_PHOTOS.venue` y `.room` son copias WebP de fotografías reales suministradas; `.pour` y `.kit` son recortes conceptuales del atlas, identificados como tales en las vistas. No se usaron el local ni las bolsas inventados de las capturas. Los originales permanecen intactos.

## Prompts y futuros originales

Índice completo en `/Users/user/Documents/SVG DEVS/GRATITUD COFFEE/SISTEMA-VISUAL/00-LEEME.md`. Los ocho archivos son autocontenidos y tienen instrucciones de uso en español y generación en inglés.

Los nombres futuros `taza-solar-original.png`, `luna-montanas-original.png`, `rama-cafe-original.png`, `meditacion-original.png`, `tarot-lunar-original.png`, `escucha-podcast-original.png`, `alquimia-formacion-original.png` y `foto-cata-concepto.png` no se distribuyen automáticamente. Generar, revisar, registrar y aprobar antes de mapearlos a los slots. No confundirlos con las extracciones previstas.

## Verificación y trabajo restante

Verificar semejanza con el atlas, bordes sin halos, PNG alpha real, ausencia de textos residuales y transparencia que no elimine trama fina. Confirmar lectura móvil, contraste y que la ilustración no tape títulos ni CTA. Si es decorativa, usar alternativa vacía; si comunica contenido, describirlo sin presentar símbolos como producto incluido.

`internal/design/packaging-baseline.json` conserva hashes de ocho fuentes protegidas previas a esta integración. `lib/visual-assets.test.ts` verifica su identidad y la distinción entre recursos reales, conceptuales y pendientes. `npm test` incluye todos los `lib/*.test.ts`.

El cierre de pruebas y revisión de navegador se registra en `handoff/README.md`. No hay autorización de despliegue. Almas recibió solo ajustes parciales, no un rediseño completo; sigue pendiente actualizar su taxonomía de servicios, navegación y páginas interiores. Tampoco se implementaron el editor Canva, la unión de etiquetas/mockups, el lápiz de inventario o la persistencia.
