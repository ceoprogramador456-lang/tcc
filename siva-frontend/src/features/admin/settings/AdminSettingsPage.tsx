import { SettingsContent } from '../../settings/SettingsContent';
import { AdminTopbar } from '../layout/AdminTopbar';
import { useAdminLayout } from '../layout/admin-layout-context';

export default function AdminSettingsPage() {
  const { openMenu } = useAdminLayout();

  return (
    <>
      <AdminTopbar
        title="Configurações do sistema"
        description="Aparência, dados da sua conta e sessão"
        onOpenMenu={openMenu}
      />
      <SettingsContent />
    </>
  );
}
