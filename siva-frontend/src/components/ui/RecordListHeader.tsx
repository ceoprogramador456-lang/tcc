import { ChevronDown, Search, Table2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { cn } from '../../utils/cn';
import { Button } from './Button';
import { fieldBaseStyles } from './form-styles';

interface RecordListHeaderProps {
  title: string;
  /** Total de registros da lista (da API), exibido ao lado do título. */
  count?: number;
  icon?: LucideIcon;
  /** Controles à direita (ações da lista). */
  children?: ReactNode;
  /**
   * Busca por digitação. Com `search` ou `filters`, o título vira um botão com seta que abre o
   * painel de busca e filtros.
   */
  search?: {
    value: string;
    onChange: (value: string) => void;
    /** Nome acessível do campo, p.ex. "Buscar sensor". */
    label: string;
    placeholder?: string;
  };
  /** Filtros exibidos no painel (use controles com rótulo visível). */
  filters?: ReactNode;
  /** Quantos filtros e buscas estão ativos: aparece como um número ao lado da seta. */
  activeCount?: number;
  /** Limpa busca e filtros; o botão só aparece com `activeCount` maior que zero. */
  onClear?: () => void;
}

/**
 * Cabeçalho da lista: nome da visão em caixa alta, total de registros em algarismos e controles à
 * direita, alinhado à margem da página.
 * Com busca e filtros, o título tem uma seta que abre um painel: ao abrir, o campo de busca já
 * recebe o foco, então basta digitar.
 */
export function RecordListHeader({
  title,
  count,
  icon: Icon = Table2,
  children,
  search,
  filters,
  activeCount = 0,
  onClear,
}: RecordListHeaderProps) {
  const hasMenu = Boolean(search || filters);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent): void => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const heading = (
    <>
      <Icon className="size-3.5 shrink-0 text-ink-tertiary" aria-hidden="true" />
      <span className="trp-caps truncate text-ink-secondary">{title}</span>
      {count !== undefined ? (
        <span className="font-mono text-sm tabular-nums text-ink">{String(count).padStart(2, '0')}</span>
      ) : null}
    </>
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
      <div ref={rootRef} className="relative min-w-0">
        <h2 className="text-base font-medium text-ink">
          {hasMenu ? (
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls={open ? panelId : undefined}
              aria-label={`${title}: busca e filtros`}
              onClick={() => setOpen((current) => !current)}
              className="-mx-1.5 flex min-w-0 items-center gap-2 rounded-sm px-1.5 py-0.5 transition-colors duration-fast hover:bg-hover"
            >
              {heading}
              {activeCount > 0 ? (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-xs font-medium text-on-accent">
                  {activeCount}
                </span>
              ) : null}
              <ChevronDown
                className={cn(
                  'size-4 shrink-0 text-ink-tertiary transition-transform duration-fast',
                  open && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>
          ) : (
            <span className="flex min-w-0 items-center gap-2">{heading}</span>
          )}
        </h2>

        {open ? (
          <div
            id={panelId}
            role="group"
            aria-label="Busca e filtros"
            className="absolute left-0 top-full z-30 mt-1.5 w-[min(calc(100vw-2rem),40rem)] trp-glass-float rounded-lg p-3"
          >
            {search ? (
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-light"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  autoFocus
                  value={search.value}
                  onChange={(event) => search.onChange(event.target.value)}
                  placeholder={search.placeholder ?? 'Digite para buscar'}
                  aria-label={search.label}
                  className={cn(
                    fieldBaseStyles,
                    'h-8 border-line-strong pl-8 focus:border-accent-border focus:ring-accent-subtle',
                  )}
                />
              </div>
            ) : null}

            {filters ? (
              <div className={cn('grid gap-3 sm:grid-cols-2', search && 'mt-3')}>{filters}</div>
            ) : null}

            {activeCount > 0 && onClear ? (
              <div className="mt-3 flex justify-end">
                <Button variant="secondary" size="sm" onClick={onClear}>
                  Limpar filtros
                </Button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {children ? <div className="flex flex-wrap items-center gap-2">{children}</div> : null}
    </div>
  );
}
