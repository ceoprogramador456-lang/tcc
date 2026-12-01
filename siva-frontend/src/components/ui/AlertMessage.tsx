import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { cn } from '../../utils/cn';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

/* Aviso e erro são anunciados na hora (alert); informação e sucesso, com educação (status). */
const TONES: Record<AlertTone, { wrapper: string; icon: LucideIcon; role: 'alert' | 'status' }> = {
  info: { wrapper: 'bg-tag-blue-bg text-tag-blue-text', icon: Info, role: 'status' },
  success: { wrapper: 'bg-tag-green-bg text-tag-green-text', icon: CircleCheck, role: 'status' },
  warning: { wrapper: 'bg-tag-orange-bg text-tag-orange-text', icon: TriangleAlert, role: 'alert' },
  danger: { wrapper: 'bg-tag-red-bg text-tag-red-text', icon: CircleAlert, role: 'alert' },
};

interface AlertMessageProps {
  tone?: AlertTone;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function AlertMessage({ tone = 'info', title, children, className }: AlertMessageProps) {
  const { wrapper, icon: Icon, role } = TONES[tone];

  return (
    <div role={role} className={cn('flex items-start gap-2 rounded-sm px-3 py-2.5 text-base', wrapper, className)}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        {title ? <p className="font-medium">{title}</p> : null}
        <div className={cn(title ? 'mt-0.5' : undefined, 'wrap-break-word')}>{children}</div>
      </div>
    </div>
  );
}
