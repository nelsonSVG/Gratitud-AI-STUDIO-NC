# Handoff de la aplicación

Actualizado: 2 de diciembre de 2026. Directorio `/Users/user/Documents/SVG DEVS/GRATITUD`. Rama de trabajo vigente: `main`. Por instrucción del usuario, por ahora se desarrolla directamente allí, sin crear nuevas ramas. La integración visual partió de `60ff2f5` y llegó a `4588e4d`.

La dirección visual aprobada está integrada parcialmente: home de Gratitud, ilustraciones compartidas, cierre lunar y ajustes puntuales de Almas. El usuario autorizó primero el push a `feat/produccion` y después su integración en `main`, realizada sin conflictos por fast-forward. No se ejecutó un despliegue manual ni se verificó una nueva versión productiva.

## Leer primero

- [Sistema visual y procedencia](sistema-visual.md): autoridad, originales, exclusiones, slots y pendientes.
- Contexto histórico externo: `/Users/user/Documents/SVG DEVS/GRATITUD COFFEE/handoff/README.md`. Contiene varios proyectos y estados históricos; no trasladar funciones del curso a esta aplicación por inferencia.
- Prompts externos: `/Users/user/Documents/SVG DEVS/GRATITUD COFFEE/SISTEMA-VISUAL/00-LEEME.md`.

## Alcance comprobado por inspección

Next.js App Router con vistas de Gratitud, revisión de Almas y panel. El catálogo y los borradores usan estado React en `lib/catalog-store.tsx`, sin persistencia en base de datos. Recargar o reiniciar el contexto puede perder las ediciones. La existencia de `/api/health/db` no implica que el catálogo esté conectado.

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

Fuentes transversales: `lib/links.ts` (rutas y activos), `lib/visual-assets.ts` (ilustraciones, procedencia funcional y placeholders), `components/shared/VisualArtwork.tsx`, `lib/data/brands.ts`, `lib/data/shared.ts`, `lib/data/coffees.ts`, `lib/catalog-store.tsx`, `lib/catalog-logic.ts`, `lib/label-svg.ts`, `lib/mockup-warp.ts`, `components/shared/BrandFooter.tsx`.

## Registro de integración local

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

## Siguiente trabajo

1. El usuario genera y entrega las piezas P01/P02 y P06/P07; revisar escala, transparencia y coherencia antes de actualizar `lib/visual-assets.ts`.
2. Validar visualmente los homes con el usuario. Las extracciones actuales proceden de imágenes de 793 × 1983 y no sustituyen originales de alta resolución.
3. Extender el sistema a páginas interiores y terminar el rediseño de Almas sin perder sus servicios.
4. Continúan pendientes el lápiz de inventario, el espacio conjunto de etiquetas/mockups, el editor visual de cajas y la persistencia en Neon. No se implementaron en esta sesión.
