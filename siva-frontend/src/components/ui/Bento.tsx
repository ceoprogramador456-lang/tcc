import { ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { cn } from '../../utils/cn';
import { RollingNumber } from './RollingNumber';
import { Skeleton } from './Skeleton';

/*
  Bento (Trama DS): grade de cartões que segue a largura do painel, não a da tela (container
  queries em styles/bento.css): 4 colunas a partir de 880 px, 2 a partir de 640 px e 1 abaixo.
  Cada cartão diz quantas colunas (`span`) e linhas (`rows`) ocupa; a grade se acomoda sozinha.
  Os cartões entram um depois do outro (`index`); com movimento reduzido, sem animação.
*/

export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="trp-bento">
      <div className={cn('trp-bento-grid', className)}>{children}</div>
    </div>
  );
}

interface BentoTileProps {
  title?: ReactNode;
  icon?: LucideIcon;
  /** Link do cabeçalho ("Ver todos"). */
  to?: string;
  linkLabel?: string;
  action?: ReactNode;
  span?: 1 | 2 | 3 | 4;
  rows?: 1 | 2;
  /** Ordem de entrada: cada cartão aparece um pouco depois do anterior. */
  index?: number;
  /** Sem espaçamento interno (listas de borda a borda). */
  bare?: boolean;
  /** Cor de atenção na borda: `danger` (vermelho) ou `warn` (laranja). */
  tone?: 'danger' | 'warn';
  /** Esqueleto no lugar dos filhos. */
  loading?: boolean;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

export function BentoTile({
  title,
  icon: Icon,
  to,
  linkLabel = 'Abrir',
  action,
  span = 1,
  rows = 1,
  index = 0,
  bare = false,
  tone,
  loading = false,
  labelledBy,
  className,
  children,
}: BentoTileProps) {
  return (
    <section
      aria-labelledby={title ? labelledBy : undefined}
      aria-busy={loading || undefined}
      className={cn('trp-bento-tile', bare && 'is-bare', className)}
      data-span={span}
      data-rows={rows}
      data-tone={tone}
      style={{ '--i': index } as CSSProperties}
    >
      {title || action || to ? (
        <header className="trp-bento-head">
          {title ? (
            <h2 id={labelledBy}>
              {Icon ? <Icon aria-hidden="true" strokeWidth={1.8} /> : null}
              {title}
            </h2>
          ) : (
            <span />
          )}
          {action}
          {to ? (
            <Link className="trp-bento-link" to={to}>
              {linkLabel} <ArrowUpRight aria-hidden="true" />
            </Link>
          ) : null}
        </header>
      ) : null}
      {loading ? <BentoSkeleton /> : children}
    </section>
  );
}

/** Esqueleto no formato do conteúdo do cartão. */
function BentoSkeleton() {
  return (
    <div role="status" className="flex flex-col gap-3">
      <span className="sr-only">Carregando</span>
      <Skeleton className="w-3/5" />
      <Skeleton className="w-2/5" />
      <Skeleton className="w-1/2" />
    </div>
  );
}

export interface BentoStatProps {
  label: string;
  /** Texto já formatado. `null` mostra `emptyText` (indicador sem fonte de dados). */
  value: string | null;
  unit?: string;
  note?: ReactNode;
  icon?: LucideIcon;
  /** Valor com cor de significado: `danger`, `warn` ou `ok`. */
  tone?: 'danger' | 'warn' | 'ok';
  /** Abre outra tela. */
  to?: string;
  emptyText?: string;
  index?: number;
  testId?: string;
  span?: 1 | 2;
}

/** Indicador: rótulo, número que rola e nota. Hierarquia por tamanho e peso, não por cor. */
export function BentoStat({
  label,
  value,
  unit,
  note,
  icon: Icon,
  tone,
  to,
  emptyText = 'Sem dados disponíveis',
  index = 0,
  testId,
  span = 1,
}: BentoStatProps) {
  const className = cn('trp-bento-tile is-stat', to && 'is-action');
  const style = { '--i': index } as CSSProperties;

  const body = (
    <>
      <span className="trp-bento-stat-label">
        {Icon ? <Icon aria-hidden="true" strokeWidth={1.8} /> : null}
        {label}
      </span>
      {value === null ? (
        <span className="py-1 text-base text-ink-tertiary">{emptyText}</span>
      ) : (
        <span className={cn('trp-bento-stat-value', tone && `is-${tone}`)}>
          <RollingNumber value={value} />
          {unit ? <span className="trp-bento-stat-unit">{unit}</span> : null}
        </span>
      )}
      {note ? <span className="trp-bento-stat-note">{note}</span> : null}
    </>
  );

  if (to) {
    return (
      <Link className={className} style={style} to={to} data-span={span} data-testid={testId}>
        {body}
      </Link>
    );
  }

  return (
    <div className={className} style={style} data-span={span} data-testid={testId}>
      {body}
    </div>
  );
}

/** Cartão que é um atalho para outra tela: título, explicação curta e seta. */
export function BentoLink({
  to,
  title,
  description,
  span = 2,
  index = 0,
}: {
  to: string;
  title: string;
  description: string;
  span?: 1 | 2 | 3 | 4;
  index?: number;
}) {
  return (
    <Link
      to={to}
      className="trp-bento-tile is-action gap-1"
      data-span={span}
      style={{ '--i': index } as CSSProperties}
    >
      <span className="flex items-center justify-between gap-2 text-lg font-medium text-ink">
        {title}
        <ArrowUpRight className="size-4 shrink-0 text-ink-tertiary" aria-hidden="true" />
      </span>
      <span className="text-base text-ink-tertiary">{description}</span>
    </Link>
  );
}

/** Linha de lista dentro de um cartão: título, apoio embaixo e algo à direita. */
export function BentoRow({
  children,
  sub,
  end,
  to,
}: {
  children: ReactNode;
  sub?: ReactNode;
  end?: ReactNode;
  to?: string;
}) {
  const body = (
    <>
      <div className="trp-bento-row-main">
        <p className="trp-bento-row-title">{children}</p>
        {sub ? <p className="trp-bento-row-sub">{sub}</p> : null}
      </div>
      {end ? <div className="trp-bento-row-end">{end}</div> : null}
    </>
  );

  return (
    <li className="trp-bento-row">
      {to ? (
        <Link className="trp-bento-row-link" to={to}>
          {body}
        </Link>
      ) : (
        <div className="trp-bento-row-link">{body}</div>
      )}
    </li>
  );
}
