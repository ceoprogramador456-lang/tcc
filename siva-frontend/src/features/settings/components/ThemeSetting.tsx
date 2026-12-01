import { Monitor, Moon, Sun } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { cn } from '../../../utils/cn';
import { useTheme } from '../../../hooks/use-theme';
import type { ThemePreference } from '../../../theme/theme';

interface ThemeOption {
  value: ThemePreference;
  label: string;
  description: string;
  icon: LucideIcon;
}

const OPTIONS: ThemeOption[] = [
  { value: 'light', label: 'Claro', description: 'Fundo claro, ideal para ambientes iluminados', icon: Sun },
  { value: 'dark', label: 'Escuro', description: 'Fundo escuro, menos brilho à noite', icon: Moon },
  { value: 'system', label: 'Sistema', description: 'Acompanha a configuração do aparelho', icon: Monitor },
];

/** Escolha do tema (claro, escuro ou do sistema). Fica salva neste navegador. */
export function ThemeSetting() {
  const { preference, setPreference } = useTheme();

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-ink-secondary">Tema</legend>

      <div className="grid gap-2 sm:grid-cols-3">
        {OPTIONS.map((option) => {
          const selected = preference === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                'flex cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2.5 transition-colors duration-fast has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent',
                selected
                  ? 'border-accent bg-accent-subtle'
                  : 'border-line-strong bg-paper hover:bg-hover',
              )}
            >
              <input
                type="radio"
                name="tema"
                value={option.value}
                checked={selected}
                onChange={() => setPreference(option.value)}
                className="sr-only"
              />
              <option.icon className="mt-0.5 size-4 shrink-0 text-ink-secondary" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-base font-medium text-ink">{option.label}</span>
                <span className="block text-sm text-ink-tertiary">{option.description}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
