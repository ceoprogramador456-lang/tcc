import { cn } from '../../utils/cn';

interface SkeletonProps {
  /** `line`: texto (12 px); `block`: bloco livre; `circle`: avatar ou ícone. */
  variant?: 'line' | 'block' | 'circle';
  /** Utilitário de largura/altura do Tailwind, p.ex. `w-1/2 h-6`. */
  className?: string;
}

/**
 * Bloco de carregamento (Trama DS). É o único movimento que se repete na interface.
 * Decorativo: quem carrega expõe `role="status"` e um rótulo.
 */
export function Skeleton({ variant = 'line', className }: SkeletonProps) {
  /* `cn` não resolve conflitos de utilitários: largura e altura padrão só entram se não vierem no className. */
  const hasWidth = /(^|\s)w-/.test(className ?? '');
  const hasHeight = /(^|\s)h-/.test(className ?? '');

  return (
    <span
      aria-hidden="true"
      className={cn(
        'trp-skel block shrink-0',
        variant === 'line' && ['rounded-sm', !hasHeight && 'h-3', !hasWidth && 'w-full'],
        variant === 'block' && ['rounded-md', !hasHeight && 'h-8', !hasWidth && 'w-full'],
        variant === 'circle' && 'size-8 rounded-full',
        className,
      )}
    />
  );
}

/* Larguras fixas (sem aleatoriedade): o esqueleto não pisca diferente a cada render. */
const LINE_WIDTHS = ['w-full', 'w-11/12', 'w-4/5', 'w-2/3'] as const;
const CELL_WIDTHS = ['w-2/5', 'w-3/5', 'w-1/3', 'w-1/2', 'w-2/5', 'w-1/4'] as const;

export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={index === lines - 1 && lines > 1 ? 'w-3/5' : LINE_WIDTHS[index % 2]}
        />
      ))}
    </div>
  );
}

/** Tabela: cabeçalho e linhas de 36 px, com a mesma grade da tabela real. */
export function SkeletonTable({
  rows = 5,
  columns = 4,
  className,
}: {
  rows?: number;
  columns?: number;
  className?: string;
}) {
  return (
    <div className={cn('min-w-0', className)}>
      <div className="flex gap-4 border-b border-line-light px-4 py-2.5">
        {Array.from({ length: columns }, (_, column) => (
          <Skeleton key={column} className="w-1/2 flex-1" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, row) => (
        <div
          key={row}
          className="flex h-11 items-center gap-4 border-b border-line-light px-4 last:border-b-0"
        >
          {Array.from({ length: columns }, (_, column) => (
            <div key={column} className="flex-1">
              <Skeleton className={CELL_WIDTHS[(row + column) % CELL_WIDTHS.length]} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Lista com ícone e duas linhas por item. */
export function SkeletonList({ items = 4, className }: { items?: number; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {Array.from({ length: items }, (_, index) => (
        <div key={index} className="flex items-center gap-3">
          <Skeleton variant="circle" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className={index % 2 ? 'w-1/2' : 'w-2/3'} />
            <Skeleton className={index % 2 ? 'w-3/4' : 'w-2/5'} />
          </div>
        </div>
      ))}
    </div>
  );
}
