'use client';

import { useState } from 'react';
import { Check, Eye, EyeOff, KeyRound, Loader2, RefreshCw, ShieldCheck, X } from 'lucide-react';

type Provider = 'groq' | 'gemini';
type Brand = 'gratitud' | 'almas';
type Setting = {
  brand: Brand;
  enabled: boolean;
  provider: Provider;
  model: string;
  anonymous_retention_days: number;
};
type Status = {
  settings: Setting[];
  keys: Record<Provider, boolean>;
  encryptionReady: boolean;
  memoryStorageActive: boolean;
};

const PROVIDERS: { id: Provider; label: string; help: string }[] = [
  { id: 'groq', label: 'Groq', help: 'Respuestas rápidas y capa gratuita.' },
  { id: 'gemini', label: 'Google AI Studio', help: 'Contexto amplio y respaldo.' },
];
const BRANDS: { id: Brand; label: string; assistant: string }[] = [
  { id: 'gratitud', label: 'Gratitud Coffee', assistant: 'Gracia' },
  { id: 'almas', label: 'Almas en Gratitud', assistant: 'Alma' },
];

const card = 'rounded-xl border border-[#E4E2DC] bg-white p-5 sm:p-6';
const control = 'mt-1 min-h-11 w-full rounded-lg border border-[#E4E2DC] bg-white px-3 text-sm focus:outline-none focus:border-[#FF6100]';

