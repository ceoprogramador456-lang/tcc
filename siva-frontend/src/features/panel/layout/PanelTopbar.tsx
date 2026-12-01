import { Building2 } from 'lucide-react';

import { AppTopbar } from '../../../components/shell/AppTopbar';
import { NativeSelect } from '../../../components/ui/NativeSelect';
import { useAsyncData } from '../../../hooks/use-async-data';
import { companyService } from '../../../services/companies/company.service';
import { useAuth } from '../../auth/hooks/use-auth';
import { usePanelScope } from '../hooks/use-panel-scope';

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
  description?: string;
  onOpenMenu: () => void;
  actions?: React.ReactNode;
  showScopeSelector?: boolean;
}

export function PanelTopbar({
  title,
  description,
  onOpenMenu,
  actions,
  showScopeSelector = false,
}: PanelTopbarProps) {
  return (
    <AppTopbar
      title={title}
      description={description}
      onOpenMenu={onOpenMenu}
      leading={showScopeSelector ? <CompanyScopeSelect className="w-56" /> : null}
      actions={actions}
    />
  );
}
