# Gratitud Coffee & Almas en Gratitud: ecosistema digital

Base de trabajo en Next.js (App Router), React, TypeScript y Tailwind CSS para dos sitios independientes que conviven en fase de revisión junto a un panel unificado de catálogo, inventario, etiquetas SVG y mockups.

## Estado de despliegue

- Proyecto Vercel: `gratitud-ecosistema`.
- Base de datos: Neon compartida, provisionada y conectada al proyecto; el código todavía no lee ni escribe en ella.
- Rutas actuales: `/demo/gratitud/*` y `/demo/almas/*`. La separación por dominio está pendiente.
- Material interno: `internal/`, fuera de `public/`. No se sirve y no debe publicarse.
- El catálogo público no contiene nombres de finca ni de caficultor. Una prueba lo verifica.

## Comandos reales del proyecto

```bash
npm install       # Instala dependencias
npm run dev       # Inicia el servidor de desarrollo en el puerto 3000
npm test          # Ejecuta las pruebas de lógica y privacidad del catálogo
npm run build     # Compila la aplicación Next.js para producción
npm run lint      # Ejecuta ESLint sobre el proyecto
```

## Alcance y arquitectura modular

El proyecto está organizado para poder separar ambos sitios en producción (`gratitud.shop` y `almasengratitud.com`) sin reescribir lógica ni enlaces dispersos:

- `lib/links.ts`: mapa centralizado de rutas locales, futuros dominios de producción, enlaces de WhatsApp (`https://wa.me/573184796097`) y rutas de activos.
- `lib/data/brands.ts`: metadatos de marca, credencial verificada de Felipe Trujillo, lista de datos pendientes e inventario fotográfico.
- `lib/data/coffees.ts`: las 18 referencias exactas del PDF `Papayo Christmas.pdf`, con `internalSourceOnly` (CREATOR / FARM) aislado y eliminado de toda salida pública.
- `lib/data/shared.ts`: objeto único de `MEDITATION_KIT`, eventos compartidos (`Ritual del Solsticio de Invierno`, `Renueva tu energía para este 2027`, `Ancestral Brews Experience`), 7 servicios de Almas y ficha `Magia I`.
- `lib/catalog-logic.ts` y `lib/label-svg.ts`: lógica pura de sanitización pública, formato de inventario (`Pendiente de registrar`), generación SVG vectorial real de etiquetas y detección de desbordamiento de texto.
- `components/gratitud/`, `components/almas/`, `components/admin/`, `components/shared/`: componentes desacoplados por marca.

## Lista completa de rutas

- `/` — Índice de revisión del prototipo (herramienta interna, no futura homepage pública)
- `/demo/gratitud` — Home de Gratitud Coffee
- `/demo/gratitud/cafes` — Catálogo de los 18 cafés del PDF (sanitizado)
- `/demo/gratitud/catas` — Modalidades de cata (`Personal`, `Regalo`, `Familia`, `Empresa`) + formulario demostrativo
- `/demo/gratitud/espacio` — El espacio en Modelia, Bogotá
- `/demo/gratitud/agenda` — Agenda con distinción explícita entre `Organiza` y `Lugar`
- `/demo/gratitud/productos/meditation-kit` — Ficha comercial de producto del Meditation Kit
- `/demo/gratitud/meditation-kit` — Landing dedicada al Meditation Kit
- `/demo/almas` — Home de Almas en Gratitud
- `/demo/almas/felipe` — Trayectoria y credencial de Felipe Trujillo
- `/demo/almas/servicios` — Los 7 servicios de acompañamiento
- `/demo/almas/experiencias` — Experiencias, Solsticio, Arcano 2027 y Ancestral Brews (`Próximamente`)
- `/demo/almas/formacion` — Ficha del curso `Magia I` (8 módulos en vivo por Zoom)
- `/demo/almas/podcast` — Estado vacío cuidado del podcast
- `/demo/admin/catalogo` — Catálogo unificado de demostración local + creación de borradores con etiqueta automática
- `/demo/admin/inventario` — Existencias en borrador (`Pendiente de registrar` para conteos no definidos)
- `/demo/admin/etiquetas` — Editor SVG vectorial con dimensiones configurables, detección de desbordamiento y exportación SVG/PNG/Impresión PDF
- `/demo/admin/mockups` — Mockups minimalistas de empaque azul petróleo, transparente y Navidad con capa SVG independiente

## Qué es demostración vs. qué es real

- **Funciones reales del prototipo**: navegación completa, filtros y búsqueda del catálogo, editor SVG vectorial con validación de desbordamiento, exportación real de `.svg` y `.png`, impresión/PDF de la etiqueta aislada, composición en vivo sobre mockups de estudio y enlaces reales contextuales a WhatsApp (`https://wa.me/573184796097`) y al partner `SVG` (`https://svgvisual.com`).
- **Demostración local (sin backend ni persistencia real)**: formularios de catas (no envían datos ni confirman reservas/pagos), cambios de inventario o borradores creados en `/demo/admin/*` (viven solo en memoria de la sesión actual, sin servidor, sin `localStorage` para datos personales, sin autenticación y sin pasarela de pagos).

## Datos pendientes de confirmar

1. Dirección exacta y horarios de atención de Gratitud Coffee en Modelia, Bogotá.
2. Precios definitivos, existencias reales y condiciones de envío nacional/cotización internacional.
3. Revisión editorial de posible duplicado entre `Pentacle` (pág. 8) y `OMBLIGÓN Decaf` (pág. 17) sin duplicar inventario.
4. Validación comercial del `Meditation Kit` (precio, disponibilidad y envío).
5. Tarifas, duración y agenda confirmada de las sesiones de Almas en Gratitud.
6. Año, lugar definitivo y condiciones del `Ritual del Solsticio de Invierno`.
7. Próxima fecha y destino de inscripción definitivo para `Magia I`.
8. Episodios reales de audio para el Podcast y propuesta futura `Ancestral Brews Experience`.

## Inventario de fotografías necesarias

- **Originales aportados**: logos SVG (`GRATITUD_1`, `ALMAS_1`, `SIMBOLO_3`), retratos de Felipe Trujillo (`FELIPE_TRUJILLO`, `Felipe_Trujillo`), fotografía interior del espacio en Modelia (`ESPACIO_DE_ESPERIENCIAS_HOLISTICAS_GRATITUD`).
- **Referencias internas**: flyers (`SESIONES_FELIPE`, `RITUAL_DEL_SOLSTICIO`) y fotos iPhone de bolsas (`IMG_1790`, `IMG_1791`, `IMG_1793`, `IMG_1796`, `IMG_1797` — contienen textos CREATOR/FARM retirados del público).
- **Fotografías pendientes (cubiertas con placeholders editoriales o mockups limpios de estudio)**: barra de café y métodos filtrados en Modelia, sesión de cata grupal, bodegón del Meditation Kit completo y tomas limpias de estudio sin texto antiguo sobre bolsas físicas.
