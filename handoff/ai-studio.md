# Gratitud y Google AI Studio

Propósito: que cualquier agente que entre al proyecto sepa qué hay hoy, qué puede iterar desde Google AI Studio y qué solo se toca en local. Este documento sigue el patrón acordado en otros proyectos (`IDE-CLOUD.md` y `handoff/AI-STUDIO.md` de RAP INVENTARIOS), adaptado a la realidad verificada de Gratitud el 2026-12-25.

## 1. Piezas y cuál manda

| Pieza | Ruta o remoto | Rol real |
| --- | --- | --- |
| Aplicación activa | `web/`, `nelsonSVG/Gratitud`, rama `main` | Única fuente de verdad del código. Git manda sobre cualquier copia. |
| Respaldo en vivo | `nelsonSVG/Gratitud-AI-STUDIO-NC`, rama `main` | Réplica forzada de cada push a `main` (`.github/workflows/backup.yml`). No se edita a mano, no recibe merges y sus workflows quedan omitidos por guarda de repositorio. |
| Curso original | `../CURSO MAGIA AI STUDIO/` | Exportación original de AI Studio, conservada sin modificaciones. Sin commits ni remoto. Es referencia del módulo del curso, nunca destino de sincronización. |
| Copia histórica | `../almas-en-gratitud/` | Referencia del proyecto anterior. No es aplicación activa de desarrollo. |

Estado verificado el 2026-12-25: el último commit funcional es `0a31ec5`, igual en local, en `origin/main` y en `backup/main` antes de esta sesión de documentación; árbol limpio al verificar; `npm test` rehecho en verde sobre ese commit (344 pruebas); Deploy y Backup de ese commit en verde en GitHub; `www.gratitud.shop` y `www.almasengratitud.com` responden 200. Los commits posteriores de solo documentación no cambian la aplicación ni disparan despliegue: `deploy.yml` ignora `*.md`, `handoff/**` y `ops/**`.

## 2. Qué puede iterar AI Studio y qué no

- La previsualización de Studio corre la interfaz en el navegador. No levanta el servidor Next.js de este repositorio: no hay API routes, ni cookies de sesión, ni conexión a Neon, Blob, Wompi o Resend.
- Ahí se itera presentación: componentes, textos, layouts, estados visuales de formularios y datos ya presentes en el código (`lib/data/`, componentes por marca).
- La integración real (servicios, migraciones, panel, pagos) se hace siempre en local con este mismo repositorio y gates completos.
- Si un cambio parece necesitar una credencial o conectar una base real, pertenece a la parte local. No se resuelve en Studio.
- No se reemplazan servicios, autenticación ni base de datos "para que funcione". Si Studio propone Firestore, un backend nuevo o saltarse el acceso de administrador, se rechaza esa parte.

Superficies presentables en Studio (solo capa visual): Gratitud (`/`, `/cafes`, `/tienda`, `/agenda`, `/espacio`, `/catas`, `/regalos/kit-navidad`, checkout del kit) y Almas (`/sobre-mi`, `/servicios`, `/experiencias`, `/podcast`, `/aliadas`, `/magia-i`, `/arcano-2027`, resultado de pago). El panel `/admin/**` no se itera en Studio.

## 3. Secretos: regla sin excepciones

Nunca en el repositorio, ni en AI Studio, ni en prompts, ni en documentación. Solo nombres, sin valores:

