import { useMotionPreference } from '../../../hooks/use-motion-preference';
import { cn } from '../../../utils/cn';
import type { MotionPreference } from '../../../theme/motion';

const OPTIONS: { value: MotionPreference; label: string; description: string }[] = [
  { value: 'system', label: 'Padrão do sistema', description: 'Anima, a menos que o aparelho peça menos movimento' },
  { value: 'reduce', label: 'Reduzir animações', description: 'Números, cartões e listas aparecem sem movimento' },
];

/** Escolha de movimento: segue o aparelho ou reduz as animações da interface. */
export function MotionSetting() {
  const { preference, setPreference } = useMotionPreference();

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-ink-secondary">Movimento</legend>

      <div className="grid gap-2 sm:grid-cols-2">
        {OPTIONS.map((option) => {
          const selected = preference === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                'flex cursor-pointer flex-col rounded-md border px-3 py-2.5 transition-colors duration-fast has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent',
                selected
                  ? 'border-accent bg-accent-subtle'
                  : 'border-line-strong bg-paper hover:bg-hover',
              )}
            >
              <input
                type="radio"
                name="movimento"
                value={option.value}
                checked={selected}
                onChange={() => setPreference(option.value)}
                className="sr-only"
              />
              <span className="text-base font-medium text-ink">{option.label}</span>
              <span className="text-sm text-ink-tertiary">{option.description}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
