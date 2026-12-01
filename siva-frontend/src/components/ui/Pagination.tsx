import { cn } from '../../utils/cn';
import { Button } from './Button';

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  className?: string;
}

/** Rodapé da tabela (Trama DS): intervalo exibido à direita, com Anterior e Próxima. */
export function Pagination({
  page,
  totalPages,
  total,
  pageSize,
  onPageChange,
  className,
}: PaginationProps) {
  if (total === 0) return null;

  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  return (
    <div
      className={cn(
        'flex items-center justify-end gap-2 px-3 py-3',
        className,
      )}
    >
      <p className="mr-1 text-sm text-ink-tertiary" aria-live="polite">
        {first}–{last} de {total}
        <span className="sr-only">
          {' '}
          registro(s), página {page} de {Math.max(totalPages, 1)}
        </span>
      </p>

      <Button
        size="sm"
        variant="secondary"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        aria-label="Página anterior"
      >
        Anterior
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Próxima página"
      >
        Próxima
      </Button>
    </div>
  );
}