| Variable | Producción (Vercel, sensible) | Desarrollo local | AI Studio |
| --- | --- | --- | --- |
| `UNIFIED_DATABASE_URL`, `ALMAS_DATABASE_URL`, `DATABASE_URL` | secreto | `.env.local` | no definir |
| `ADMIN_ENABLED`, `ALMAS_ADMIN_SESSION_SECRET`, `AI_KEY_ENCRYPTION_SECRET` | secreto | `.env.local` | no definir |
| `ALMAS_RESEND_API_KEY`, `GRATITUD_RESEND_API_KEY`, correos `*_FROM`, `GRATITUD_ORDER_EMAIL` | secreto o dato operativo | `.env.local` | no definir |
| Llaves Wompi (`ALMAS_WOMPI_*`, `WOMPI_*`, `NEXT_PUBLIC_WOMPI_PUBLIC_KEY`) | secreto, salvo la pública | `.env.local` | no definir |
| `BLOB_READ_WRITE_TOKEN` | secreto | `.env.local` | no definir |
| `DISABLE_HMR` | no aplica | no aplica | `true` si Studio lo necesita (ya contemplado en `next.config.ts`) |

La conexión vigente (`lib/db.ts`) usa `UNIFIED_DATABASE_URL`, luego `ALMAS_DATABASE_URL`, luego `DATABASE_URL`. Ningún `.env` se sube: `.env*` está ignorado salvo `.env.example`.

## 4. Flujo de ida y vuelta

En este proyecto ya se probó una vía: iteración en Studio con prompt, fotos o exportación, e integración revisada en local (por ejemplo el commit `a7f5847` del 2026-12-02 y la actualización de Almas del 2026-12-16 desde el documento de Felipe). La vía de rama vinculada de Studio (Settings > GitHub) queda pendiente de confirmar con la sesión de Nelson: cuál repositorio tiene vinculado y si sincroniza. No se da por probada.

Procedimiento obligatorio, cualquiera sea la vía:

1. En local, antes de salir hacia Studio: `git fetch --all`, confirmar árbol limpio y anotar la revisión base (`git rev-parse --short HEAD`). Esa revisión manda al integrar.
2. En Studio, trabajar solo presentación, sin variables de entorno y sin datos reales de clientes o alumnos. Nada de credenciales en prompts.
3. Al volver: revisar el diff completo contra la revisión base. Se rechaza lo que traiga secretos, cambios en `db/**`, `.github/workflows/**`, `vercel.json`, `middleware.ts` o contratos de `app/api/**` que no se hayan revisado en local.
4. Gates en local antes de integrar: `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build` y revisión en navegador a 390 y 1440 px.
5. Integración a `main` solo desde local y con aprobación de Nelson. Ojo: `.github/workflows/deploy.yml` despliega vista previa de cualquier rama distinta de `main` en `nelsonSVG/Gratitud`, así que ninguna rama de Studio se empuja ahí sin revisión previa.
6. Al publicar, verificar la URL impresa por el job de Deploy y el commit del job de Backup, nunca solo la palabra "Production".
7. Registrar en `handoff/README.md`: revisión base, commits entrantes, gates corridos y qué se rechazó. Sin ese registro, el cambio no se da por integrado.

### 4.1 Estado del pull de Studio y del repositorio (verificado 2026-12-25/26)

Síntoma reportado por Nelson al hacer pull del repositorio desde AI Studio: toast "Failed to create snapshot: Request contains an invalid argument" y, en consola, `CreateUserSnapshot` respondiendo 400. Los avisos de Content Security Policy de esa consola son report-only y ruido de la propia página de Studio: no son la causa.

Secuencia verificada:

