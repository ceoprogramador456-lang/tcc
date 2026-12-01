import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';

import { AppShell } from '../../../components/shell/AppShell';
import { PanelSidebar } from './PanelSidebar';
import type { PanelOutletContext } from './panel-layout-context';
import { usePanelScope } from '../hooks/use-panel-scope';

export function PanelLayout() {
  const { empresaId } = usePanelScope();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openMenu = useCallback(() => setIsMenuOpen(true), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <AppShell sidebar={<PanelSidebar isOpen={isMenuOpen} onClose={closeMenu} />}>
      <Outlet key={empresaId ?? 'todas'} context={{ openMenu } satisfies PanelOutletContext} />
    </AppShell>
  );
}
