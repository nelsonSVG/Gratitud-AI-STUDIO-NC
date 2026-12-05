import { ProductConflictError, ProductNotFoundError } from './products';
import { ProductValidationError } from './product-validation';

type Dependencies = {
  session: () => Promise<{ username: string; role: string } | null>;
  repository: () => {
    list: () => Promise<unknown[]>;
    get: (id: string) => Promise<unknown>;
    create: (input: unknown, actor: string) => Promise<unknown>;
    update: (id: string, input: unknown, actor: string) => Promise<unknown>;
  };
};
const response = (data: unknown, status = 200) => Response.json(data, {
  status, headers: { 'Cache-Control': 'no-store' },
});

export function createProductHandlers(deps: Dependencies) {
  async function run(mutation: boolean, action: (actor: string) => Promise<Response>, request?: Request) {
    try {
      const user = await deps.session();
      if (!user) return response({ error: 'No autorizado.' }, 401);
      if (!(mutation ? ['owner', 'admin'] : ['owner', 'admin', 'editor', 'docente', 'viewer']).includes(user.role)) {
        return response({ error: 'Sin permisos.' }, 403);
      }
      // Same-origin browser writes only. Requests without Origin still require the signed session.
      const origin = request?.headers.get('origin');
      if (mutation && origin && origin !== new URL(request!.url).origin) {
        return response({ error: 'Origen no permitido.' }, 403);
      }
      if (mutation && request?.headers.get('sec-fetch-site') === 'cross-site') {
        return response({ error: 'Origen no permitido.' }, 403);
      }
      return await action(user.username);
    } catch (error) {
      if (error instanceof ProductValidationError || error instanceof SyntaxError) {
        return response({ error: 'Datos de producto no válidos.' }, 400);
      }
      if (error instanceof ProductNotFoundError) return response({ error: 'Producto no encontrado.' }, 404);
      if (error instanceof ProductConflictError) return response({ error: 'El slug ya existe.' }, 409);
      return response({ error: 'No se pudo procesar el producto.' }, 500);
    }
  }
  async function body(request: Request) {
    // Bound parsing independently of client-controlled Content-Length.
    const text = await request.text();
    if (text.length > 250000) throw new ProductValidationError('Solicitud demasiado grande.');
    return JSON.parse(text) as unknown;
  }
  return {
    list: () => run(false, async () => response({ products: await deps.repository().list() })),
    get: (id: string) => run(false, async () => response({ product: await deps.repository().get(id) })),
    create: (request: Request) => run(true, async actor => {
      const input = await body(request);
      return response({ product: await deps.repository().create(input, actor) }, 201);
    }, request),
    update: (request: Request, id: string) => run(true, async actor => {
      const input = await body(request);
      return response({ product: await deps.repository().update(id, input, actor) });
    }, request),
  };
}
