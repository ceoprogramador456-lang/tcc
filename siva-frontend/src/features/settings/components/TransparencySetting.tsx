import { useTransparencyPreference } from '../../../hooks/use-transparency-preference';
import { cn } from '../../../utils/cn';
import type { TransparencyPreference } from '../../../theme/transparency';

const OPTIONS: { value: TransparencyPreference; label: string; description: string }[] = [
  { value: 'system', label: 'Vidro', description: 'Menus translúcidos com desfoque (Liquid Glass)' },
  { value: 'reduce', label: 'Superfícies sólidas', description: 'Menus sem transparência nem desfoque, com mais contraste' },
];

/** Escolha de transparência dos menus: vidro translúcido ou superfície sólida. */
export function TransparencySetting() {
  const { preference, setPreference } = useTransparencyPreference();

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-ink-secondary">Transparência</legend>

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
                name="transparencia"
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
