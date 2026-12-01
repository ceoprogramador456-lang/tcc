import { useState } from 'react';
import type { ReactNode } from 'react';

import { cn } from '../../utils/cn';
import { Skeleton } from './Skeleton';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

type RowKey = string | number;

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => RowKey;
  empty?: ReactNode;
  caption?: string;
  /** Coluna de caixas de seleção à esquerda, com "selecionar tudo" no cabeçalho. */
  selectable?: boolean;
  /** Carregando: mantém a tabela no lugar (mesmo cabeçalho, mesmas colunas) e troca as linhas por esqueleto. */
  loading?: boolean;
  /** Texto lido por leitores de tela durante o carregamento. */
  loadingLabel?: string;
  /** Quantidade de linhas de esqueleto. */
  loadingRows?: number;
}

/* Larguras fixas (sem aleatoriedade) para o esqueleto não piscar diferente a cada render. */
const SKELETON_WIDTHS = ['w-3/4', 'w-1/2', 'w-2/3', 'w-5/12', 'w-3/5', 'w-1/3'] as const;

const ALIGN: Record<NonNullable<DataTableColumn<unknown>['align']>, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const CHECKBOX = 'size-4 cursor-pointer rounded-xs border-line-strong accent-accent';

/* Primeira e última coluna encostam na margem da página, alinhadas ao título. */
const EDGE = 'first:pl-0 last:pr-0';

/**
 * Tabela de registros na linguagem da página inicial: fios horizontais de 1 px, cabeçalho em caixa
 * alta com espaçamento largo, linhas altas e texto alinhado à margem da página. A linha ganha
 * realce ao passar o ponteiro. Com `selectable`, mostra caixas de seleção e a contagem marcada.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  empty,
  caption,
  selectable = false,
  loading = false,
  loadingLabel = 'Carregando…',
  loadingRows = 5,
}: DataTableProps<T>) {
  const [selected, setSelected] = useState<ReadonlySet<RowKey>>(new Set());

  if (!loading && rows.length === 0 && empty) {
    return <>{empty}</>;
  }

  /* Só conta o que está na página atual: ao trocar de página, as marcas antigas deixam de valer. */
  const keys = rows.map(rowKey);
  const selectedCount = keys.filter((key) => selected.has(key)).length;
  const allSelected = keys.length > 0 && selectedCount === keys.length;

  const toggleAll = (): void => setSelected(allSelected ? new Set() : new Set(keys));

  const toggleRow = (key: RowKey): void => {
    const next = new Set(selected);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setSelected(next);
  };

  return (
    <div>
      {selectable && selectedCount > 0 ? (
        <div
          className="flex items-center gap-3 border-t border-line bg-accent-subtle px-3 py-2 text-sm text-ink-secondary"
          role="status"
        >
          <span>
            {selectedCount} {selectedCount === 1 ? 'selecionado' : 'selecionados'}
          </span>
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            className="rounded-sm font-medium text-accent-text hover:underline"
          >
            Limpar seleção
          </button>
        </div>
      ) : null}

      <div className="overflow-x-auto" aria-busy={loading || undefined}>
        {loading ? (
          <p role="status" className="sr-only">
            {loadingLabel}
          </p>
        ) : null}
        <table className="w-full min-w-[640px] border-collapse text-base">
          {caption ? <caption className="sr-only">{caption}</caption> : null}

          <thead>
            <tr className="border-y border-line">
              {selectable ? (
                <th scope="col" className={cn('h-11 w-10 px-3', EDGE)}>
                  <input
                    type="checkbox"
                    className={CHECKBOX}
                    checked={allSelected}
                    disabled={loading}
                    onChange={toggleAll}
                    aria-label="Selecionar todas as linhas da página"
                  />
                </th>
              ) : null}
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'trp-caps h-11 whitespace-nowrap px-3 text-ink-tertiary',
                    EDGE,
                    ALIGN[column.align ?? 'left'],
                    column.className,
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading
              ? Array.from({ length: loadingRows }, (_, row) => (
                  <tr key={row} aria-hidden="true" className="h-14 border-b border-line">
                    {selectable ? (
                      <td className={cn('w-10 px-3 py-2 align-middle', EDGE)}>
                        <Skeleton className="size-4 rounded-xs" />
                      </td>
                    ) : null}
                    {columns.map((column, col) => (
                      <td key={column.key} className={cn('px-3 py-2 align-middle', EDGE)}>
                        {col === 0 ? (
                          <Skeleton variant="block" className={cn('h-6', SKELETON_WIDTHS[row % 3])} />
                        ) : column.align === 'right' ? (
                          <Skeleton className="ml-auto w-12" />
                        ) : (
                          <Skeleton className={SKELETON_WIDTHS[(row + col) % SKELETON_WIDTHS.length]} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              : null}
            {(loading ? [] : rows).map((row) => {
              const key = rowKey(row);
              const isSelected = selected.has(key);
              return (
                <tr
                  key={key}
                  aria-selected={selectable ? isSelected : undefined}
                  className={cn(
                    'h-14 border-b border-line transition-colors duration-fast hover:bg-hover',
                    isSelected && 'bg-accent-subtle hover:bg-accent-subtle',
                  )}
                >
                  {selectable ? (
                    <td className={cn('w-10 px-3 py-2 align-middle', EDGE)}>
                      <input
                        type="checkbox"
                        className={CHECKBOX}
                        checked={isSelected}
                        onChange={() => toggleRow(key)}
                        aria-label="Selecionar linha"
                      />
                    </td>
                  ) : null}
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        'px-3 py-2 align-middle font-medium text-ink',
                        EDGE,
                        ALIGN[column.align ?? 'left'],
                        column.className,
                      )}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
