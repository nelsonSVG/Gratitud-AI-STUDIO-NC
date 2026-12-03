# Despliegue con token

Gratitud despliega en Vercel con el token de la cuenta, nunca con la integración de Git. `vercel.json` tiene `git.deploymentEnabled: false`, así que Vercel no intenta desplegar por su cuenta ni aparecen despliegues bloqueados.

## Piezas

| Pieza | Archivo | Función |
| --- | --- | --- |
| Workflow | `.github/workflows/deploy.yml` | Cada push corre pruebas y Vercel CLI: `main` a producción, otras ramas a vista previa |
| Compilación | Vercel | El build ocurre en Vercel, no en el runner. `next/font` falló al descargar fuentes en GitHub Actions |
| Configuración | `vercel.json` | Desactiva el despliegue automático de la integración Git |
| Secretos | `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` | Credenciales del workflow |
| Verificación | Resumen del job | Publica la URL devuelta por la CLI |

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
```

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
