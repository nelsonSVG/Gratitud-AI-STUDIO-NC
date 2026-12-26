# Contexto obligatorio

Antes de trabajar, lee `handoff/README.md` (sección "Estado vigente"), `CONTEXT.md`, `handoff/ai-studio.md` y `handoff/sistema-visual.md`. Contrasta sus afirmaciones con los archivos actuales y con `git status` y `git log`. `main` es la rama de trabajo y la única que publica producción. El estado vigente está en el handoff, no se deduce de la existencia de componentes.

- Google AI Studio: sigue el flujo de `handoff/ai-studio.md`. Revisión base anotada antes y después, secretos solo por nombre, gates en local e integración a `main` solo desde local. Ninguna rama de Studio se empuja a este repositorio sin revisión, porque `deploy.yml` despliega vista previa de cualquier rama distinta de `main`.

- Rama de trabajo vigente: `main`, por instrucción del usuario. Por ahora no crear nuevas ramas de desarrollo. `feat/produccion` es histórica; sus cambios ya se integraron en `main`. No borrar ramas existentes sin autorización.

- Respaldo obligatorio: cada push a `main` se copia completo a `nelsonSVG/Gratitud-AI-STUDIO-NC`, rama `main`, mediante `.github/workflows/backup.yml`. El respaldo es una réplica forzada del mismo commit. No editar el repositorio de respaldo a mano ni desactivar ese workflow.

- La autoridad visual es la aprobación del usuario y los originales de marca, no una composición generada completa. Consulta la jerarquía y las exclusiones de `handoff/sistema-visual.md`.
- Conserva exactamente `StudioBagMockup`, sus fuentes, etiquetas y reglas actuales. No copies bolsas, colores de empaque, locales ni personas de las composiciones.
- Gratitud y Almas comparten lenguaje gráfico, sin borrar ofertas ni sustituir fotografías reales por escenas inventadas.
- Todo diálogo y tarjeta destacada de Gratitud Coffee usa la receta de `handoff/sistema-visual.md` (sección "Diálogos y tarjetas de marca"): `BrandDialog`, `BrandCard` y `BrandSurface`. No se improvisa otro modal. Almas, el visor de obras y el panel quedan fuera hasta que se toque su interfaz.
- Las extracciones son PNG rasterizados con transparencia, nunca vectores originales. Las piezas nuevas y sus identificadores son propuestas hasta revisión e integración explícita.
- Guarda referencias completas solo en `internal/design/references/`, nunca en `public/`. No publiques material interno.
- No inventes tipografías aprobadas a partir de capturas. Conserva la base existente hasta validación.
- No uses emojis, nombres de proveedores ni guiones largos en textos públicos o documentación nueva.
- Mantén el footer SVG y sus accesos discretos al equipo. Ningún cambio documental autoriza cambios funcionales o despliegues.
- Actualiza el estado y las decisiones cuando cambien; distingue inspección de código, pruebas locales y verificación productiva. No declares activo un prototipo.
- No leas ni guardes credenciales en el contexto, documentación o repositorio. Usa únicamente el camino ciego autorizado de la bóveda. No abras archivos de entorno para buscar secretos.
