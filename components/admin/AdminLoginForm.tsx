'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, LogIn } from 'lucide-react';

export function AdminLoginForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        setError(data?.error ?? 'No se pudo iniciar sesión.');
        return;
      }

      router.replace(nextPath);
      router.refresh();
    } catch {
      setError('No se pudo conectar con el servidor.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center px-5 py-16 bg-[#F8F8F6]">
      <div className="w-full max-w-md bg-white rounded-xl border border-[#E4E2DC] p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6100]">
            Gratitud
          </p>
          <h1 className="font-gratitud-display text-3xl font-bold text-[#222220]">
            Acceso administrativo
          </h1>
          <p className="text-sm text-[#5A5A56]">
            Ingresa con tu usuario para administrar catálogo, inventario y etiquetas.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="admin-user" className="block text-xs font-semibold text-[#444444]">
              Usuario
            </label>
            <input
              id="admin-user"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="w-full min-h-11 px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg focus:outline-none focus:border-[#34483C]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block text-xs font-semibold text-[#444444]">
              Contraseña
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full min-h-11 pl-3 pr-14 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg focus:outline-none focus:border-[#34483C]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                aria-pressed={showPassword}
                className="absolute right-1 top-1/2 -translate-y-1/2 min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg text-[#5A5A56] hover:text-[#222220] hover:bg-[#ECEAE2] transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm text-[#FF6100] bg-[#FFF1E8] border border-[#FF6100]/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F6F5F0] bg-[#34483C] hover:bg-[#27372D] disabled:opacity-60 rounded-lg transition-colors"
          >
            <LogIn className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            {submitting ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>

        <p className="text-xs text-[#5A5A56] text-center">
          <Link href="/" className="underline underline-offset-4 hover:text-[#222220]">
            Volver a Gratitud Coffee
          </Link>
        </p>
      </div>
    </div>
  );
}
