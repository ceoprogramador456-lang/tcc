import { Building, Radio, RefreshCw, Users, Waypoints } from 'lucide-react';

import { AlertMessage } from '../../../components/ui/AlertMessage';
import { BentoGrid, BentoLink, BentoStat, BentoTile } from '../../../components/ui/Bento';
import { Button } from '../../../components/ui/Button';
import { Progress } from '../../../components/ui/Progress';
import { RollingNumber } from '../../../components/ui/RollingNumber';
import { useAsyncData } from '../../../hooks/use-async-data';
import { formatNumber } from '../../../utils/format';
import { dashboardService } from '../../../services/dashboard/dashboard.service';
import { useAuthenticatedSession } from '../../auth/hooks/use-authenticated-session';
import { AdminTopbar } from '../layout/AdminTopbar';
import { useAdminLayout } from '../layout/admin-layout-context';

const FUNCIONARIO_CARDS = [
  { key: 'gestores', label: 'Gestores' },
  { key: 'tecnicos', label: 'Técnicos' },
  { key: 'mecanicos', label: 'Mecânicos' },
  { key: 'eletricistas', label: 'Eletricistas' },
  { key: 'ativos', label: 'Usuários ativos' },
  { key: 'inativos', label: 'Usuários inativos' },
] as const;

export default function AdminDashboardPage() {
  const { openMenu } = useAdminLayout();
  const session = useAuthenticatedSession();

  const { data, isLoading, error, reload } = useAsyncData(() => {
    if (!session) return Promise.reject(new Error('Sessão expirada.'));
    return dashboardService.adminSummary(session.token);
  }, session?.token);

  if (!session) return null;

  const activePercent =
    data && data.funcionarios.total > 0
      ? Math.round((data.funcionarios.ativos / data.funcionarios.total) * 100)
      : 0;

  return (
    <>
      <AdminTopbar
        title="Administração"
        description="Gerencie empresas clientes e contas de acesso ao SIVA"
        onOpenMenu={openMenu}
        actions={
          <Button variant="secondary" onClick={reload} disabled={isLoading}>
            <RefreshCw
              className={isLoading ? 'size-3.5 animate-spin' : 'size-3.5'}
              aria-hidden="true"
            />
            Atualizar
          </Button>
        }
      />

      <div className="space-y-4 px-4 py-6 sm:px-6 lg:px-8">
        <section aria-label="Atalhos de administração">
          <BentoGrid>
            <BentoLink
              index={0}
              to="/admin/empresas"
              title="Empresas clientes"
              description="Cadastre empresas, consulte a equipe e abra o monitoramento de cada cliente."
            />
            <BentoLink
              index={1}
              to="/admin/usuarios"
              title="Usuários e acessos"
              description="Defina quem pode entrar, a empresa vinculada e as permissões de cada conta."
            />
          </BentoGrid>
        </section>

        {error ? (
          <AlertMessage tone="danger" title="Não foi possível carregar o resumo">
            {error}
          </AlertMessage>
        ) : null}

        {isLoading && !data ? (
          <BentoGrid>
            {[0, 1, 2, 3].map((index) => (
              <BentoTile key={index} index={index} loading>
                {null}
              </BentoTile>
            ))}
          </BentoGrid>
        ) : data ? (
          <BentoGrid>
            <BentoStat
              index={2}
              label="Empresas"
              icon={Building}
              value={formatNumber(data.nEmpresas)}
              note="Empresas cadastradas"
            />
            <BentoStat
              index={3}
              label="Funcionários"
              icon={Users}
              value={formatNumber(data.nFuncionarios)}
              note="Contas de acesso"
            />
            <BentoStat
              index={4}
              label="Sensores"
              icon={Radio}
              value={formatNumber(data.nSensores)}
              note="Pontos de medição"
            />
            <BentoStat
              index={5}
              label="Dispositivos"
              icon={Waypoints}
              value={formatNumber(data.nEsp32)}
              note="Dispositivos IoT"
            />

            <BentoTile
              title="Distribuição de funcionários"
              labelledBy="distribuicao-funcionarios"
              span={3}
              index={6}
            >
              <p className="-mt-1 text-base text-ink-tertiary">
                Distribuição dos perfis e situação das contas de acesso.
              </p>

              <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {FUNCIONARIO_CARDS.map((item) => (
                  <div key={item.key} className="rounded-md border border-line bg-paper px-3 py-2.5">
                    <dt className="text-sm text-ink-tertiary">{item.label}</dt>
                    <dd className="mt-0.5 text-2xl font-semibold text-ink">
                      <RollingNumber value={formatNumber(data.funcionarios[item.key])} />
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-sm text-ink-tertiary">
                  <span>Contas ativas</span>
                  <span>
                    {data.funcionarios.ativos} de {data.funcionarios.total}
                  </span>
                </div>
                <Progress label="Contas de acesso ativas" value={activePercent} tone="success" />
              </div>
            </BentoTile>

            <BentoTile title="Como ler estes números" labelledBy="como-ler" index={7}>
              <p className="text-base text-ink-secondary">
                Abra Empresas para organizar os clientes e consultar sua operação. Em Usuários e
                acessos, gerencie as contas e os perfis de cada empresa.
              </p>
              <p className="mt-2 text-sm text-ink-tertiary">
                Um usuário <strong className="font-medium text-ink-secondary">inativo</strong>{' '}
                continua vinculado ao histórico, mas não consegue entrar no sistema.
              </p>
            </BentoTile>
          </BentoGrid>
        ) : null}
      </div>
    </>
  );
}
