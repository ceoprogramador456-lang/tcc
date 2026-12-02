import { cn } from '../../utils/cn';

export type ProgressTone = 'action' | 'success' | 'warning' | 'danger';

interface ProgressProps {
  /** 0 a 100. Sem valor (`null`), o progresso é indeterminado. */
  value?: number | null;
  /** Nome para leitores de tela. */
  label: string;
  tone?: ProgressTone;
  size?: 'sm' | 'md';
  className?: string;
}

const clamp = (value: number): number => Math.min(100, Math.max(0, value));

/**
 * Barra de progresso (Trama DS). Determinada: cresce por `transform` em 240 ms e informa a
 * porcentagem ao leitor de tela. Indeterminada: um trecho desliza enquanto não há como medir.
 */
export function Progress({
  value = null,
  label,
  tone = 'action',
  size = 'md',
  className,
}: ProgressProps) {
  const determinate = value !== null;
  const percent = determinate ? clamp(value) : 0;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={determinate ? 0 : undefined}
      aria-valuemax={determinate ? 100 : undefined}
      aria-valuenow={determinate ? Math.round(percent) : undefined}
      data-indeterminate={determinate ? undefined : 'true'}
      className={cn('trp-meter', `is-${size}`, tone !== 'action' && `is-${tone}`, className)}
    >
      <span
        className="trp-meter-fill"
        style={determinate ? { transform: `scaleX(${percent / 100})` } : undefined}
      />
    </div>
  );
}
