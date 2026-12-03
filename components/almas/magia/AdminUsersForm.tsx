'use client';

import {useRouter} from 'next/navigation';
import {useState} from 'react';

export default function AdminUsersForm({isOwner}: {isOwner: boolean}) {
  const router = useRouter();
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus('');
    try {
      const response = await fetch('/api/admin/users', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          username: data.get('username'),
          name: data.get('name'),
          email: data.get('email'),
          role: data.get('role'),
          password: data.get('password'),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'No se pudo crear.');
      setStatus('Usuario creado. Compártele la contraseña temporal.');
      form.reset();
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'No se pudo crear.');
    } finally {
      setPending(false);
    }
  }

  const input = 'mt-1 block min-h-11 w-full rounded-lg border border-[#D8D0C4] bg-white px-3 text-sm';

  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl border border-[#E6E0D6] bg-white p-5">
      <h2 className="font-semibold">Crear usuario</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-[#3B3A37]">
          Usuario
          <input
            name="username"
            required
            minLength={3}
            maxLength={40}
            pattern="[a-zA-Z0-9._-]{3,40}"
            autoComplete="off"
            className={input}
          />
        </label>
        <label className="block text-sm font-semibold text-[#3B3A37]">
          Nombre
          <input name="name" required maxLength={120} className={input} />
        </label>
        <label className="block text-sm font-semibold text-[#3B3A37]">
          Correo
          <input type="email" name="email" required maxLength={254} className={input} />
        </label>
        <label className="block text-sm font-semibold text-[#3B3A37]">
          Rol
          <select name="role" defaultValue="viewer" className={input}>
            {isOwner && <option value="owner">Propietario</option>}
            <option value="admin">Administrador</option>
            <option value="editor">Editor</option>
            <option value="docente">Docente</option>
            <option value="viewer">Lector</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-[#3B3A37]">
          Contraseña temporal
          <input type="text" name="password" required minLength={8} maxLength={128} autoComplete="off" className={input} />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#C74700] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A83B00] disabled:opacity-60"
        >
          {pending ? 'Creando…' : 'Crear usuario'}
        </button>
        {status && <p className="text-sm text-[#5A554E]">{status}</p>}
      </div>
      <p className="text-xs text-[#6B6862]">Comparte la contraseña temporal con la persona. Más adelante podrá cambiarla.</p>
    </form>
  );
}
