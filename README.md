# Gratitud Coffee & Almas en Gratitud

Base de trabajo en Next.js (App Router), React, TypeScript y Tailwind CSS para dos sitios independientes que conviven en fase de revisión junto a un panel unificado de catálogo, inventario, etiquetas SVG y mockups.

## Estado de despliegue

Verificado el 2026-12-25 contra el repositorio `0a31ec5`, GitHub Actions y los sitios en vivo.

- Proyecto Vercel: `gratitud`. Despliegue solo por push a `main` con token (`.github/workflows/deploy.yml`); la integración Git de Vercel está desactivada en `vercel.json`.
- Base de datos: Neon unificada. El catálogo, los pedidos y el panel leen y escriben ahí. Migraciones en `db/almas/` y `db/unified/`. La conexión vigente usa `UNIFIED_DATABASE_URL`, luego `ALMAS_DATABASE_URL`, luego `DATABASE_URL` (`lib/db.ts`).
- Rutas: definitivas por dominio, sin rutas `/demo` (las antiguas redirigen 308). Gratitud en `www.gratitud.shop`; Almas en `www.almasengratitud.com`, reescrito desde esta misma aplicación (`app/sites/almas/`). Un solo panel central: `/admin` en el dominio de Gratitud.
- Respaldo: cada push a `main` se replica en `nelsonSVG/Gratitud-AI-STUDIO-NC` (`.github/workflows/backup.yml`).
- Material interno: `internal/`, fuera de `public/`. No se sirve y no debe publicarse.
- El catálogo público no contiene nombres de finca ni de caficultor. Una prueba lo verifica.
- Continuidad con Google AI Studio: ver `handoff/ai-studio.md` antes de iterar en Studio.

## Comandos reales del proyecto

```bash
npm install       # Instala dependencias
npm run dev       # Inicia el servidor de desarrollo en el puerto 3000
npm test          # 344 pruebas de lógica, privacidad, checkout, panel y Almas
npx tsc --noEmit  # Revisión de tipos sin emitir
npm run build     # Compila la aplicación Next.js para producción
npm run lint      # Ejecuta ESLint sobre el proyecto
```

## Alcance y arquitectura modular

- `lib/links.ts`: rutas públicas, dominios de producción, enlaces de WhatsApp y rutas de activos.
- `lib/data/brands.ts`: marcas y perfil verificado de Felipe Trujillo.
- `lib/data/coffees.ts`: catálogo de 18 referencias, sin datos de proveedor ni finca.
- `lib/data/shared.ts`: Meditation Kit, eventos compartidos, servicios de Almas y ficha Magia I.
- `lib/catalog-logic.ts` y `lib/label-svg.ts`: sanitización pública, inventario y generación SVG de etiquetas.
- `components/gratitud/`, `components/almas/`, `components/admin/`, `components/shared/`: componentes por marca.

## Rutas públicas

- `/` Home de Gratitud Coffee
- `/cafes` y `/tienda` Catálogo y tienda, con ficha por producto
- `/catas` Catas para personas, regalos, familias y empresas
- `/espacio` El espacio en Modelia, Bogotá
- `/agenda` Agenda de catas y experiencias
- `/productos/meditation-kit` Ficha del Meditation Kit
- `/meditation-kit` Landing del Meditation Kit
- `/regalos/kit-navidad` Landing del Kit Navidad y `/pedido/kit-navidad` su checkout por WhatsApp
- `/api/health/db` Verificación de conexión a Neon

Rutas de Almas (en `www.almasengratitud.com`): `/sobre-mi`, `/servicios`, `/experiencias`, `/podcast`, `/aliadas`, `/formacion`, `/magia-i` y `/arcano-2027`. En `gratitud.shop`, `/almas` redirige 308 a ese dominio.

Rutas internas:

- `/admin/*` Administración unificada en el dominio de Gratitud, con login por usuario y contraseña. Sin `ADMIN_ENABLED=true` y fuera de desarrollo, el middleware responde 404.

## Estado actual

- La web pública de Gratitud Coffee navega con rutas definitivas y enlaces reales a WhatsApp.
- El catálogo se lee y se guarda en Neon, con precios y estados de disponibilidad editables desde el panel. Los pedidos del checkout se guardan y aparecen en `/admin/pedidos`.
- El panel de administración opera con sesión real y roles. En producción exige `ADMIN_ENABLED=true`; sin sesión redirige al login.
- Almas en Gratitud ya tiene dominio propio y se sirve desde esta aplicación con su portada nueva, el podcast con reproductor propio y el curso Magia I integrado.
- Estado detallado y verificado: sección "Estado vigente" de `handoff/README.md`.

## Acceso local

- Web: `http://localhost:3000`
- Panel: `http://localhost:3000/admin`
- Usuario local: `salvaje`
- La contraseña se guarda como hash en `.env.local` y no se versiona.
- El panel solo se habilita con `ADMIN_ENABLED=true`. En producción está habilitado: `/admin` redirige al login (verificado el 2026-12-25). En desarrollo, `almas.localhost` sirve la superficie de Almas.

## Datos pendientes de confirmar

1. Dirección exacta y horarios de atención de Gratitud Coffee en Modelia, Bogotá.
2. Precios definitivos, existencias reales y condiciones de envío nacional/cotización internacional.
3. Confirmar si `Pentacle` y `OMBLIGÓN Decaf` son el mismo café, sin duplicar inventario.
4. Validación comercial del `Meditation Kit` (precio, disponibilidad y envío).
5. Tarifas, duración y agenda confirmada de las sesiones de Almas en Gratitud.
6. Año, lugar definitivo y condiciones del `Ritual del Solsticio de Invierno`.
7. Próxima fecha y destino de inscripción definitivo para `Magia I`.
8. Episodios reales de audio para el Podcast y propuesta futura `Ancestral Brews Experience`.

## Inventario de fotografías necesarias

- **Originales aportados**: logos SVG (`GRATITUD_1`, `ALMAS_1`, `SIMBOLO_3`), retratos de Felipe Trujillo (`FELIPE_TRUJILLO`, `Felipe_Trujillo`), fotografía interior del espacio en Modelia (`ESPACIO_DE_ESPERIENCIAS_HOLISTICAS_GRATITUD`).
- **Referencias internas**: flyers y fotos iPhone de bolsas archivadas en `internal/`, fuera de `public/`. No se sirven en la web.
- **Fotografías pendientes (cubiertas con placeholders editoriales o mockups limpios de estudio)**: barra de café y métodos filtrados en Modelia, sesión de cata grupal, bodegón del Meditation Kit completo y tomas limpias de estudio sin texto antiguo sobre bolsas físicas.
