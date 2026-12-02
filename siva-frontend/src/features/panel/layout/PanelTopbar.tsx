import { Building2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

import { AppTopbar } from '../../../components/shell/AppTopbar';
import { sectionNumber } from '../../../components/shell/section-number';
import { NativeSelect } from '../../../components/ui/NativeSelect';
import { useAsyncData } from '../../../hooks/use-async-data';
import { companyService } from '../../../services/companies/company.service';
import { useAuth } from '../../auth/hooks/use-auth';
import { usePanelScope } from '../hooks/use-panel-scope';
import { PANEL_NAV_ITEMS } from './panel-navigation';

/* Mesma ordem da barra lateral: itens da operação e, para o gestor, a equipe. */
const PANEL_SECTIONS = [...PANEL_NAV_ITEMS, { to: '/painel/usuarios' }];

interface CompanyScopeSelectProps {
  className?: string;
}

/**
 * Seletor de empresa do painel.
 *
 * Só aparece para ADMIN (perfil sem empresa vinculada): os demais perfis
 * consultam sempre a própria empresa e o back-end ignora o parâmetro.
 */
export function CompanyScopeSelect({ className }: CompanyScopeSelectProps) {
  const { user, token } = useAuth();
  const { empresaId, setEmpresaId } = usePanelScope();
  const isAdmin = user?.tipo === 'ADMIN';

  const { data: companies } = useAsyncData(
    () => {
      if (!isAdmin || !token) return Promise.resolve(null);
      return companyService.list(token, { page: 1, pageSize: 100 });
    },
    `${token ?? ''}:${isAdmin}`,
  );

  if (!isAdmin) return null;

  return (
    <label className={className}>
      <span className="sr-only">Empresa</span>
      <NativeSelect
        leadingIcon={Building2}
        value={empresaId === null ? '' : String(empresaId)}
        onChange={(event) =>
          setEmpresaId(event.target.value === '' ? null : Number(event.target.value))
        }
      >
        <option value="">Todas as empresas</option>
        {(companies?.items ?? []).map((company) => (
          <option key={company.id} value={String(company.id)}>
            {company.nome}
          </option>
        ))}
      </NativeSelect>
    </label>
  );
}

interface PanelTopbarProps {
  title: string;
  description?: ReactNode;
  onOpenMenu: () => void;
  actions?: ReactNode;
  showScopeSelector?: boolean;
  headline?: ReactNode;
  cinematic?: boolean;
  children?: ReactNode;
}

export function PanelTopbar({
  title,
  description,
  onOpenMenu,
  actions,
  showScopeSelector = false,
  headline,
  cinematic,
  children,
}: PanelTopbarProps) {
  const { pathname } = useLocation();

  return (
    <AppTopbar
      title={title}
      description={description}
      onOpenMenu={onOpenMenu}
      area="Painel operacional"
      section={sectionNumber(pathname, PANEL_SECTIONS)}
      headline={headline}
      cinematic={cinematic}
      leading={showScopeSelector ? <CompanyScopeSelect className="w-44 sm:w-56" /> : null}
      actions={actions}
    >
      {children}
    </AppTopbar>
  );
}
