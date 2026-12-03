'use client';

import {useRouter} from 'next/navigation';
import {useState} from 'react';
import {Eye, EyeOff} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({username, password}),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'No pudimos entrar.');
      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos entrar.');
      setPending(false);
    }
  }

  const input =
    'block min-h-12 w-full rounded-lg border border-[#D8D0C4] bg-white px-3 text-base text-[#232322] outline-none focus-visible:border-[#C74700]';

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF8F4] px-5 py-16">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl border border-[#E2DCD0] bg-white p-8 shadow-[0_20px_60px_rgba(48,37,30,0.08)]"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C74700]">Almas en Gratitud</p>
        <h1 className="mt-2 font-sans text-2xl font-semibold text-[#232322]">Panel de administración</h1>
        <p className="mt-2 text-sm text-[#5E5A54]">Entra con tu usuario y contraseña.</p>

        <label className="mt-6 block text-sm font-semibold text-[#3B3A37]">
          Usuario
          <input
            type="text"
            name="username"
            autoComplete="username"
            required
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className={`${input} mt-1.5`}
          />
        </label>

        <label className="mt-4 block text-sm font-semibold text-[#3B3A37]">
          Contraseña
          <span className="relative mt-1.5 block">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={`${input} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              aria-pressed={showPassword}
              className="absolute right-1 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B6862] transition-colors hover:text-[#C74700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C74700]"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </span>
        </label>

        {error && (
          <p role="alert" className="mt-3 text-sm text-[#9D2900]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#C74700] px-5 text-base font-semibold text-white transition-colors hover:bg-[#A83B00] disabled:opacity-60"
        >
          {pending ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </main>
  );
}
