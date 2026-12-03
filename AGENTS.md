# Contexto obligatorio

Ubicación vigente: `/Users/user/Documents/SVG DEVS/GRATITUD COFFEE/web`. La aplicación se trasladó completa desde la carpeta hermana histórica `SVG DEVS/GRATITUD`. No recrear esa carpeta ni duplicar la aplicación. Los originales y materiales se conservan en la raíz `GRATITUD COFFEE`; el curso canónico solicitado está en `../CURSO MAGIA AI STUDIO/`, que debe permanecer intacto.

Antes de trabajar, lee `handoff/README.md` y `handoff/sistema-visual.md`. Contrasta sus afirmaciones con los archivos actuales. `main` es la rama de trabajo y la única que publica producción. El estado vigente está en el handoff, no se deduce de la existencia de componentes.

- Rama de trabajo vigente: `main`, por instrucción del usuario. Por ahora no crear nuevas ramas de desarrollo. `feat/produccion` es histórica; sus cambios ya se integraron en `main`. No borrar ramas existentes sin autorización.

- Respaldo obligatorio: cada push a `main` se copia completo a `nelsonSVG/Gratitud-AI-STUDIO-NC`, rama `main`, mediante `.github/workflows/backup.yml`. El respaldo es una réplica forzada del mismo commit. No editar el repositorio de respaldo a mano ni desactivar ese workflow.

- La autoridad visual es la aprobación del usuario y los originales de marca, no una composición generada completa. Consulta la jerarquía y las exclusiones de `handoff/sistema-visual.md`.
- Conserva exactamente `StudioBagMockup`, sus fuentes, etiquetas y reglas actuales. No copies bolsas, colores de empaque, locales ni personas de las composiciones.
- Gratitud y Almas comparten lenguaje gráfico, sin borrar ofertas ni sustituir fotografías reales por escenas inventadas.
- Las extracciones son PNG rasterizados con transparencia, nunca vectores originales. Las piezas nuevas y sus identificadores son propuestas hasta revisión e integración explícita.
- Guarda referencias completas solo en `internal/design/references/`, nunca en `public/`. No publiques material interno.
- No inventes tipografías aprobadas a partir de capturas. Conserva la base existente hasta validación.
- No uses emojis, nombres de proveedores ni guiones largos en textos públicos o documentación nueva.
- Mantén el footer SVG y sus accesos discretos al equipo. Ningún cambio documental autoriza cambios funcionales o despliegues.
- Actualiza el estado y las decisiones cuando cambien; distingue inspección de código, pruebas locales y verificación productiva. No declares activo un prototipo.
- No leas ni guardes credenciales en el contexto, documentación o repositorio. Usa únicamente el camino ciego autorizado de la bóveda. No abras archivos de entorno para buscar secretos.
