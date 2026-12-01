import { AppSidebar } from '../../../components/shell/AppSidebar';
import { ADMIN_NAV_ITEMS } from './admin-navigation';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  return (
    <AppSidebar
      isOpen={isOpen}
      onClose={onClose}
      navLabel="Navegação do painel"
      settingsTo="/admin/configuracoes"
      sections={[{ id: 'admin', items: ADMIN_NAV_ITEMS }]}
    />
  );
}
