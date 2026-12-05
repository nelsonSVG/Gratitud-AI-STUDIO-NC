import { del } from '@vercel/blob';
import { getSession } from '@/lib/almas/session';
import { database } from '@/lib/db';
import { createMediaDeleteHandler } from '@/lib/media-delete';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const deleteMedia = createMediaDeleteHandler({
  session: getSession,
  pool: database,
  deleteBlob: async url => {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return false;
    await del(url, { token: process.env.BLOB_READ_WRITE_TOKEN });
    return true;
  },
});

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return deleteMedia(request, (await params).id);
}
