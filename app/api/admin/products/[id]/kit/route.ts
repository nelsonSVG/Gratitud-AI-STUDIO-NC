import { getSession } from '@/lib/almas/session';
import { kitRepository } from '@/lib/meditation-kit';
import { createKitHandlers } from '@/lib/meditation-kit-api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handlers = createKitHandlers({ session: getSession, repository: kitRepository });
type Context = { params: Promise<{ id: string }> };
export async function GET(_request: Request, context: Context) {
  return handlers.get((await context.params).id);
}
export async function PUT(request: Request, context: Context) {
  return handlers.put(request, (await context.params).id);
}
