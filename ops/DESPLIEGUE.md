# Despliegue con token

Gratitud despliega en Vercel con el token de la cuenta, nunca con la integración de Git. `vercel.json` tiene `git.deploymentEnabled: false`, así que Vercel no intenta desplegar por su cuenta ni aparecen despliegues bloqueados.

## Piezas

| Pieza | Archivo | Función |
| --- | --- | --- |
| Workflow de despliegue | `.github/workflows/deploy.yml` | Cada push corre pruebas y Vercel CLI: `main` a producción, otras ramas a vista previa |
| Workflow de respaldo | `.github/workflows/backup.yml` | Cada push a `main` se replica en `nelsonSVG/Gratitud-AI-STUDIO-NC` |
| Configuración | `vercel.json` | Desactiva el despliegue automático de la integración Git |
| Secretos | `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, `BACKUP_SSH_KEY` | Credenciales de los workflows |
| Verificación | Resumen del job | Publica la URL de Vercel y el commit respaldado |

## Datos del proyecto

- Proyecto: `gratitud`
- Project ID: `prj_TQKv8K8gm0AZzGdRyyPv4BS17eMF`
- Org ID: `team_Oyi4NKRuMjkpfcctzHMNMrZR`
- Root Directory: `.`
- Producción: `main`

## Cargar los secretos

El token se lee de la bóveda y se envía por stdin, sin imprimirlo ni pasarlo como argumento.

```bash
gh secret set VERCEL_TOKEN --repo nelsonSVG/Gratitud
gh secret set VERCEL_ORG_ID --body "team_Oyi4NKRuMjkpfcctzHMNMrZR" --repo nelsonSVG/Gratitud
gh secret set VERCEL_PROJECT_ID --body "prj_TQKv8K8gm0AZzGdRyyPv4BS17eMF" --repo nelsonSVG/Gratitud
gh secret set BACKUP_SSH_KEY --repo nelsonSVG/Gratitud < ruta/a/la/llave_privada
```

`BACKUP_SSH_KEY` es una llave de despliegue ed25519 con permiso de escritura sobre `nelsonSVG/Gratitud-AI-STUDIO-NC`. La llave privada se envía por stdin, nunca como argumento ni al repositorio.

## Diagnóstico

| Síntoma | Causa | Solución |
| --- | --- | --- |
| Correo "not a member of the team" | Falta `git.deploymentEnabled: false` | Revisar `vercel.json` |
| Job rojo con deploy publicado | Se verificó por texto y no por URL | Verificar la URL impresa |
| "The provided path ... does not exist" | Se entró a la carpeta del Root Directory | Desplegar desde la raíz |
| Faltan secrets | No están cargados | Cargarlos con `gh secret set` |

## Reglas

- No agregar colaboradores al equipo de Vercel.
- No desplegar con la integración de Git.
- No guardar el token en el repositorio ni en la documentación.
- Verificar la URL final, no solo la palabra "Production".
- Las claves de la aplicación viven en Vercel, no en el workflow.

## Respaldo

Cada push a `main` actualiza `nelsonSVG/Gratitud-AI-STUDIO-NC` desde `.github/workflows/backup.yml`:

1. Descarga el repositorio con historial completo.
2. Fuerza un push de `HEAD` a la rama `main` del respaldo.
3. Registra el commit respaldado en el resumen del job.

El respaldo es una réplica exacta, no una rama de desarrollo. No se edita a mano ni recibe merges. Los dos workflows tienen una guarda para ejecutarse solo en `nelsonSVG/Gratitud`; en el repositorio de respaldo quedan en estado omitido y no intentan desplegar ni sincronizar. Si el workflow falla, revisar `BACKUP_SSH_KEY` y la llave de despliegue del repositorio de respaldo. La llave privada se cargó por stdin, sin imprimirla.
