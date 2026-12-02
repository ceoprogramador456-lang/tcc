import { Users } from 'lucide-react';

import { AppSidebar } from '../../../components/shell/AppSidebar';
import type { NavEntry, NavSection } from '../../../components/shell/navigation';
import { ADMIN_NAV_ITEMS } from '../../admin/layout/admin-navigation';
import { useAuth } from '../../auth/hooks/use-auth';
import { usePanelScope } from '../hooks/use-panel-scope';
import { PANEL_NAV_ITEMS } from './panel-navigation';

interface PanelSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const TEAM_ITEM: NavEntry = {
  to: '/painel/usuarios',
  label: 'Equipe',
  description: 'Contas vinculadas à sua empresa',
  icon: Users,
};

export function PanelSidebar({ isOpen, onClose }: PanelSidebarProps) {
  const { user } = useAuth();
  const { empresaId } = usePanelScope();

  /**
   * Só o ADMIN transita entre a área operacional e a administrativa — sem este grupo, entrar em
   * "Painel operacional" remove Dashboard/Empresas/Usuários do menu e não há como voltar. O item
   * "Painel operacional" é omitido do grupo porque a rota /painel já é o item raiz do menu acima
   * (evita dois itens ativos para a mesma rota). As rotas administrativas continuam protegidas
   * por <RequireAdmin>; GESTOR e TÉCNICO nunca veem este grupo.
   */
  const adminItems =
    user?.tipo === 'ADMIN' ? ADMIN_NAV_ITEMS.filter((item) => item.to !== '/painel') : [];

  const sections: NavSection[] = [
    {
      id: 'operacao',
      items: user?.tipo === 'GESTOR' ? [...PANEL_NAV_ITEMS, TEAM_ITEM] : PANEL_NAV_ITEMS,
    },
  ];
  if (adminItems.length > 0) {
    sections.push({ id: 'admin', label: 'Área administrativa', items: adminItems });
  }

  return (
    <AppSidebar
      isOpen={isOpen}
      onClose={onClose}
      navLabel="Navegação do painel operacional"
      settingsTo={empresaId !== null ? `/painel/configuracoes?empresaId=${empresaId}` : '/painel/configuracoes'}
      sections={sections}
      /* Mantém a empresa selecionada ao navegar pela área operacional. */
      resolveTo={(item) =>
        item.to.startsWith('/painel') && empresaId !== null
          ? `${item.to}?empresaId=${empresaId}`
          : item.to
      }
    />
  );
}
