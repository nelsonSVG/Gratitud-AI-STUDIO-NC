# Para agentes: arranque en Gratitud Coffee

Documento de entrada para cualquier agente, incluido Google AI Studio. Léelo antes de tocar código.

## Orden de lectura

1. `AGENTS.md`: reglas obligatorias del repositorio.
2. `CONTEXT.md`: estado actual y decisiones vigentes.
3. `handoff/README.md`: historial y estado operativo. Su sección "Estado vigente" manda sobre las notas locales fechadas de secciones anteriores.
4. `handoff/ai-studio.md`: flujo con Google AI Studio, revisión base, secretos y límites de sincronización.
5. `handoff/sistema-visual.md`: autoridad visual, fuentes protegidas.
6. `handoff/recursos-visuales.md`: iconografía, pictogramas y campaña.
7. `ASSETS.md`: acceso rápido a recursos.

Antes de afirmar el estado del proyecto, contrasta estos documentos con `git status` y `git log`: si un documento contradice al repositorio, manda el repositorio y se corrige el documento en la misma sesión.

## Comandos reales

```bash
npm install
npm run dev      # localhost:3000
npm test         # 344 pruebas en el commit 0a31ec5 (verificado el 2026-12-25)
npx tsc --noEmit
npm run lint
npm run build
```

## Qué no tocar sin autorización

- `components/shared/StudioBagMockup.tsx`, `LabelHtmlArtboard.tsx`, `lib/mockup-warp.ts`, `lib/label-svg.ts` y las fuentes de etiquetas. Son empaques oficiales.
- Fotografías reales del espacio y retratos de Felipe.
- `.github/workflows/*`.
- `lib/data/coffees.ts` en precios o composición sin confirmación del negocio.

## Secretos

No hay secretos en el repositorio. `.env*` está ignorado salvo `.env.example`. Para trabajar la interfaz no se necesita ninguna llave. No pidas ni copies credenciales: los valores reales viven en Vercel y se usan con el camino ciego de la bóveda.

Si necesitas ejecutar pagos o servicios externos desde un entorno clonado, pide un entorno aparte. No se versionan credenciales para "facilitar" el trabajo.

## Reglas de escritura

- Sin guiones largos ni medios en ningún texto.
- Sin emojis en la interfaz.
- Copy en español con tuteo, concreto y sin relleno.
- Documentación técnica en inglés solo si el archivo ya está en inglés.

## Convenciones del proyecto

- Rutas públicas en `app/(gratitud)/`. Componentes por marca en `components/gratitud/`.
- Datos de oferta en `lib/data/`. Un archivo por oferta.
- Iconos con `BrandIcon` y `BrandPictogram`, nunca con `<img>` suelto.
- Toda imagen nueva se registra en `lib/asset-registry.ts` y se marca `en-uso`, `reserva`, `sin-uso` o `interno`.

## Verificación antes de cerrar

1. `npm test`
2. `npx tsc --noEmit`
3. `npm run lint` sin errores nuevos
4. `npm run build`
5. Revisión en navegador a 390 px y 1440 px

No declarar terminado algo sin estos pasos y sin registrar el resultado en `handoff/README.md`.
