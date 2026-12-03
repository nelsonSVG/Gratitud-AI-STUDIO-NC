# Handoff y pendientes para producción

Documento interno de trabajo para continuar con el despliegue y la personalización de contenido real (no se sirve en `public/`).

## 1. Asistente holístico y WhatsApp (`Alba`)
- El widget flotante de servicio al cliente quedó bautizado como **`Alba`** (`Alba · Guía y WhatsApp` / `Alba · Gratitud & Almas`), con tono cálido, sereno y honesto tanto en `components/shared/ConciergeChatWidget.tsx` como en el prompt del servidor (`lib/chatbot-knowledge.ts`).
- **Pendiente de definir / ajustar antes o después del despliegue**:
  - Confirmar si se conserva el nombre **Alba** o si desean afinar su mensaje de bienvenida y accesos rápidos (`CHAT_SHORTCUTS`).
  - Verificar en entorno productivo que `GEMINI_API_KEY` esté configurada en las variables de servidor para respuestas conversacionales en vivo (sin esa llave, ofrece escalamiento directo a WhatsApp).

## 2. Lista de precios, stock y datos de Modelia
- **Lista de precios COP**: Cargar la lista definitiva desde `/admin` usando el importador masivo (`Texto: Precio`) o editar cada referencia individualmente (`18` cafés + `Meditation Kit` + servicios de `Almas en Gratitud`).
- **Inventario real**: Registrar las unidades reales en stock desde `/admin` (hoy las referencias sin dato muestran `"Pendiente de registrar"`).
- **Sede física en Modelia, Bogotá**: Confirmar la dirección exacta y el horario oficial de atención para actualizar `SpaceView.tsx` y `lib/chatbot-knowledge.ts`.

## 3. Acceso equipo (`/admin`) y dominios en producción
- Configurar `ADMIN_ENABLED=true` y las credenciales administrativas en las variables de entorno del servidor de producción (y revisar la integración con el almacenamiento persistente elegido en tu proyecto local/productivo).
- Si se despliegan dominios separados para `gratitudcoffee.co` y `almasengratitud.com`, actualizar `PRODUCTION_DOMAINS` en `lib/links.ts` (actualmente los enlaces entre marcas en el menú principal y en el pie de página abren limpiamente en pestaña nueva `target="_blank"`).
