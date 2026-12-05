import { getSession } from '@/lib/almas/session';
import { createAssistantHandlers } from '@/lib/assistant-api';
import { discoverModels } from '@/lib/assistant-core';
import { assistantKey, assistantStatus, saveAssistantKey, saveAssistantSettings } from '@/lib/assistant-repository';

const handlers = createAssistantHandlers({
  session: getSession, status: assistantStatus, saveKey: saveAssistantKey, saveSettings: saveAssistantSettings,
  models: async provider => discoverModels(provider, await assistantKey(provider)),
});
export const dynamic = 'force-dynamic';
export const GET = handlers.get;
export const POST = handlers.post;
