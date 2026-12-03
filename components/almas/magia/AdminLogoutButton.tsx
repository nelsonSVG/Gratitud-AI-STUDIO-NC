'use client';

import {useRouter} from 'next/navigation';

export default function AdminLogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch('/api/admin/logout', {method: 'POST'});
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={logout}
      className="rounded-lg border border-[#D8D0C4] px-3 py-1.5 text-sm font-semibold text-[#5A554E] transition-colors hover:border-[#C74700] hover:text-[#C74700]"
    >
      Salir
    </button>
  );
}
