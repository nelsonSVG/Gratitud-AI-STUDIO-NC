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

### 4.1 Solución de problemas del pull de Studio (2026-12-25)

Síntoma reportado por Nelson al hacer pull del repositorio desde AI Studio: toast "Failed to create snapshot: Request contains an invalid argument" y, en consola, `CreateUserSnapshot` respondiendo 400. Los avisos de Content Security Policy de esa consola son report-only y ruido de la propia página de Studio: no son la causa.

Descartado del lado del repositorio (verificado el 2026-12-25 sobre `nelsonSVG/Gratitud`, rama `main`): árbol de trabajo rastreado de 651 archivos y 4.7 MB; pack total de 48.68 MB; ningún nombre con espacios ni caracteres no ASCII; sin colisiones por mayúsculas y minúsculas; sin symlinks ni submódulos; ningún `.env` rastreado. El contenido y el tamaño no disparan ese error.

Causas probables, en este orden:

1. Acceso de la app de GitHub de Studio al repositorio privado. En github.com, Settings, Applications, Installed GitHub Apps: la app de AI Studio debe tener acceso explícito a `nelsonSVG/Gratitud`. Sin ese permiso, el pull falla del lado de Google.
2. Pull sobre una app vieja de Studio. Si la app donde se hace pull nació de otro proyecto (por ejemplo el export del curso), su estado puede impedir el snapshot. Probar importando el repositorio en una app nueva de Studio, no en una existente.
3. URL o repositorio equivocado al conectar. Debe ser `https://github.com/nelsonSVG/Gratitud` (HTTPS). No el repositorio de respaldo `Gratitud-AI-STUDIO-NC` ni una URL SSH.
4. Doble lockfile: el repo tiene `package-lock.json` y `bun.lock`. El proyecto trabaja con npm (scripts, CI con `npm ci`). Quitar `bun.lock` del rastreo es una mejora candidata si las causas anteriores no resuelven, pendiente de autorización.
5. Si todo lo anterior falla, el 400 es del servicio de Studio y se reporta a Google con la consola como evidencia. Mientras tanto, el camino probado sigue siendo iterar con prompt o exportación e integrar en local, según esta misma sección.

Probar en orden 1, 2 y 3 con la sesión de Nelson; registrar aquí el resultado de cada intento.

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
