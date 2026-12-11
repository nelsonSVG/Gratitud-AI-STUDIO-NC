import { database } from '@/lib/db';

/**
 * Avisos internos del panel.
 *
 * Cada pedido nuevo deja una notificación. Gracia las resume en el inicio y en
 * el copilot. Cuando Resend esté configurado, el mismo evento también saldrá
 * por correo.
 */

export type AdminNotification = {
  id: string;
  brand: 'gratitud' | 'almas';
  kind: string;
  title: string;
  body: string | null;
  entity: string | null;
  entity_id: string | null;
  metadata: Record<string, unknown>;
  read_at: string | null;
  created_at: string;
};

type Row = Omit<AdminNotification, 'metadata'> & { metadata: unknown };

function mapRow(row: Row): AdminNotification {
  return {
    ...row,
    metadata: row.metadata && typeof row.metadata === 'object' ? row.metadata as Record<string, unknown> : {},
  };
}

export async function listAdminNotifications(limit = 50): Promise<AdminNotification[]> {
  const { rows } = await database().query<Row>(
    `select id::text, brand, kind, title, body, entity, entity_id, metadata,
            read_at::text, created_at::text
       from shared.admin_notifications
      order by created_at desc
      limit $1`,
    [Math.max(1, Math.min(limit, 200))],
  );
  return rows.map(mapRow);
}

export async function unreadNotificationCount(brand?: 'gratitud' | 'almas'): Promise<number> {
  const { rows } = await database().query<{ count: number }>(
    `select count(*)::int as count
       from shared.admin_notifications
      where read_at is null ${brand ? 'and brand = $1' : ''}`,
    brand ? [brand] : [],
  );
  return rows[0]?.count ?? 0;
}

export type NewNotification = {
  brand?: 'gratitud' | 'almas';
  kind: string;
  title: string;
  body?: string | null;
  entity?: string | null;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
};

export async function createNotification(input: NewNotification): Promise<void> {
  await database().query(
    `insert into shared.admin_notifications (brand, kind, title, body, entity, entity_id, metadata)
     values ($1, $2, $3, $4, $5, $6, $7::jsonb)`,
    [
      input.brand ?? 'gratitud',
      input.kind.slice(0, 80),
      input.title.slice(0, 160),
      input.body?.slice(0, 500) ?? null,
      input.entity?.slice(0, 60) ?? null,
      input.entityId ?? null,
      JSON.stringify(input.metadata ?? {}),
    ],
  );
}

export async function markNotificationRead(id: string): Promise<boolean> {
  const { rowCount } = await database().query(
    `update shared.admin_notifications set read_at = now() where id = $1 and read_at is null`,
    [id],
  );
  return (rowCount ?? 0) > 0;
}

export async function markAllNotificationsRead(): Promise<number> {
  const { rowCount } = await database().query(
    `update shared.admin_notifications set read_at = now() where read_at is null`,
  );
  return rowCount ?? 0;
}
