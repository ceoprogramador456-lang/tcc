import type { LucideIcon } from 'lucide-react';

/** Item de navegação lateral (área administrativa e área operacional). */
export interface NavEntry {
  to: string;
  label: string;
  description: string;
  icon: LucideIcon;
  /** Correspondência exata (para a raiz de uma área). */
  end?: boolean;
}

export interface NavSection {
  id: string;
  /** Título do grupo; omitido no grupo principal. */
  label?: string;
  items: NavEntry[];
}
