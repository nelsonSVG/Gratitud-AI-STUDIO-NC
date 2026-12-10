# Recursos visuales

Reorganización local: 3 de diciembre de 2026. Ampliación: 9 de diciembre de 2026. Solo cambian ubicaciones y referencias, no los bytes de las imágenes. Este inventario no acredita un despliegue ni una aprobación visual nueva.

El estado de cada recurso vive en `lib/asset-registry.ts` (`en-uso`, `reserva`, `sin-uso`, `interno`). Las reglas de iconografía y campaña están en [handoff/recursos-visuales.md](handoff/recursos-visuales.md).

## Campaña Navidad

| Recurso | Ruta | Estado |
| --- | --- | --- |
| Producto completo | [kit-navidad](public/assets/gratitud/productos/kit-navidad/) | En uso, landing |
| Grabados de campaña | [campana-navidad](public/assets/gratitud/ilustraciones/campana-navidad/) | Tres en uso, tres en reserva |
| Iconos de línea | [linea](public/assets/gratitud/iconos/linea/) | En uso, SVG original |
| Pictogramas | [pictogramas](public/assets/gratitud/iconos/pictogramas/) | WebP en uso, PNG original en `originales/` |
| Descargas de marca | [descargas](public/descargas/) | Paquetes para el panel |

## Acceso rápido

| Recurso | Gratitud | Almas |
| --- | --- | --- |
| Ilustraciones disponibles en la aplicación | [ilustraciones](public/assets/gratitud/ilustraciones/) | [ilustraciones](public/assets/almas/ilustraciones/) |
| Logos originales | [logos](public/assets/gratitud/logos/) | [logos](public/assets/almas/logos/) |
| Fotografías reales suministradas | [fotos](public/assets/gratitud/fotos/) | [fotos](public/assets/almas/fotos/) |
| Fotografías y escenas conceptuales | [conceptos](public/assets/gratitud/conceptos/) | [conceptos](public/assets/almas/conceptos/) |
| Empaques oficiales | [empaques](public/assets/gratitud/empaques/) | No aplica |
| Afiches suministrados | No aplica | [afiches](public/assets/almas/afiches/) |

Las ilustraciones incluyen originales SVG, extracciones rasterizadas y piezas editoriales generadas. Su ubicación no convierte un PNG en vector ni una propuesta en original aprobado. Los conceptos no prueban inventario, arquitectura, personas ni productos reales.

Los nombres existentes se conservan para facilitar su identificación. Las tres fuentes PNG de empaques mantienen también sus nombres y hashes originales. Las bolsas de `conceptos/` no son sustitutos de esos empaques.

## Registros de la aplicación

- `lib/links.ts`: conserva todas las claves de `ASSETS`, con las rutas nuevas.
- `lib/visual-assets.ts`: conserva sus exports y slots, su procedencia y la distinción entre fotografía real y conceptual.
- Estar disponible en estos registros no significa aparecer en todas las páginas.
- Las fotos compartidas del espacio viven en `gratitud/fotos/`; los retratos de Felipe y sus afiches viven en Almas.
- Las piezas editoriales doradas viven en `almas/ilustraciones/`. Las versiones naranjas de podcast y formación también están allí por su uso en Almas.

## Archivo interno, fuera de la web

- `internal/design/references/sin-uso/gratitud/` y `sin-uso/almas/`: piezas sin referencias de código al momento de la reorganización.
- `internal/design/references/sin-uso/importacion-aistudio/`: cuatro recursos públicos importados que no se utilizaban.
- `internal/design/references/importacion-aistudio/`: los 14 archivos antes ubicados en `src/assets/images/`, conservados individualmente aunque existan copias.
- `internal/design/references/` y `references/upstream/`: referencias completas históricas, nunca material público.

No se eliminó ni deduplicó ningún archivo. Antes de recuperar una pieza archivada, revisar su procedencia y aprobación, moverla a la categoría correcta y registrarla explícitamente.

## Procedencia y comprobación

`internal/design/asset-moves.json` registra 97 movimientos con ruta anterior, ruta actual y SHA-256: 70 archivos públicos categorizados, 13 archivos sin uso archivados y 14 originales importados archivados. Es un registro de esta operación, no un catálogo de aprobaciones.

`internal/design/extraction-manifest.json` conserva sus hashes y datos históricos de extracción; sus referencias a fotos fuente apuntan a las ubicaciones actuales. `internal/design/packaging-baseline.json` conserva todos sus hashes, con solo las tres rutas PNG actualizadas.

`npm test` comprueba categorías públicas, resolución de los registros, identidad de los archivos trasladados y la base protegida de empaques.
