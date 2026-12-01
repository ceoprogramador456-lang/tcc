import type { ReactNode } from 'react';

/** Linha de pares rótulo/valor dentro de um cartão de configurações. */
export function SettingsRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <dt className="text-base text-ink-tertiary">{label}</dt>
      <dd className="min-w-0 break-words text-base font-medium text-ink sm:text-right">{children}</dd>
    </div>
  );
}
