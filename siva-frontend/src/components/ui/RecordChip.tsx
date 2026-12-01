import { cn } from '../../utils/cn';

type ChipColor = 'blue' | 'green' | 'orange' | 'purple' | 'turquoise' | 'yellow';

/* Pares fundo + texto do design system. Vermelho fica de fora: ele só significa erro. */
const AVATAR: Record<ChipColor, string> = {
  blue: 'bg-tag-blue-bg text-tag-blue-text',
  green: 'bg-tag-green-bg text-tag-green-text',
  orange: 'bg-tag-orange-bg text-tag-orange-text',
  purple: 'bg-tag-purple-bg text-tag-purple-text',
  turquoise: 'bg-tag-turquoise-bg text-tag-turquoise-text',
  yellow: 'bg-tag-yellow-bg text-tag-yellow-text',
};

const PALETTE = Object.keys(AVATAR) as ChipColor[];

/** Cor estável por texto: o mesmo nome sempre ganha a mesma cor. */
function colorFor(label: string): ChipColor {
  let sum = 0;
  for (const char of label) sum += char.charCodeAt(0);
  return PALETTE[sum % PALETTE.length] ?? 'blue';
}

interface RecordChipProps {
  label: string;
  className?: string;
}

/**
 * Identificação do registro na primeira coluna da tabela (Trama DS): inicial colorida e nome
 * dentro de uma etiqueta. A inicial é decorativa; o nome é o texto lido.
 */
export function RecordChip({ label, className }: RecordChipProps) {
  const initial = label.trim().charAt(0).toUpperCase() || '?';

  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center gap-1.5 rounded-sm bg-paper3 py-0.5 pl-0.5 pr-2 text-base font-medium text-ink',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'flex size-[18px] shrink-0 items-center justify-center rounded-xs text-xs font-semibold',
          AVATAR[colorFor(label)],
        )}
      >
        {initial}
      </span>
      <span className="truncate">{label}</span>
    </span>
  );
}
