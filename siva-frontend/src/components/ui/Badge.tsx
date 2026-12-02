import type { ReactNode } from 'react';

import { Tag } from './Tag';
import type { TagColor } from './Tag';

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'brand';

/* O significado escolhe a cor: sucesso verde, atenção laranja, erro vermelho, informação azul. */
const TONE_COLORS: Record<BadgeTone, TagColor> = {
  neutral: 'gray',
  info: 'blue',
  success: 'green',
  warning: 'orange',
  danger: 'red',
  brand: 'blue',
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  /** Ponto de estado (use em situações, como online/offline). */
  dot?: boolean;
  className?: string;
}

export function Badge({ children, tone = 'neutral', dot = false, className }: BadgeProps) {
  return (
    <Tag color={TONE_COLORS[tone]} dot={dot} className={className}>
      {children}
    </Tag>
  );
}
