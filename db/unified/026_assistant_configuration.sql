-- Prepared only. Apply with the approved migration runner after review.
alter table shared.assistant_settings
  add column if not exists provider text not null default 'groq'
    check (provider in ('groq', 'gemini')),
  add column if not exists anonymous_retention_days integer not null default 0
    check (anonymous_retention_days between 0 and 365);

-- Consent is separate from marketing and from anonymous retention.
-- This release stores no conversations, regardless of the configured retention.
alter table shared.assistant_conversations
  add column if not exists memory_consent_at timestamptz,
  add column if not exists expires_at timestamptz;

-- New credentials deliberately retain no visible hint.
alter table shared.assistant_keys alter column hint set default '';
