import { Inbox } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  /** Ação opcional (no máximo um botão principal por tela). */
  action?: React.ReactNode;
}

export function EmptyState({ title, description, icon: Icon = Inbox, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
      <span className="flex size-8 items-center justify-center rounded-md bg-paper3 text-ink-tertiary">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <p className="mt-3 text-base font-medium text-ink">{title}</p>
      {description ? <p className="mt-1 max-w-md text-base text-ink-tertiary">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
