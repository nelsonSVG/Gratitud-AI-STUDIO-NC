import React from 'react';
import type { Metadata } from 'next';
import { MAGIA_I_TRAINING } from '@/lib/data/shared';

export const metadata: Metadata = {
  title: 'Curso Magia I',
  robots: { index: false, follow: false },
};

export default function AdminCursoPage() {
  const modules = MAGIA_I_TRAINING.moduleDetails ?? [];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6100]">
          Programa del curso
        </p>
        <h1 className="font-gratitud-display text-2xl font-bold text-[#222220]">
          {MAGIA_I_TRAINING.title}
        </h1>
        <p className="text-sm text-[#5A5550] max-w-2xl">{MAGIA_I_TRAINING.summary}</p>
        <p className="text-xs text-[#6B6862]">
          {MAGIA_I_TRAINING.format} · {MAGIA_I_TRAINING.modulesCount} módulos
        </p>
      </div>

      <ol className="grid gap-3 md:grid-cols-2">
        {modules.map((module) => (
          <li key={module.number} className="bg-white rounded-xl border border-[#E4E2DC] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FF6100]">
              {module.number}
            </p>
            <h2 className="mt-1 text-base font-semibold text-[#222220]">{module.title}</h2>
            <p className="mt-1.5 text-sm text-[#5A5550]">{module.summary}</p>
            <p className="mt-2 text-xs text-[#6B6862]">Enfoque: {module.focus}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
