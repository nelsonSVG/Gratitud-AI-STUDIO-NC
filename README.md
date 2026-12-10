# Gratitud Coffee & Almas en Gratitud

Base de trabajo en Next.js (App Router), React, TypeScript y Tailwind CSS para dos sitios independientes que conviven en fase de revisión junto a un panel unificado de catálogo, inventario, etiquetas SVG y mockups.

## Estado de despliegue

- Proyecto Vercel: `gratitud`.
- Base de datos: Neon `gratitud-db`, provisionada y conectada al proyecto; el catálogo todavía no lee ni escribe en ella.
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

- `lib/links.ts`: rutas públicas, dominios de producción, enlaces de WhatsApp y rutas de activos.
- `lib/data/brands.ts`: marcas y perfil verificado de Felipe Trujillo.
- `lib/data/coffees.ts`: catálogo de 18 referencias, sin datos de proveedor ni finca.
- `lib/data/shared.ts`: Meditation Kit, eventos compartidos, servicios de Almas y ficha Magia I.
- `lib/catalog-logic.ts` y `lib/label-svg.ts`: sanitización pública, inventario y generación SVG de etiquetas.
- `components/gratitud/`, `components/almas/`, `components/admin/`, `components/shared/`: componentes por marca.

## Rutas públicas

- `/` Home de Gratitud Coffee
- `/cafes` Catálogo de cafés
- `/catas` Catas para personas, regalos, familias y empresas
- `/espacio` El espacio en Modelia, Bogotá
- `/agenda` Agenda de catas y experiencias
- `/productos/meditation-kit` Ficha del Meditation Kit
- `/meditation-kit` Landing del Meditation Kit
- `/regalos/kit-navidad` Oferta de temporada: Kit Navidad
- `/api/health/db` Verificación de conexión a Neon

Rutas internas:

- `/almas/*` Sitio de Almas en revisión. No se indexa y, en `gratitud.shop`, redirige a `almasengratitud.com`.
- `/admin/*` Administración. El middleware responde 404 salvo `ADMIN_ENABLED=true` o acceso local.

## Estado actual

- La web pública de Gratitud Coffee navega con rutas definitivas y enlaces reales a WhatsApp.
- El catálogo se lee de datos locales. Todavía no hay precios, existencias ni persistencia en Neon.
- El panel de administración funciona en memoria y está bloqueado en producción.
- Almas en Gratitud se mantiene en revisión protegida hasta preparar su dominio y la migración de Magia I.

## Acceso local

- Web: `http://localhost:3000`
- Panel: `http://localhost:3000/admin`
- Usuario local: `salvaje`
- La contraseña se guarda como hash en `.env.local` y no se versiona.
- El panel solo se habilita con `ADMIN_ENABLED=true`. En producción responde 404 hasta configurar credenciales.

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
