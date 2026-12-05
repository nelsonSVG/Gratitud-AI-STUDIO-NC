import { getSession } from '@/lib/almas/session';
import { createProductMediaHandlers, listProductMedia, setProductMedia } from '@/lib/product-media';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handlers = createProductMediaHandlers({
  session: getSession, list: listProductMedia, set: setProductMedia,
});
type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  return handlers.GET((await context.params).id);
}
export async function PUT(request: Request, context: Context) {
  return handlers.PUT(request, (await context.params).id);
}
