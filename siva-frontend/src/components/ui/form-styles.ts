import { cn } from '../../utils/cn';

/* Campos de formulário (Trama DS): 32 px de altura, raio 4 px, borda de 1 px e foco na cor de ação. */

export const fieldLabelStyles = 'mb-1 block text-sm font-medium text-ink-secondary';

export const fieldBaseStyles =
  'w-full rounded-sm border bg-paper px-2.5 text-base text-ink transition-colors duration-fast placeholder:text-ink-light focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-paper3 disabled:text-ink-tertiary read-only:bg-paper2';

/** `multiline`: área de texto, que cresce em altura; os demais campos têm 32 px. */
export const fieldStyles = (hasError: boolean, multiline = false): string =>
  cn(
    fieldBaseStyles,
    multiline ? 'py-1.5' : 'h-8',
    hasError
      ? 'border-danger-border focus:border-danger-text focus:ring-danger-bg'
      : 'border-line-strong focus:border-accent-border focus:ring-accent-subtle',
  );

export const fieldErrorStyles = 'mt-1 text-sm font-medium text-danger-text';

export const fieldHintStyles = 'mt-1 text-sm text-ink-tertiary';
