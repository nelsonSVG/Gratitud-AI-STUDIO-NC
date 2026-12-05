-- 028 · Memoria del copilot interno de administración.
-- Aislado por usuario. No guarda credenciales ni contenido de proveedores.

create table if not exists shared.admin_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id bigint not null references public.app_users(id) on delete cascade,
  title text not null default 'Nueva conversación',
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);

create index if not exists admin_conversations_user_recent_idx
  on shared.admin_conversations (user_id, last_message_at desc);

create table if not exists shared.admin_messages (
  id bigserial primary key,
  conversation_id uuid not null references shared.admin_conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

create index if not exists admin_messages_conversation_idx
  on shared.admin_messages (conversation_id, created_at);
