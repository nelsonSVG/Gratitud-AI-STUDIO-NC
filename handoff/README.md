# Handoff de la aplicación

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
