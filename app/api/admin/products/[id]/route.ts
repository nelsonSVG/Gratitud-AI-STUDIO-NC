import { getSession } from '@/lib/almas/session';
import { productsRepository } from '@/lib/products';
import { createProductHandlers } from '@/lib/products-api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handlers = createProductHandlers({ session: getSession, repository: productsRepository });
type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  return handlers.get((await context.params).id);
}
export async function PATCH(request: Request, context: Context) {
  return handlers.update(request, (await context.params).id);
}
