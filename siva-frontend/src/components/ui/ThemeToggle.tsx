import { Moon, Sun } from 'lucide-react';

import { useTheme } from '../../hooks/use-theme';
import { IconButton } from './IconButton';

/** Alterna entre o tema claro e o escuro; a escolha fica salva neste navegador. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <IconButton
      onClick={toggle}
      className={className}
      aria-label={isDark ? 'Usar tema claro' : 'Usar tema escuro'}
      title={isDark ? 'Usar tema claro' : 'Usar tema escuro'}
    >
      {isDark ? (
        <Sun className="size-4" aria-hidden="true" />
      ) : (
        <Moon className="size-4" aria-hidden="true" />
      )}
    </IconButton>
  );
}
