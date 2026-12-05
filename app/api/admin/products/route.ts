import { getSession } from '@/lib/almas/session';
import { productsRepository } from '@/lib/products';
import { createProductHandlers } from '@/lib/products-api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handlers = createProductHandlers({ session: getSession, repository: productsRepository });

export async function GET() { return handlers.list(); }
export async function POST(request: Request) { return handlers.create(request); }
