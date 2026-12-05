import { ProgramActor, ProgramConflictError, ProgramNotFoundError, ProgramValidationError } from './programs-validation';
type Repository = {
  list: (actor: ProgramActor) => Promise<unknown>;
  get: (id: string, actor: ProgramActor) => Promise<unknown>;
  create: (input: unknown, actor: ProgramActor) => Promise<unknown>;
  update: (id: string, input: unknown, actor: ProgramActor) => Promise<unknown>;
  addRecord: (id: string, kind: 'enrollments' | 'interests', input: unknown, actor: ProgramActor) => Promise<unknown>;
};
const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
export function createProgramHandlers(deps: { session: () => Promise<ProgramActor | null>; repository: () => Repository }) {
  async function run(mutation: boolean, action: (actor: ProgramActor) => Promise<Response>, request?: Request) {
    try {
      const actor = await deps.session();
      if (!actor) return json({ error: 'No autorizado.' }, 401);
      if (!(mutation ? ['owner', 'admin'] : ['owner', 'admin', 'docente']).includes(actor.role)) return json({ error: 'Sin permisos.' }, 403);
      if (mutation && (request?.headers.get('origin') !== new URL(request!.url).origin
        || request?.headers.get('sec-fetch-site') === 'cross-site')) return json({ error: 'Origen no permitido.' }, 403);
      return await action(actor);
    } catch (error) {
      if (error instanceof ProgramValidationError || error instanceof SyntaxError) return json({ error: error.message }, 400);
      if (error instanceof ProgramNotFoundError) return json({ error: 'Programa no encontrado o no asignado.' }, 404);
      if (error instanceof ProgramConflictError) return json({ error: error.message }, 409);
      return json({ error: 'No se pudo procesar el programa. Comprueba la conexión y las migraciones.' }, 503);
    }
  }
  async function body(request: Request) {
    const value = await request.text();
    if (value.length > 1000000) throw new ProgramValidationError('Solicitud demasiado grande.');
    return JSON.parse(value) as unknown;
  }
  return {
    list: () => run(false, async actor => json({ programs: await deps.repository().list(actor) })),
    get: (id: string) => run(false, async actor => json({ program: await deps.repository().get(id, actor), canEdit: ['owner', 'admin'].includes(actor.role) })),
    create: (request: Request) => run(true, async actor => json({ program: await deps.repository().create(await body(request), actor) }, 201), request),
    update: (request: Request, id: string) => run(true, async actor => json({ program: await deps.repository().update(id, await body(request), actor) }), request),
    addRecord: (request: Request, id: string, kind: 'enrollments' | 'interests') =>
      run(true, async actor => json({ record: await deps.repository().addRecord(id, kind, await body(request), actor) }, 201), request),
  };
}