1. Entre las 22:25 y las 23:15 del 25 de diciembre entraron tres commits con autor `nelsonbranding@gmail.com`, hechos fuera de esta sesión: `255339f` (saca `internal/` del rastreo), `16455e0` (descarga a Vercel Blob los activos públicos de más de 500 KB) y `8719393` (los de más de 50 KB). Objetivo declarado en los mensajes: dejar `main` ligero para la sincronización de Studio. El registro de movimientos quedó en `internal/design/asset-moves.json` (97 activos) y el código quedó con 91 URLs de Blob.
2. Efecto probado en un clon limpio (simulando CI y Studio, sin `internal/` en disco): tres pruebas de `lib/visual-assets.test.ts` fallan porque leen `internal/design/asset-moves.json`, `internal/design/references/upstream/` y `internal/design/packaging-baseline.json`. `npm test` queda rojo en cualquier checkout que no sea este Mac.
3. Consecuencia directa: `.github/workflows/deploy.yml` corre `npm test` antes de desplegar, así que los despliegues de esos commits fallan en CI. Comprobado en vivo: producción sigue en el despliegue de `0a31ec5` (la página `/espacio` sirve imágenes locales, cero referencias a Blob) y funciona con normalidad. Mientras el pipeline siga así, ningún cambio funcional posterior puede publicarse.
4. El árbol rastreado quedó en 651 archivos y 4.7 MB; el pack con historia completa, en 48.68 MB. Las fuentes de las etiquetas nunca viajaron como `.woff` o `.ttf` ni en `0a31ec5` ni en HEAD: el slimming no las tocó. Las 344 pruebas pasan en este Mac porque `internal/` (66 MB) existe en disco, no porque viaje en Git.
5. Nada se perdió: la historia conserva `internal/` y los activos previos a cada movimiento, y el respaldo de `nelsonSVG/Gratitud-AI-STUDIO-NC` replica esa historia completa. `internal/` sigue intacto en disco local.

Decisión pendiente del dueño, con el pipeline en rojo para todo commit posterior al slimming: revertir los tres commits y devolver `main` a un estado entero (tubería sana, Studio por otra vía), o mantener el slimming y reparar las tres pruebas para que funcionen en clon limpio. Mientras se decide, no desplegar cambios funcionales.

Pasos que siguen vigentes para el pull de Studio, cualquiera sea el camino: acceso explícito de la app de GitHub de Studio a `nelsonSVG/Gratitud` privado, importar en una app nueva de Studio (no sobre una app vieja del curso) y conectar `https://github.com/nelsonSVG/Gratitud` por HTTPS, nunca el respaldo ni una URL SSH. Registrar aquí el resultado de cada intento.

## 5. Datos sintéticos: estado real y propuesta

Hoy Gratitud no tiene puente de datos sintéticos: no existe `NEXT_PUBLIC_SYNTHETIC` ni un módulo equivalente verificado. Por eso, hasta nuevo aviso, la iteración en Studio se limita a componentes, textos y datos ya versionados en el repo.

Propuesta pendiente de aprobación (no implementada, no presentar como activa): una vista aislada de prueba con datos ficticios en memoria, desactivada por defecto, imposible de activar en producción por accidente y sin fallback automático. Nunca copiar datos reales de clientes, pedidos, inscritos o alumnos. Si se implementa, el contrato de cada API tocada y su prueba viajan en el mismo cambio.

## 6. Contratos y límites de sincronización

- Contratos de API: `app/api/**/route.ts`. Si un cambio de Studio toca un contrato, la integración incluye cliente, servidor y pruebas en local.
- Esquema y migraciones: `db/almas/` y `db/unified/`, aplicadas en local (`npm run db:migrate`, `ops/db-migrate.mjs`). Desde Studio no se crean migraciones ni se toca Neon.
- Enrutamiento por dominio: `middleware.ts` y `lib/domain-routing.ts` (un solo panel central en `www.gratitud.shop/admin`; Almas se reescribe desde `app/sites/almas/`). No tocar desde Studio sin revisión local.
- Despliegue: solo el workflow con token de Vercel desde `main`. Desde Studio no se despliega a producción ni a Vercel.
- `metadata.json` y el manejo de `DISABLE_HMR` en `next.config.ts` vienen del entorno AI Studio: no eliminarlos al integrar.

## 7. Entrada para cualquier agente

Orden de lectura antes de tocar código: `AGENTS.md`, `CONTEXT.md` (sección Estado actual), `handoff/README.md` (sección Estado vigente; manda sobre las notas históricas fechadas), este documento, `handoff/sistema-visual.md` y `handoff/recursos-visuales.md`. Después, contrastar con el código y con `git log` y `git status`: si un documento contradice al repositorio, el repositorio manda y el documento se corrige en la misma sesión.
