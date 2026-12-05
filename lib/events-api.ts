import { EventConflictError, EventNotFoundError } from './events';
import { EventValidationError } from './event-validation';

type Dependencies = {
  session: () => Promise<{ username: string; role: string } | null>;
  repository: () => {
    list: () => Promise<unknown[]>; get: (id: string) => Promise<unknown>;
    create: (input: unknown, actor: string) => Promise<unknown>;
    update: (id: string, input: unknown, actor: string) => Promise<unknown>;
  };
};
const response = (data: unknown, status = 200) => Response.json(data, {
  status, headers: { 'Cache-Control': 'no-store' },
});
export function createEventHandlers(deps: Dependencies) {
  async function run(mutation: boolean, action: (actor: string) => Promise<Response>, request?: Request) {
    try {
      const user = await deps.session();
      if (!user) return response({ error: 'No autorizado.' }, 401);
      if (!(mutation ? ['owner', 'admin'] : ['owner', 'admin', 'editor', 'docente', 'viewer']).includes(user.role)) {
        return response({ error: 'Sin permisos.' }, 403);
      }
      const origin = request?.headers.get('origin');
      if (mutation && ((origin && origin !== new URL(request!.url).origin) || request?.headers.get('sec-fetch-site') === 'cross-site')) {
        return response({ error: 'Origen no permitido.' }, 403);
      }
      return await action(user.username);
    } catch (error) {
      if (error instanceof EventValidationError) return response({ error: error.message }, 400);
      if (error instanceof SyntaxError) return response({ error: 'Datos de evento no válidos.' }, 400);
      if (error instanceof EventNotFoundError) return response({ error: 'Evento no encontrado.' }, 404);
      if (error instanceof EventConflictError) return response({ error: 'El slug ya existe.' }, 409);
      return response({ error: 'No se pudo procesar el evento. Intenta de nuevo.' }, 500);
    }
  }
  async function body(request: Request) {
    const text = await request.text();
    if (text.length > 50000) throw new EventValidationError('Solicitud demasiado grande.');
    return JSON.parse(text) as unknown;
  }
  return {
    list: () => run(false, async () => response({ events: await deps.repository().list() })),
    get: (id: string) => run(false, async () => response({ event: await deps.repository().get(id) })),
    create: (request: Request) => run(true, async actor => response({ event: await deps.repository().create(await body(request), actor) }, 201), request),
    update: (request: Request, id: string) => run(true, async actor => response({ event: await deps.repository().update(id, await body(request), actor) }), request),
  };
}
