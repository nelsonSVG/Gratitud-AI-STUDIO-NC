-- Operación de pedidos: estados de despacho, datos de transportadora y
-- notificaciones internas del panel.
--
-- El estado del pedido y el estado del pago viven separados: un pedido puede
-- estar enviado y con pago pendiente (contra entrega) o confirmado y pagado.

alter table shared.orders drop constraint if exists orders_status_check;
alter table shared.orders add constraint orders_status_check
  check (status in ('draft', 'sent', 'confirmed', 'shipped', 'delivered', 'cancelled'));

-- Wompi reemplaza a OnePay como pasarela prevista. Hoy solo se usa whatsapp.
alter table shared.orders drop constraint if exists orders_payment_method_check;
alter table shared.orders add constraint orders_payment_method_check
  check (payment_method is null or payment_method in ('whatsapp', 'wompi'));

alter table shared.orders add column if not exists customer_document_type text;
alter table shared.orders add column if not exists customer_document text;
alter table shared.orders add column if not exists address text;
alter table shared.orders add column if not exists department text;
alter table shared.orders add column if not exists neighborhood text;
alter table shared.orders add column if not exists reference text;
alter table shared.orders add column if not exists carrier text;
alter table shared.orders add column if not exists tracking_number text;
alter table shared.orders add column if not exists guide_url text;
alter table shared.orders add column if not exists confirmed_at timestamptz;
alter table shared.orders add column if not exists shipped_at timestamptz;
alter table shared.orders add column if not exists delivered_at timestamptz;

create table if not exists shared.admin_notifications (
  id uuid primary key default gen_random_uuid(),
  brand text not null default 'gratitud' check (brand in ('gratitud', 'almas')),
  kind text not null,
  title text not null,
  body text,
  entity text,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists admin_notifications_unread_idx
  on shared.admin_notifications (brand, created_at desc)
  where read_at is null;

create index if not exists admin_notifications_created_idx
  on shared.admin_notifications (created_at desc);

comment on table shared.admin_notifications is
  'Avisos internos del panel. Gracia los resume y, cuando Resend esté configurado, también salen por correo.';

comment on column shared.orders.customer_document is
  'Cédula o NIT que pide la transportadora. La completa el equipo, nunca el checkout.';
