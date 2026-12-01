import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '../../utils/cn';

type CardPadding = 'none' | 'sm' | 'md';

interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Cabeçalho do cartão (não é o atributo `title` do HTML). */
  title?: ReactNode;
  subtitle?: ReactNode;
  /** Ações do cabeçalho, à direita. */
  action?: ReactNode;
  /** Rodapé separado por fio de 1 px (ações secundárias ou totais). */
  footer?: ReactNode;
  padding?: CardPadding;
  /** `section` (padrão) exige título para ter nome acessível. */
  as?: 'section' | 'div';
  /** Sem borda nem fundo: a lista fica direto sobre a página (visual minimalista de tabelas). */
  flat?: boolean;
}

const PADDING: Record<CardPadding, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
};

/**
 * Cartão do Trama DS: superfície `paper`, borda de 1 px, raio 8 px e sem sombra.
 * A profundidade vem do contraste entre degraus de superfície, não de sombra.
 */
export function Card({
  title,
  subtitle,
  action,
  footer,
  padding = 'md',
  as: Tag = 'section',
  flat = false,
  className,
  children,
  ...rest
}: CardProps) {
  const hasHeader = Boolean(title || subtitle || action);

  return (
    <Tag
      className={cn('min-w-0', !flat && 'rounded-md border border-line bg-paper', className)}
      {...rest}
    >
      {hasHeader ? (
        <header className="flex items-start justify-between gap-3 border-b border-line-light px-4 py-3">
          <div className="min-w-0">
            {title ? <h2 className="truncate text-base font-medium text-ink">{title}</h2> : null}
            {subtitle ? <p className="mt-0.5 text-sm text-ink-tertiary">{subtitle}</p> : null}
          </div>
          {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
        </header>
      ) : null}
      <div className={PADDING[padding]}>{children}</div>
      {footer ? (
        <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-line-light px-4 py-3">
          {footer}
        </footer>
      ) : null}
    </Tag>
  );
}
