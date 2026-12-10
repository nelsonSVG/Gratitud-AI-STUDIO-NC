# Recursos visuales: iconografía, pictogramas y campaña

Actualizado: 9 de diciembre de 2026. Estado: implementado en código y verificado en local. Sin despliegue.

Este documento es la referencia para cualquier agente, incluido Google AI Studio. El registro de datos vive en `lib/asset-registry.ts`; aquí se explican las reglas.

## Las cuatro capas

| Capa | Tecnología | Tamaño | Dónde |
| --- | --- | --- | --- |
| Grabado editorial | WebP, alta resolución | 360 a 600 px | Una pieza por sección. Hero secundario y bloques de atmósfera |
| Pictograma ilustrado | PNG 512 convertido a WebP 256 | 40 a 96 px | Tarjetas de beneficio y bloques expresivos |
| Icono de línea | SVG 24×24, trazo 1.5 | 16 a 32 px | Fichas, especificaciones, notas de cata |
| Acción de interfaz | Lucide React | 16 a 24 px | Flechas, menú, candado, carrito, check |

Reglas duras:

1. Nunca mezclar pictograma y icono de línea en la misma fila o tarjeta.
2. Un pictograma nunca sustituye una acción de Lucide.
3. Máximo un grabado grande por viewport.
4. Naranja `#FF6100` en Gratitud. Dorado `#856632` en Almas. Blanco sobre petróleo `#0D3A52`.
5. Los pictogramas son archivos naranjas: no se tiñen con filtros. Almas conserva su line-art dorado en `HolisticLineArt.tsx`.
6. `HolisticLineArt.tsx` no se modifica desde este sistema: es grabado conceptual con otra función.

## Componente

`components/shared/BrandIcon.tsx`

- `<BrandIcon name="cherry" size={24} />` hereda color con `currentColor`.
- `<BrandPictogram name="gift" size={72} />` carga el WebP optimizado.
- Si no se pasa `title`, el recurso se marca decorativo con `aria-hidden`. Si comunica contenido, pasar `title`.

Los doce nombres de línea: `cherry`, `chocolate`, `coffee-bag`, `coffee-beans`, `crema`, `espresso-cup`, `espresso-machine`, `gift`, `grape`, `mountain`, `travel`, `work`.

Los veintitrés pictogramas base añaden: `buddha`, `coffee-branch`, `energy`, `incense`, `lotus`, `mandala`, `meditation`, `moon`, `quartz`, `sun`, `tarot`.

Logística suma seis: `delivery`, `pickup`, `order-confirmed`, `cash-on-delivery`, `location`, `whatsapp`. En el formulario se usan de 40 a 48 px. Sobre el fondo naranja van en blanco, de 80 a 96 px y sin chip: se invierten con `brightness-0 invert`.

## Dónde se usa

| Pieza | Uso |
| --- | --- |
| `regalo-espresso-orbitas` | Reserva: correo y redes. La home usa la foto del producto |
| `taza-notas-ancestros` | Notas de cata de Ancestros en la landing |
| `brujula-cafe` | Cierre de la landing |
| `regalo-estrellas-botanicas` | Reserva: correo de temporada y redes |
| `banner-cafe-estrellas` | Divisor grabado en la home y en la landing, uno por página |
| `orbita-cafe-artesanal` | Bloque de tres pasos: el kit grabado |
| `espresso-sol-luna` | Reserva: anuncios y blog |
| `post-combo-navidad` | Material interno. Muestra $185.000, no republicar sin actualizar precio |

## Hero del Kit Navidad

El hero usa cinco capas alineadas al mismo frame 4:5 en `public/assets/gratitud/productos/kit-navidad/hero/`:

| Capa | z | Paralaje |
| --- | --- | --- |
| `01-orbita-posterior` | 10 | -8% |
| `03-maquina` | 30 | -2% |
| `04-bolsa` | 40 | -7% |
| `02-taza` | 45 | -12% |
| `05-orbita-anterior` | 50 | -18% |

