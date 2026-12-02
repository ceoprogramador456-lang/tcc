import type { ButtonHTMLAttributes } from 'react';

import { cn } from '../../utils/cn';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Obrigatório: botão só com ícone precisa de nome acessível. */
  'aria-label': string;
  size?: 'sm' | 'md';
  tone?: 'default' | 'danger';
  /** Estado pressionado (`aria-pressed`). */
  active?: boolean;
}

export function IconButton({
  active,
  children,
  className,
  size = 'md',
  tone = 'default',
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-sm transition-colors duration-fast disabled:cursor-not-allowed disabled:opacity-40',
        tone === 'danger'
          ? 'text-danger-text not-disabled:hover:bg-danger-bg'
          : 'text-ink-tertiary not-disabled:hover:bg-hover not-disabled:hover:text-ink',
        active && tone === 'default' && 'bg-hover text-ink',
        size === 'sm' ? 'size-6' : 'size-8',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
