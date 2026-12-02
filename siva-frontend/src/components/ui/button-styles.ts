import { cn } from '../../utils/cn';

/**
 * Botão do Trama DS. Altura de controle única de 32 px (`md`); `sm` (24 px) para linhas densas
 * e `lg` (40 px) só quando há motivo, como a chamada principal da página inicial.
 *
 * Uma única cor de ação: `primary` é a ação principal da tela. `danger` só para erro e ação
 * destrutiva. `outline` e `secondary` são o mesmo estilo (mantidos por compatibilidade).
 */
export type ButtonVariant = 'primary' | 'ink' | 'secondary' | 'ghost' | 'danger' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
  'inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-sm border font-medium transition-colors duration-fast disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40';

const SECONDARY =
  'border-line-strong bg-paper text-ink-secondary not-disabled:hover:bg-hover not-disabled:hover:text-ink';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-accent text-on-accent not-disabled:hover:bg-accent-hover',
  /* Preenchido na cor do texto (preto no claro, claro no escuro): ação principal das telas de entrada. */
  ink: 'border-transparent bg-ink text-ink-inverted not-disabled:hover:opacity-90',
  secondary: SECONDARY,
  outline: SECONDARY,
  ghost:
    'border-transparent bg-transparent text-ink-secondary not-disabled:hover:bg-hover not-disabled:hover:text-ink',
  danger:
    'border-danger-border bg-paper text-danger-text not-disabled:hover:bg-danger-bg',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-6 px-2 text-sm',
  md: 'h-8 px-3 text-base',
  lg: 'h-10 px-5 text-lg',
};

export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}