La taza va delante de la máquina y la bolsa, y detrás de la órbita frontal. La máquina y la bolsa se mueven a velocidades distintas para que la composición cambie con el scroll sin romper la alineación del frame.

`composicion-completa.webp` es el respaldo plano para redes y Open Graph. Las capas nunca se usan sueltas como producto: la taza de la foto no está incluida en el kit y la página lo aclara.

Reglas: solo transform y opacity, sin sombras ni halos. Paralaje de scroll en todos los tamaños, con el 90% del recorrido en móvil (recortado al marco) y completo desde 1280 px. Puntero solo con mouse fino. Composición estática con movimiento reducido.

## Organización de archivos

```text
public/assets/gratitud/
  logos/
  fotos/
  productos/kit-navidad/
  ilustraciones/campana-navidad/
  iconos/linea/                   SVG originales
  iconos/pictogramas/             WebP para interfaz
  iconos/pictogramas/originales/  PNG 512 descargables
  empaques/
public/descargas/                 Paquetes de marca e iconografía
internal/design/campanas/navidad/ Material de campaña que no se publica
```

Regla de nombres: descriptivo en español o clave estable en inglés para iconos, sin prefijos numéricos ni fechas. Los archivos existentes no se renombran sin autorización.

## Estado de los recursos

`lib/asset-registry.ts` distingue `en-uso`, `reserva`, `sin-uso` e `interno`. Una prueba (`lib/kit-navidad.test.ts`) verifica que todo recurso `en-uso` exista en disco y que cada pictograma conserve su original. Si un archivo se borra o se renombra, la suite falla.

## Descargas en el panel

`/admin/branding` ofrece:

- `descargas/marca-gratitud-almas.zip`: logos SVG, PNG y PDF de ambas marcas, etiqueta y símbolo Phi.
- `descargas/iconografia-gratitud.zip`: doce SVG y veintitrés PNG originales.

El archivo editable maestro (`.ai`) no se distribuye. Vive en el material interno del estudio.

## Verde eliminado

- `#34483C` en `lib/label-svg.ts` pasó a `#444444`, gris oficial de logos.
- `#27372D` en hover de botones petróleo pasó a `#082B3D`.
- Estados de éxito en el panel usaban `green-*` de Tailwind y pasaron a tintes de petróleo.

Pendiente: los `accentColor` guardados en base de datos conservan el valor anterior. Cambiar el literal no migra etiquetas existentes. Hay que auditar esos registros o volver a guardar cada etiqueta.

Cambio autorizado: el usuario pidió eliminar el verde de todo el sitio. `internal/design/packaging-baseline.json` actualizó el hash de `lib/label-svg.ts`. Los demás archivos protegidos siguen idénticos. La prueba que ordena el árbol público ahora admite `productos`, `iconos` y `descargas`.

## Iconografía original de notas y preparación

Set nuevo de 44 iconos en línea naranja, generado por el equipo el 10 de diciembre de 2026.

- `public/assets/gratitud/iconos/notas/`: 33 iconos de notas de cata. 32 en uso, `note-mint` en reserva.
- `public/assets/gratitud/iconos/preparacion/`: siete métodos en uso; `coffee-beans` y `coffee-ground` en reserva.
- `public/assets/gratitud/iconos/estados/`: agotado y próximamente, usados en catálogo, tienda y fichas.
- `internal/design/iconografia/originales/`: PNG de 1024 px y lámina de previsualización, fuera de lo público.

Detalle, proceso de derivado y cómo ampliar el set en `handoff/iconografia.md`.

## Pendientes

1. Auditar `accentColor` persistidos y migrar los que sigan en verde.
2. Revisar el LED verde de la máquina en la fotografía de producto. Decidir entre foto apagada y aceptar el verde real del equipo.
3. Sustituir `01_Espresso` por un original de al menos 2000 px de ancho si aparece.
4. Autorizar o descartar el uso del banner como divisor de la home.
