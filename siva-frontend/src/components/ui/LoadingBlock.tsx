import { cn } from '../../utils/cn';
import { SkeletonList, SkeletonTable, SkeletonText } from './Skeleton';

interface LoadingBlockProps {
  /** Texto lido por leitores de tela. */
  label?: string;
  className?: string;
  /** Formato do esqueleto: `table` para tabelas, `list` para listas, `lines` para o resto. */
  variant?: 'lines' | 'table' | 'list';
  /** Altura mínima do bloco, para manter o layout estável durante o carregamento. */
  minHeight?: string;
}

/** Estado de carregamento: esqueleto no formato do conteúdo (no lugar de um spinner solto). */
export function LoadingBlock({
  label = 'Carregando…',
  className,
  variant = 'lines',
  minHeight,
}: LoadingBlockProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn('w-full', variant === 'lines' && 'px-6 py-8', variant === 'list' && 'p-5', className)}
      style={minHeight ? { minHeight } : undefined}
    >
      <span className="sr-only">{label}</span>
      {variant === 'table' ? <SkeletonTable /> : null}
      {variant === 'list' ? <SkeletonList /> : null}
      {variant === 'lines' ? <SkeletonText lines={4} className="mx-auto max-w-xl" /> : null}
    </div>
  );
}
