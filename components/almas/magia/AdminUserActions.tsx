'use client';

import {useRouter} from 'next/navigation';
import {useState} from 'react';

export default function AdminUserActions({
  id,
  role,
  active,
  isSelf,
  isOwner,
}: {
  id: string;
  role: string;
  active: boolean;
  isSelf: boolean;
  isOwner: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');

  async function patch(payload: Record<string, unknown>) {
    setPending(true);
    setMessage('');
    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: 'PATCH',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'No se pudo actualizar.');
      setMessage('Guardado');
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo actualizar.');
    } finally {
      setPending(false);
    }
  }

  async function resetPassword() {
    const password = window.prompt('Nueva contraseña temporal (mínimo 8 caracteres)');
    if (password) await patch({password});
  }

  const control = 'min-h-9 rounded-lg border border-[#D8D0C4] bg-white px-2 text-xs font-semibold text-[#3B3A37] disabled:opacity-50';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={role}
        disabled={isSelf || pending}
        onChange={(event) => patch({role: event.target.value})}
        className={control}
        aria-label="Rol"
      >
        {isOwner && <option value="owner">Propietario</option>}
        <option value="admin">Administrador</option>
        <option value="editor">Editor</option>
        <option value="docente">Docente</option>
        <option value="viewer">Lector</option>
      </select>
      <button
        type="button"
        disabled={isSelf || pending}
        onClick={() => patch({active: !active})}
        className={control}
      >
        {active ? 'Desactivar' : 'Activar'}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={resetPassword}
        className={control}
      >
        Restablecer clave
      </button>
      {message && <span className="text-xs text-[#5A554E]">{message}</span>}
    </div>
  );
}
