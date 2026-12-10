# Iconografía de Gratitud

Actualizado: 10 de diciembre de 2026. Fuente: set original generado por el equipo, 44 iconos en línea naranja `#FF6100` sobre 1024 px.

## Dónde vive cada cosa

| Carpeta | Qué contiene | Estado |
| --- | --- | --- |
| `public/assets/gratitud/iconos/notas/` | 33 iconos de notas de cata, WebP 96 px | Público, en uso |
| `public/assets/gratitud/iconos/preparacion/` | 7 métodos de preparación + grano y molido, WebP 96 px | Público, en uso |
| `public/assets/gratitud/iconos/estados/` | Agotado y próximamente, WebP 64 px | Público, en uso |
| `public/assets/gratitud/iconos/linea/` | 12 iconos vectoriales de interfaz, trazo 1.35 | Público, en uso |
| `public/assets/gratitud/iconos/pictogramas/` | 23 pictogramas WebP 256 px para bloques expresivos | Público, en uso |
| `internal/design/iconografia/originales/` | 44 PNG originales de 1024 px y la lámina de previsualización | Interno, no publicado |

Los originales se guardan en `internal/` para no publicar archivos de 5,6 MB. Lo público se genera derivado: mismo dibujo, trazo engrosado 1,7 px antes de reducir para que se lea a 24 px.

## Notas de cata

33 archivos `note-*.webp`. El texto de la nota decide cuál se usa, en `lib/note-icons.ts`.

En uso: 32.
En reserva: `note-mint` (menta), porque ningún café del catálogo la declara.

Cada nota del catálogo se muestra con su icono. Si una nota no tiene dibujo, se muestra sin icono, nunca con uno equivocado.

## Preparación

Siete métodos en uso: V60, espresso, moka, Aeropress, prensa francesa, cold brew y filtro clásico. Se ven al elegir "Molido a la medida" en cualquier ficha.

En reserva: `coffee-beans` y `coffee-ground`. La selección de grano o molido sigue usando los iconos vectoriales porque se colorean según el estado y se ven bien a 24 px.

## Estados

- `state-sold-out`: PAPAYO Christmas Edition.
- `state-coming-soon`: Meditation Kit.

## Regenerar o ampliar

Los originales están intactos. Si se agrega una nota nueva:

1. Subir el PNG de 1024 px a `internal/design/iconografia/originales/`.
2. Generar el derivado con el mismo proceso:
   `magick original.png -resize 256x256 -morphology Dilate Disk:1.7 -resize 96x96 -strip -quality 92 destino.webp`
3. Registrarlo en `lib/asset-registry.ts` y asignarlo en `lib/note-icons.ts`.

## Pendiente

Unificar en español las notas que están en inglés (`watermelon`, `passion fruit`, `yellow fruits`, `sugra brown`, `ripe cherry`, `red fruits`, `spicy notes`). El icono ya es correcto; solo cambia el texto.