export function AssistantsAdminView({ initialStatus, canManageKeys }: { initialStatus: Status; canManageKeys: boolean }) {
  const [status, setStatus] = useState(initialStatus);
  const [keys, setKeys] = useState<Record<Provider, string>>({ groq: '', gemini: '' });
  const [visible, setVisible] = useState<Record<Provider, boolean>>({ groq: false, gemini: false });
  const [models, setModels] = useState<Record<Provider, string[]>>({ groq: [], gemini: [] });
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [draft, setDraft] = useState<Record<Brand, Setting>>({
    gratitud: initialStatus.settings.find(item => item.brand === 'gratitud') ?? {
      brand: 'gratitud', enabled: false, provider: 'groq', model: '', anonymous_retention_days: 30,
    },
    almas: initialStatus.settings.find(item => item.brand === 'almas') ?? {
      brand: 'almas', enabled: false, provider: 'groq', model: '', anonymous_retention_days: 30,
    },
  });

  async function post(body: Record<string, unknown>) {
    const res = await fetch('/api/admin/assistants', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? 'No se pudo completar.');
    return data;
  }

  async function saveKey(provider: Provider) {
    if (!keys[provider].trim()) return;
    setBusy(`key-${provider}`); setError(''); setNotice('');
    try {
      await post({ action: 'key', provider, key: keys[provider].trim() });
      setStatus(current => ({ ...current, keys: { ...current.keys, [provider]: true } }));
      setKeys(current => ({ ...current, [provider]: '' }));
      setVisible(current => ({ ...current, [provider]: false }));
      setNotice(`Llave de ${PROVIDERS.find(item => item.id === provider)?.label} guardada y cifrada.`);
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo guardar la llave.'); }
    finally { setBusy(null); }
  }

  async function loadModels(provider: Provider) {
    setBusy(`models-${provider}`); setError(''); setNotice('');
    try {
      const data = await post({ action: 'models', provider });
      setModels(current => ({ ...current, [provider]: data.models ?? [] }));
      setNotice(data.models?.length ? `${data.models.length} modelos disponibles en ${provider}.` : 'No se encontraron modelos compatibles.');
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo probar la conexión.'); }
    finally { setBusy(null); }
  }

  async function saveSettings(brand: Brand) {
    setBusy(`settings-${brand}`); setError(''); setNotice('');
    try {
      await post({ action: 'settings', ...draft[brand] });
      setStatus(current => ({ ...current, settings: current.settings.map(item => item.brand === brand ? draft[brand] : item) }));
      setNotice(`Ajustes de ${BRANDS.find(item => item.id === brand)?.assistant} guardados.`);
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudieron guardar los ajustes.'); }
    finally { setBusy(null); }
  }

  return <div className="space-y-5">
    {!status.encryptionReady && (
      <div role="alert" className="rounded-xl border border-[#F0C4B8] bg-[#FDF1ED] p-4 text-sm text-[#9D2900]">
        <p className="font-semibold">Falta el secreto de cifrado</p>
        <p className="mt-1">Configura <code>AI_KEY_ENCRYPTION_SECRET</code> en Vercel con el procedimiento ciego antes de guardar llaves.</p>
      </div>
    )}
    {error && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {notice && <p role="status" className="rounded-lg border border-[#BFD3DE] bg-[#EEF4F7] p-3 text-sm text-[#0D3A52]">{notice}</p>}

    <section className={card}>
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1E8] text-[#FF6100]"><KeyRound className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" /></span>
        <div><h2 className="text-lg font-semibold text-[#20201D]">Llaves de los proveedores</h2>
          <p className="mt-1 text-sm text-[#56554E]">Se guardan cifradas. No se muestran completas ni se registran en el historial. Solo el propietario puede cambiarlas.</p></div>
      </div>
      {!canManageKeys && <p className="mt-4 rounded-lg bg-[#F8F7F2] p-3 text-sm">Puedes revisar el estado y los ajustes. Las llaves las gestiona el propietario.</p>}
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {PROVIDERS.map(provider => <div key={provider.id} className="rounded-lg border border-[#E4E2DC] p-4">
          <div className="flex items-center justify-between gap-3">
            <div><p className="font-semibold text-[#20201D]">{provider.label}</p><p className="text-xs text-[#56554E]">{provider.help}</p></div>
            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${status.keys[provider.id] ? 'bg-[#E3EDF2] text-[#0D3A52]' : 'bg-[#F3F2EE] text-[#56554E]'}`}>
              {status.keys[provider.id] ? <Check className="h-3 w-3" strokeWidth={2} aria-hidden="true" /> : <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />}
              {status.keys[provider.id] ? 'Configurada' : 'Sin llave'}
            </span>
          </div>
          {canManageKeys && <div className="mt-4 space-y-3">
            <label className="block text-sm font-semibold">Nueva llave
              <div className="relative mt-1">
                <input type={visible[provider.id] ? 'text' : 'password'} value={keys[provider.id]} onChange={event => setKeys(current => ({ ...current, [provider.id]: event.target.value }))} autoComplete="off" className={`${control} pr-12`} placeholder={status.keys[provider.id] ? 'Reemplazar llave existente' : 'Pega la llave'} />
                <button type="button" aria-label={visible[provider.id] ? 'Ocultar llave' : 'Mostrar llave'} aria-pressed={visible[provider.id]} onClick={() => setVisible(current => ({ ...current, [provider.id]: !current[provider.id] }))} className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[#56554E]">
                  {visible[provider.id] ? <EyeOff className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" /> : <Eye className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />}
                </button>
              </div>
            </label>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={busy !== null || !keys[provider.id].trim() || !status.encryptionReady} onClick={() => void saveKey(provider.id)} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FF6100] px-4 text-sm font-semibold text-white disabled:opacity-50">{busy === `key-${provider.id}` ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />}Guardar llave</button>
              <button type="button" disabled={busy !== null || !status.keys[provider.id]} onClick={() => void loadModels(provider.id)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#0D3A52] px-4 text-sm font-semibold text-[#0D3A52] disabled:opacity-50">{busy === `models-${provider.id}` ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" strokeWidth={1.6} />}Probar y ver modelos</button>
            </div>
            {models[provider.id].length > 0 && <p className="text-xs text-[#56554E]">Modelos: {models[provider.id].slice(0, 8).join(', ')}{models[provider.id].length > 8 ? '…' : ''}</p>}
          </div>}
        </div>)}
      </div>
    </section>

    <section className={card}>
      <h2 className="text-lg font-semibold text-[#20201D]">Ajustes por marca</h2>
      <p className="mt-1 text-sm text-[#56554E]">Elige proveedor, modelo y si el asistente público está activo.</p>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {BRANDS.map(brand => {
          const setting = draft[brand.id];
          const providerModels = models[setting.provider];
          return <div key={brand.id} className="space-y-4 rounded-lg border border-[#E4E2DC] p-4">
            <div><p className="font-semibold text-[#20201D]">{brand.assistant}</p><p className="text-xs text-[#56554E]">{brand.label}</p></div>
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={setting.enabled} onChange={event => setDraft(current => ({ ...current, [brand.id]: { ...current[brand.id], enabled: event.target.checked } }))} />Asistente activo</label>
            <label className="block text-sm font-semibold">Proveedor<select value={setting.provider} onChange={event => setDraft(current => ({ ...current, [brand.id]: { ...current[brand.id], provider: event.target.value as Provider, model: '' } }))} className={control}>{PROVIDERS.map(provider => <option key={provider.id} value={provider.id}>{provider.label}</option>)}</select></label>
            <label className="block text-sm font-semibold">Modelo<select value={setting.model} onChange={event => setDraft(current => ({ ...current, [brand.id]: { ...current[brand.id], model: event.target.value } }))} className={control}><option value="">Elige un modelo</option>{(providerModels.length ? providerModels : setting.model ? [setting.model] : []).map(model => <option key={model} value={model}>{model}</option>)}</select></label>
            <label className="block text-sm font-semibold">Retención de memoria (días)<input type="number" min="0" max="365" value={setting.anonymous_retention_days} onChange={event => setDraft(current => ({ ...current, [brand.id]: { ...current[brand.id], anonymous_retention_days: Number(event.target.value) } }))} className={control} /></label>
            <button type="button" disabled={busy !== null} onClick={() => void saveSettings(brand.id)} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0D3A52] px-4 text-sm font-semibold text-white disabled:opacity-50">{busy === `settings-${brand.id}` ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" strokeWidth={2} />}Guardar ajustes</button>
          </div>;
        })}
      </div>
      {!status.memoryStorageActive && <p className="mt-4 text-xs text-[#56554E]">La memoria persistente de conversaciones aún no está activa. Los ajustes de retención quedan preparados.</p>}
    </section>
  </div>;
}
