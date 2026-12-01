import { cn } from '../../utils/cn';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

/** Título de seção (Trama DS): sobrerótulo em caixa baixa, título 32 px e descrição em texto secundário. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn('max-w-2xl', align === 'center' ? 'mx-auto text-center' : 'text-left', className)}
    >
      {eyebrow ? <p className="mb-3 text-sm font-medium text-accent-text">{eyebrow}</p> : null}

      <h2 className="text-3xl font-medium tracking-tight text-ink">{title}</h2>

      {description ? <p className="mt-4 text-lg text-ink-secondary">{description}</p> : null}
    </div>
  );
}
