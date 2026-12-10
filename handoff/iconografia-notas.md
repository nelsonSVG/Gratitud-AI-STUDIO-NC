# Iconografía de notas de cata

Actualizado: 10 de diciembre de 2026.
Uso: generar los iconos que faltan y reemplazarlos en el sitio.

## Cómo se usan hoy

Cada nota del catálogo se muestra como una etiqueta con un icono de línea, igual que en el Kit Navidad. El icono solo se asigna cuando representa la nota. Si no hay coincidencia, la nota se muestra sin icono.

Archivos que intervienen:

- `lib/tasting-notes.ts`: decide qué icono corresponde a cada nota.
- `components/shared/TastingNoteBadges.tsx`: dibuja la etiqueta.
- `components/shared/BrandIcon.tsx`: guarda los iconos de línea.

## Lo que ya existe y sirve

| Nota | Icono actual |
| --- | --- |
| Cereza, ripe cherry, cherry | `cherry` |
| Uva | `grape` |
| Fresa, frambuesa, mora, frutos rojos, frutos azules | `berry` (familia) |
| Chocolate, chocolate oscuro, cacao | `chocolate` |
| Piña | `tropical` |
| Naranja, cáscara de naranja | `citrus` |
| Flor de Jamaica, flor de saúco, té de rosas, passionflower | `floral` (familia) |
| Miel, honey | `honey` |
| Spicy notes | `spice` (familia) |
| Cuerpo cremoso | `crema` |

Pictogramas ya generados en el proyecto, útiles como referencia de estilo: `cherry`, `chocolate`, `grape`, `crema`, `coffee-beans`, `coffee-branch` en `public/assets/gratitud/iconos/pictogramas/`.

## Notas sin icono propio, listas para generar

Se muestran hoy sin icono. Son las que necesitan dibujo nuevo.

### Frutas

1. Sandía (`watermelon`, Sacred)
2. Maracuyá (`passion fruit`, `passionfruit`, DHARMA y SIDRA)
3. Guayaba (`guava jam`, `mermelada de guayaba`)
4. Banano (`dulce de banano`, SL28)
5. Coco (`coconut lemonade`, Golden)
6. Frutos amarillos (`yellow fruits`, DHARMA)

### Flores y botánica

7. Flor de saúco (Geisha), distinta de la flor genérica
8. Limonaria (`limonaria`, Geisha)
9. Flor de Jamaica (Papayo), si se quiere distinta de la flor genérica

### Dulces y especias

10. Panela o azúcar morena (`sugra brown`, Hermetic)
11. Azúcar blanco (SL28)
12. Vainilla (SAMSARA, Hermetic, Papayo HidroHoney)
13. Cardamomo (Anubis)
14. Azafrán (Anubis)
15. Chile (Bourbon Ají)

### Textura

16. Cuerpo sedoso (Bourbon Ají, Geisha)
17. Cuerpo brillante (Sudán Rumé)

## Cómo entregarlos

Formato ideal: SVG de línea, trazo uniforme, sin relleno, `currentColor`, lienzo cuadrado de 24 × 24 con 2 px de margen. Si son PNG, que sean de 256 px con transparencia.

Nombre sugerido por archivo, para conectarlos sin ambigüedad:

```
note-watermelon.svg
note-passion-fruit.svg
note-guava.svg
note-banana.svg
note-coconut.svg
note-yellow-fruits.svg
note-elderflower.svg
note-lemongrass.svg
note-hibiscus.svg
note-panela.svg
note-white-sugar.svg
note-vanilla.svg
note-cardamom.svg
note-saffron.svg
note-chile.svg
note-silky-body.svg
note-bright-body.svg
```

Al recibirlos se registran en `BrandIcon`, se asignan en `lib/tasting-notes.ts` y cada nota deja de depender de una familia genérica.

## Nota de contenido

Varias notas están escritas en inglés en el catálogo: `watermelon`, `passion fruit`, `yellow fruits`, `coconut lemonade`, `sugra brown`, `ripe cherry`, `red fruits`, `spicy notes`. Conviene unificarlas en español antes de publicar la iconografía definitiva.
