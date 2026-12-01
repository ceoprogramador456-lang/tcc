import { Menu } from 'lucide-react';
import type { ReactNode } from 'react';

import { IconButton } from '../ui/IconButton';
import { ThemeToggle } from '../ui/ThemeToggle';

interface AppTopbarProps {
  title: string;
  description?: string;
  onOpenMenu: () => void;
  /** Controles antes das ações (p.ex. seletor de empresa). */
  leading?: ReactNode;
  actions?: ReactNode;
}

/** Cabeçalho da página: título, descrição, ações da tela e alternância de tema. */
export function AppTopbar({ title, description, onOpenMenu, leading, actions }: AppTopbarProps) {
  return (
    <header className="sticky top-0 z-20 bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <IconButton onClick={onOpenMenu} aria-label="Abrir menu" className="lg:hidden">
            <Menu className="size-4" aria-hidden="true" />
          </IconButton>

          <div className="min-w-0">
            <h1 className="truncate text-xl font-medium tracking-tight text-ink">{title}</h1>
            {description ? (
              <p className="mt-0.5 max-w-2xl text-sm text-ink-tertiary">{description}</p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {leading}
          {actions}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
