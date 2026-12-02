import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

import { AppTopbar } from '../../../components/shell/AppTopbar';
import { sectionNumber } from '../../../components/shell/section-number';
import { ADMIN_NAV_ITEMS } from './admin-navigation';

interface AdminTopbarProps {
  title: string;
  description?: ReactNode;
  onOpenMenu: () => void;
  actions?: ReactNode;
  headline?: ReactNode;
  cinematic?: boolean;
  children?: ReactNode;
}

export function AdminTopbar({
  title,
  description,
  onOpenMenu,
  actions,
  headline,
  cinematic,
  children,
}: AdminTopbarProps) {
  const { pathname } = useLocation();

  return (
    <AppTopbar
      title={title}
      description={description}
      onOpenMenu={onOpenMenu}
      area="Administração"
      section={sectionNumber(pathname, ADMIN_NAV_ITEMS)}
      headline={headline}
      cinematic={cinematic}
      actions={actions}
    >
      {children}
    </AppTopbar>
  );
}
