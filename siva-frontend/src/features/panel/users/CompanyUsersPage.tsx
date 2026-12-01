import { useState } from 'react';
import { RefreshCw, Users } from 'lucide-react';
import { AlertMessage } from '../../../components/ui/AlertMessage';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { DataTable } from '../../../components/ui/DataTable';
import { EmptyState } from '../../../components/ui/EmptyState';
import { Pagination } from '../../../components/ui/Pagination';
import { RecordChip } from '../../../components/ui/RecordChip';
import { RecordListHeader } from '../../../components/ui/RecordListHeader';
import { useAsyncData } from '../../../hooks/use-async-data';
import { userService } from '../../../services/users/user.service';
import { useAuthenticatedSession } from '../../auth/hooks/use-authenticated-session';
import { ESPECIALIDADE_LABELS, USER_TYPE_LABELS } from '../../auth/user-labels';
import { PanelTopbar } from '../layout/PanelTopbar';
import { usePanelLayout } from '../layout/panel-layout-context';

const PAGE_SIZE = 10;

/** Consulta da equipe; alterações de contas são exclusivas do administrador. */
export default function CompanyUsersPage() {
  const session = useAuthenticatedSession();
  const { openMenu } = usePanelLayout();
  const [page, setPage] = useState(1);
  const { data, isLoading, error, reload } = useAsyncData(
    () => {
      if (!session) return Promise.reject(new Error('Sessão expirada.'));
      return userService.list(session.token, {
        page,
        pageSize: PAGE_SIZE,
        empresaId: session.user.empresaId,
      });
    },
    `${session?.token ?? ''}:${page}`,
  );

  return (
    <>
      <PanelTopbar
        title="Equipe da empresa"
        description="Veja quem tem acesso à sua empresa, seu perfil e a situação da conta"
        onOpenMenu={openMenu}
        actions={
          <Button variant="secondary" onClick={reload} disabled={isLoading}>
            <RefreshCw className="size-4" aria-hidden="true" />
            Atualizar
          </Button>
        }
      />
      <div className="space-y-6 px-4 py-8 sm:px-6 lg:px-10">
        <AlertMessage tone="info">
          Para cadastrar, editar ou alterar o status de uma conta, solicite ao administrador do
          SIVA.
        </AlertMessage>
        {error ? (
          <AlertMessage tone="danger" title="Não foi possível carregar a equipe">
            {error}
          </AlertMessage>
        ) : null}
        <Card flat padding="none">
          <div>
            <RecordListHeader
              title="Equipe"
              count={isLoading ? undefined : data?.meta.total}
              icon={Users}
            />
          </div>

          <DataTable
            loading={isLoading}
            loadingLabel="Carregando usuários…"
            selectable
            rows={data?.items ?? []}
            rowKey={(user) => user.id}
            caption="Usuários da empresa"
            columns={[
              {
                key: 'nome',
                header: 'Usuário',
                render: (user) => (
                  <div className="min-w-0">
                    <RecordChip label={user.nome} />
                    <p className="mt-0.5 truncate text-sm font-normal text-ink-tertiary">
                      {user.email}
                    </p>
                  </div>
                ),
              },
              {
                key: 'tipo',
                header: 'Perfil',
                render: (user) => <Badge tone="neutral">{USER_TYPE_LABELS[user.tipo]}</Badge>,
              },
              {
                key: 'especialidade',
                header: 'Especialidade',
                render: (user) => (
                  <span className="font-normal text-ink-secondary">
                    {user.especialidade ? ESPECIALIDADE_LABELS[user.especialidade] : '—'}
                  </span>
                ),
              },
              {
                key: 'status',
                header: 'Status',
                render: (user) => (
                  <Badge tone={user.status === 'ATIVO' ? 'success' : 'neutral'} dot>
                    {user.status === 'ATIVO' ? 'Ativo' : 'Inativo'}
                  </Badge>
                ),
              },
            ]}
            empty={
              <EmptyState
                title="Nenhum usuário vinculado"
                description="As contas da sua empresa aparecerão aqui."
              />
            }
          />
          {data && !isLoading ? (
            <Pagination
              page={data.meta.page}
              totalPages={data.meta.totalPages}
              total={data.meta.total}
              pageSize={data.meta.pageSize}
              onPageChange={setPage}
            />
          ) : null}
        </Card>
      </div>
    </>
  );
}
