import { SettingsContent } from '../../settings/SettingsContent';
import { PanelTopbar } from '../layout/PanelTopbar';
import { usePanelLayout } from '../layout/panel-layout-context';

export default function PanelSettingsPage() {
  const { openMenu } = usePanelLayout();

  return (
    <>
      <PanelTopbar
        title="Configurações do sistema"
        description="Aparência, dados da sua conta e sessão"
        onOpenMenu={openMenu}
      />
      <SettingsContent />
    </>
  );
}
