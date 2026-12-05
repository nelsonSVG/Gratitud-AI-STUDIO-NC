import { ProductNotFoundError } from './products';
import { ProductValidationError } from './product-validation';
import type { KitSettings } from './meditation-kit';

type Dependencies = {
  session: () => Promise<{ username: string; role: string } | null>;
  repository: () => {
    getKitSettings: (id: string) => Promise<KitSettings | null>;
    saveKitSettings: (id: string, input: unknown, actor: string) => Promise<KitSettings>;
  };
};
const response = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
export function createKitHandlers(deps: Dependencies) {
  async function run(id: string, request?: Request) {
    try {
      const user = await deps.session();
      if (!user) return response({ error: 'No autorizado.' }, 401);
      if (!(request ? ['owner', 'admin'] : ['owner', 'admin', 'editor', 'docente', 'viewer']).includes(user.role)) {
        return response({ error: 'Sin permisos.' }, 403);
      }
      if (request) {
        const origin = request.headers.get('origin');
        if ((origin && origin !== new URL(request.url).origin) ||
          request.headers.get('sec-fetch-site') === 'cross-site') return response({ error: 'Origen no permitido.' }, 403);
        const body = await request.text();
        if (body.length > 100000) throw new ProductValidationError('Solicitud demasiado grande.');
        return response({ settings: await deps.repository().saveKitSettings(id, JSON.parse(body), user.username) });
      }
      return response({ settings: await deps.repository().getKitSettings(id) });
    } catch (error) {
      if (error instanceof ProductValidationError || error instanceof SyntaxError) return response({ error: 'Datos del kit no válidos.' }, 400);
      if (error instanceof ProductNotFoundError) return response({ error: 'Producto no encontrado.' }, 404);
      return response({ error: 'No se pudo procesar el kit.' }, 500);
    }
  }
  return { get: (id: string) => run(id), put: (request: Request, id: string) => run(id, request) };
}
