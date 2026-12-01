import type { LucideIcon } from 'lucide-react';

import { BentoStat } from './Bento';

interface StatCardProps {
  label: string;
  /** Valor já formatado. */
  value: number | string;
  icon: LucideIcon;
  hint?: string;
  index?: number;
}

/** Indicador simples (rótulo, número e nota): atalho de `BentoStat` para valores sempre presentes. */
export function StatCard({ label, value, icon, hint, index }: StatCardProps) {
  return (
    <BentoStat label={label} value={String(value)} icon={icon} note={hint} index={index} />
  );
}
