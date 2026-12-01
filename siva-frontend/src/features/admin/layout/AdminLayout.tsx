import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';

import { AppShell } from '../../../components/shell/AppShell';
import { AdminSidebar } from './AdminSidebar';
import type { AdminOutletContext } from './admin-layout-context';

export function AdminLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openMenu = useCallback(() => setIsMenuOpen(true), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <AppShell sidebar={<AdminSidebar isOpen={isMenuOpen} onClose={closeMenu} />}>
      <Outlet context={{ openMenu } satisfies AdminOutletContext} />
    </AppShell>
  );
}
