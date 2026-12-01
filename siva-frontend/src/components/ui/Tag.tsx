import type { ReactNode } from 'react';

import { cn } from '../../utils/cn';

export type TagColor =
  | 'green'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'blue'
  | 'gray'
  | 'turquoise'
  | 'purple';

interface TagProps {
  children: ReactNode;
  color?: TagColor;
  /** Ponto de estado antes do texto. */
  dot?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

/* Cor semântica = fundo + texto do mesmo tom, escolhida pelo significado. */
const COLORS: Record<TagColor, string> = {
  green: 'bg-tag-green-bg text-tag-green-text',
  red: 'bg-tag-red-bg text-tag-red-text',
  orange: 'bg-tag-orange-bg text-tag-orange-text',
  yellow: 'bg-tag-yellow-bg text-tag-yellow-text',
  blue: 'bg-tag-blue-bg text-tag-blue-text',
  gray: 'bg-tag-gray-bg text-tag-gray-text',
  turquoise: 'bg-tag-turquoise-bg text-tag-turquoise-text',
  purple: 'bg-tag-purple-bg text-tag-purple-text',
};

export function Tag({ children, color = 'gray', dot = false, size = 'md', className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center gap-1.5 overflow-hidden rounded-sm font-medium',
        size === 'sm' ? 'h-[18px] px-1.5 text-xs' : 'h-5 px-2 text-sm',
        COLORS[color],
        className,
      )}
    >
      {dot ? <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" /> : null}
      <span className="truncate">{children}</span>
    </span>
  );
}
