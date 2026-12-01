import { AppTopbar } from '../../../components/shell/AppTopbar';

interface AdminTopbarProps {
  title: string;
  description?: string;
  onOpenMenu: () => void;
  actions?: React.ReactNode;
}

export function AdminTopbar({ title, description, onOpenMenu, actions }: AdminTopbarProps) {
  return (
    <AppTopbar
      title={title}
      description={description}
      onOpenMenu={onOpenMenu}
      actions={actions}
    />
  );
}
