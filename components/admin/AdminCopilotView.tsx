'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Bot, Loader2, MessageSquarePlus, Send } from 'lucide-react';

type Conversation = { id: string; title: string; last_message_at: string };
type Message = { id: string; role: 'user' | 'assistant'; content: string };

const QUICK_PROMPTS = [
  'Resume el estado actual del panel.',
  'Ayúdame a preparar un evento nuevo.',
  'Redacta la descripción de un producto de café.',
  '¿Qué información falta antes de publicar un programa?',
];

export function AdminCopilotView({ initialConversations }: { initialConversations: Conversation[] }) {
  const [conversations, setConversations] = useState(initialConversations);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [setupRequired, setSetupRequired] = useState(false);
  const nextId = useRef(0);

  async function openConversation(id: string) {
    setBusy(true); setError(''); setSetupRequired(false);
    try {
      const res = await fetch(`/api/admin/copilot?id=${id}`, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'No se pudo abrir la conversación.');
      setConversationId(id);
      setMessages(data.messages);
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo abrir.'); }
    finally { setBusy(false); }
  }

  function newConversation() {
    setConversationId(null); setMessages([]); setError(''); setSetupRequired(false); setInput('');
  }

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    setBusy(true); setError(''); setSetupRequired(false);
    const optimistic: Message = { id: `local-${nextId.current++}`, role: 'user', content: message };
    setMessages(current => [...current, optimistic]);
    setInput('');
    try {
      const res = await fetch('/api/admin/copilot', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId: conversationId ?? undefined, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.setupRequired) setSetupRequired(true);
        throw new Error(data.error ?? 'No se pudo responder.');
      }
      setConversationId(data.conversationId);
      setMessages(current => [...current, { id: `reply-${nextId.current++}`, role: 'assistant', content: data.reply }]);
      setConversations(current => current.some(item => item.id === data.conversationId)
        ? current
        : [{ id: data.conversationId, title: message.slice(0, 60), last_message_at: '' }, ...current]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo responder.');
    } finally { setBusy(false); }
  }

  return <div className="grid gap-5 lg:grid-cols-12">
    <aside className="lg:col-span-3 space-y-3">
      <button type="button" onClick={newConversation} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#FF6100] px-4 text-sm font-semibold text-white transition hover:brightness-90">
        <MessageSquarePlus className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />Nueva conversación
      </button>
      <div className="rounded-xl border border-[#E4E2DC] bg-white p-2">
        {conversations.length === 0 ? <p className="p-3 text-xs text-[#56554E]">Aún no hay conversaciones.</p> : <ul className="space-y-1">
          {conversations.map(item => <li key={item.id}>
            <button type="button" onClick={() => void openConversation(item.id)} className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${conversationId === item.id ? 'bg-[#F3F2EE] font-semibold text-[#20201D]' : 'text-[#56554E] hover:bg-[#F8F7F2]'}`}>{item.title}</button>
          </li>)}
        </ul>}
      </div>
    </aside>

    <section className="lg:col-span-9 rounded-xl border border-[#E4E2DC] bg-white">
      <div className="flex items-start gap-3 border-b border-[#E4E2DC] p-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF1E8] text-[#FF6100]"><Bot className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" /></span>
        <div><h2 className="font-gratitud-display text-lg font-bold text-[#20201D]">Gracia interna</h2>
          <p className="text-sm text-[#56554E]">Consulta el panel y prepara contenido. No publica, no borra y no envía mensajes.</p></div>
      </div>

      <div className="min-h-[320px] space-y-4 p-5">
        {messages.length === 0 && <div className="space-y-4">
          <p className="text-sm text-[#56554E]">Empieza con una pregunta o elige un atajo.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {QUICK_PROMPTS.map(prompt => <button key={prompt} type="button" onClick={() => void send(prompt)} className="rounded-lg border border-[#E4E2DC] p-3 text-left text-sm text-[#444444] transition hover:border-[#FF6100]">{prompt}</button>)}
          </div>
        </div>}
        {messages.map(message => <div key={message.id} className={`max-w-[85%] rounded-xl px-4 py-3 text-sm whitespace-pre-wrap ${message.role === 'user' ? 'ml-auto bg-[#0D3A52] text-white' : 'bg-[#F8F7F2] text-[#20201D]'}`}>{message.content}</div>)}
        {busy && <p role="status" className="inline-flex items-center gap-2 text-sm text-[#56554E]"><Loader2 className="h-4 w-4 animate-spin" />Gracia está pensando...</p>}
      </div>

      {setupRequired && <div role="alert" className="mx-5 mb-4 rounded-lg border border-[#F0C4B8] bg-[#FDF1ED] p-3 text-sm text-[#9D2900]">
        Falta configurar una llave y un modelo. <Link href="/admin/asistentes" className="font-semibold underline">Abrir Asistentes</Link>.
      </div>}
      {error && <p role="alert" className="mx-5 mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}

      <form onSubmit={event => { event.preventDefault(); void send(input); }} className="flex items-end gap-2 border-t border-[#E4E2DC] p-4">
        <label className="flex-1"><span className="sr-only">Mensaje para Gracia interna</span>
          <textarea rows={2} value={input} onChange={event => setInput(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void send(input); } }} placeholder="Pregunta o pide un borrador..." className="w-full resize-none rounded-lg border border-[#E4E2DC] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#FF6100]" />
        </label>
        <button type="submit" disabled={busy || !input.trim()} className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#FF6100] text-white disabled:opacity-50" aria-label="Enviar mensaje"><Send className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" /></button>
      </form>
    </section>
  </div>;
}
