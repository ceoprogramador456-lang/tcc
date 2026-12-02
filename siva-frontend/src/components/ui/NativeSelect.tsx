import { ChevronDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { SelectHTMLAttributes } from 'react';

import { cn } from '../../utils/cn';
import { fieldStyles } from './form-styles';

interface NativeSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
  /** Ícone decorativo à esquerda (p.ex. o seletor de empresa). */
  leadingIcon?: LucideIcon;
  /** Classe do contêiner (largura, margem). */
  wrapperClassName?: string;
}

/**
 * `<select>` nativo com o visual dos campos do Trama DS. Mantém o teclado e o comportamento do
 * navegador (inclusive no celular); só a seta é desenhada aqui, com ícone, sem imagem inline.
 */
export function NativeSelect({
  hasError = false,
  leadingIcon: LeadingIcon,
  wrapperClassName,
  className,
  children,
  ...rest
}: NativeSelectProps) {
  return (
    <span className={cn('relative block', wrapperClassName)}>
      {LeadingIcon ? (
        <LeadingIcon
          className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-light"
          aria-hidden="true"
        />
      ) : null}
      <select
        aria-invalid={hasError ? true : undefined}
        className={cn(
          fieldStyles(hasError),
          'appearance-none pr-8',
          LeadingIcon ? 'pl-8' : undefined,
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-light"
        aria-hidden="true"
      />
    </span>
  );
}
