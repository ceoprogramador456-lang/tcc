import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Pencil, Plus, RefreshCw, Trash2, UserCheck, Users, UserX } from 'lucide-react';

import { AlertMessage } from '../../../components/ui/AlertMessage';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { ConfirmDialog } from '../../../components/ui/ConfirmDialog';
import { DataTable } from '../../../components/ui/DataTable';
import type { DataTableColumn } from '../../../components/ui/DataTable';
import { EmptyState } from '../../../components/ui/EmptyState';
import { fieldLabelStyles } from '../../../components/ui/form-styles';
import { IconButton } from '../../../components/ui/IconButton';
import { NativeSelect } from '../../../components/ui/NativeSelect';
import { Pagination } from '../../../components/ui/Pagination';
import { RecordChip } from '../../../components/ui/RecordChip';
import { RecordListHeader } from '../../../components/ui/RecordListHeader';
import { useAsyncData } from '../../../hooks/use-async-data';
import { companyService } from '../../../services/companies/company.service';
import { userService } from '../../../services/users/user.service';
import type { Company } from '../../../types/company';
import type { PublicUser, StatusUsuario, UserType } from '../../../types/user';
import { useAuthenticatedSession } from '../../auth/hooks/use-authenticated-session';
import { ESPECIALIDADE_LABELS, USER_TYPE_LABELS } from '../../auth/user-labels';
import { AdminTopbar } from '../layout/AdminTopbar';
import { useAdminLayout } from '../layout/admin-layout-context';
import { UserFormDialog } from './components/UserFormDialog';
import { toCreatePayload, toUpdatePayload } from './user-form-rules';
import type { UserFormValues } from './user-form-rules';

const PAGE_SIZE = 10;

export default function UsersPage() {
  const { openMenu } = useAdminLayout();
  const session = useAuthenticatedSession();

  const [page, setPage] = useState(1);
  const [filterTipo, setFilterTipo] = useState<UserType | ''>('');
  const [filterStatus, setFilterStatus] = useState<StatusUsuario | ''>('');
  const [searchParams, setSearchParams] = useSearchParams();
  const filterEmpresaId = searchParams.get('empresaId') ?? '';
  const setFilterEmpresaId = (value: string): void => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set('empresaId', value);
        else next.delete('empresaId');
        return next;
      },
      { replace: true },
    );
  };

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<PublicUser | null>(null);
  const [userToDelete, setUserToDelete] = useState<PublicUser | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const { data: companies } = useAsyncData(() => {
    if (!session) return Promise.reject(new Error('Sessão expirada.'));
    return companyService.list(session.token, { page: 1, pageSize: 100 });
  }, session?.token);

  const { data, isLoading, error, reload } = useAsyncData(
    () => {
      if (!session) return Promise.reject(new Error('Sessão expirada.'));
      return userService.list(session.token, {
        page,
        pageSize: PAGE_SIZE,
        tipo: filterTipo || null,
        status: filterStatus || null,
        empresaId: filterEmpresaId ? Number(filterEmpresaId) : null,
      });
    },
    `${session?.token ?? ''}:${page}:${filterTipo}:${filterStatus}:${filterEmpresaId}`,
  );

  if (!session) return null;

  const companyNameById = new Map<number, string>(
    (companies?.items ?? []).map((company: Company) => [company.id, company.nome]),
  );

  const handleSubmit = async (values: UserFormValues): Promise<void> => {
    if (editing) {
      await userService.update(session.token, editing.id, toUpdatePayload(values));
      setActionSuccess(`Usuário "${values.nome.trim()}" atualizado.`);
    } else {
      await userService.create(session.token, toCreatePayload(values));
      setActionSuccess(`Usuário "${values.nome.trim()}" cadastrado.`);
    }
    setIsFormOpen(false);
    reload();
  };

  const handleToggleStatus = async (user: PublicUser): Promise<void> => {
    const nextStatus: StatusUsuario = user.status === 'ATIVO' ? 'INATIVO' : 'ATIVO';
    setActionError(null);
    try {
      await userService.setStatus(session.token, user.id, { status: nextStatus });
      setActionSuccess(
        `Usuário "${user.nome}" ${nextStatus === 'ATIVO' ? 'ativado' : 'inativado'}.`,
      );
      reload();
    } catch (toggleError: unknown) {
      setActionError(
        toggleError instanceof Error ? toggleError.message : 'Não foi possível alterar o status.',
      );
    }
  };

  const handleDelete = async (): Promise<void> => {
    if (!userToDelete) return;

    setIsDeleting(true);
    setActionError(null);
    try {
      await userService.remove(session.token, userToDelete.id);
      setActionSuccess(`Usuário "${userToDelete.nome}" excluído.`);
      setUserToDelete(null);
      if (data?.items.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (deleteError: unknown) {
      setActionError(
        deleteError instanceof Error ? deleteError.message : 'Não foi possível excluir o usuário.',
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const columns: DataTableColumn<PublicUser>[] = [
    {
      key: 'nome',
      header: 'Usuário',
      render: (user) => (
        <div className="min-w-0">
          <RecordChip label={user.nome} />
          <p className="mt-0.5 truncate text-sm font-normal text-ink-tertiary">{user.email}</p>
        </div>
      ),
    },
    {
      key: 'perfil',
      header: 'Perfil',
      render: (user) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone="neutral">{USER_TYPE_LABELS[user.tipo]}</Badge>
          {user.tipo === 'TECNICO' && user.especialidade ? (
            <Badge tone="info">{ESPECIALIDADE_LABELS[user.especialidade]}</Badge>
          ) : null}
        </div>
      ),
    },
    {
      key: 'empresa',
      header: 'Empresa',
      render: (user) =>
        user.empresaId === null ? (
          <span className="text-ink-tertiary">Acesso global</span>
        ) : (
          <span className="font-normal text-ink-secondary">
            {companyNameById.get(user.empresaId) ?? `ID ${user.empresaId}`}
          </span>
        ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (user) =>
        user.status === 'ATIVO' ? (
          <Badge tone="success" dot>
            Ativo
          </Badge>
        ) : (
          <Badge tone="neutral" dot>
            Inativo
          </Badge>
        ),
    },
    {
      key: 'acoes',
      header: 'Ações',
      align: 'right',
      render: (user) => (
        <div className="flex items-center justify-end gap-1">
          <IconButton
            aria-label={user.status === 'ATIVO' ? `Inativar ${user.nome}` : `Ativar ${user.nome}`}
            title={user.status === 'ATIVO' ? 'Inativar' : 'Ativar'}
            onClick={() => void handleToggleStatus(user)}
          >
            {user.status === 'ATIVO' ? (
              <UserX className="size-4" aria-hidden="true" />
            ) : (
              <UserCheck className="size-4" aria-hidden="true" />
            )}
          </IconButton>
          <IconButton
            aria-label={`Editar ${user.nome}`}
            title="Editar"
            onClick={() => {
              setEditing(user);
              setActionError(null);
              setIsFormOpen(true);
            }}
          >
            <Pencil className="size-4" aria-hidden="true" />
          </IconButton>
          <IconButton
            tone="danger"
            aria-label={`Excluir ${user.nome}`}
            title="Excluir"
            onClick={() => setUserToDelete(user)}
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </IconButton>
        </div>
      ),
    },
  ];

  const hasFilters = filterTipo !== '' || filterStatus !== '' || filterEmpresaId !== '';

  return (
    <>
      <AdminTopbar
        title="Usuários e acessos"
        description="Gerencie quem entra no SIVA, sua empresa e suas permissões"
        onOpenMenu={openMenu}
        actions={
          <>
            <Button variant="secondary" onClick={reload} loading={isLoading}>
              <RefreshCw className="size-4" aria-hidden="true" />
              Atualizar
            </Button>
            <Button
              onClick={() => {
                setEditing(null);
                setActionError(null);
                setIsFormOpen(true);
              }}
            >
              <Plus className="size-4" aria-hidden="true" />
              Novo usuário
            </Button>
          </>
        }
      />

      <div className="space-y-6 px-4 py-8 sm:px-6 lg:px-10">
        {actionError ? <AlertMessage tone="danger">{actionError}</AlertMessage> : null}
        {actionSuccess ? <AlertMessage tone="success">{actionSuccess}</AlertMessage> : null}
        {error ? (
          <AlertMessage tone="danger" title="Não foi possível carregar os usuários">
            {error}
          </AlertMessage>
        ) : null}

        <Card flat padding="none">
          <div>
            <RecordListHeader
              title="Todos os usuários"
              count={isLoading ? undefined : data?.meta.total}
              icon={Users}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3 px-3 pb-3">
            <label className="flex w-full flex-col sm:w-56">
              <span className={fieldLabelStyles}>Empresa</span>
              <NativeSelect
                name="filtroEmpresa"
                value={filterEmpresaId}
                onChange={(event) => {
                  setFilterEmpresaId(event.target.value);
                  setPage(1);
                }}
              >
                <option value="">Todas as empresas</option>
                {(companies?.items ?? []).map((company) => (
                  <option key={company.id} value={String(company.id)}>
                    {company.nome}
                  </option>
                ))}
              </NativeSelect>
            </label>

            <label className="flex w-full flex-col sm:w-48">
              <span className={fieldLabelStyles}>Perfil</span>
              <NativeSelect
                name="filtroTipo"
                value={filterTipo}
                onChange={(event) => {
                  setFilterTipo(event.target.value as UserType | '');
                  setPage(1);
                }}
              >
                <option value="">Todos os perfis</option>
                <option value="ADMIN">Administrador</option>
                <option value="GESTOR">Gestor</option>
                <option value="TECNICO">Técnico</option>
              </NativeSelect>
            </label>

            <label className="flex w-full flex-col sm:w-44">
              <span className={fieldLabelStyles}>Status</span>
              <NativeSelect
                name="filtroStatus"
                value={filterStatus}
                onChange={(event) => {
                  setFilterStatus(event.target.value as StatusUsuario | '');
                  setPage(1);
                }}
              >
                <option value="">Todos os status</option>
                <option value="ATIVO">Ativo</option>
                <option value="INATIVO">Inativo</option>
              </NativeSelect>
            </label>

            <Button
              variant="secondary"
              disabled={!hasFilters}
              onClick={() => {
                setFilterTipo('');
                setFilterStatus('');
                setFilterEmpresaId('');
                setPage(1);
              }}
            >
              Limpar filtros
            </Button>
          </div>

          <DataTable
            loading={isLoading && !data}
            loadingLabel="Carregando usuários…"
            selectable
            columns={columns}
            rows={data?.items ?? []}
            rowKey={(user) => user.id}
            caption="Usuários cadastrados"
            empty={
              <EmptyState
                icon={UserCheck}
                title="Nenhum usuário encontrado"
                description={
                  hasFilters
                    ? 'Nenhum usuário corresponde aos filtros aplicados.'
                    : 'Cadastre o primeiro usuário para dar acesso ao sistema.'
                }
              />
            }
          />

          {data ? (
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

      <UserFormDialog
        open={isFormOpen}
        user={editing}
        companies={companies?.items ?? []}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={userToDelete !== null}
        title="Excluir usuário"
        description={`O usuário "${userToDelete?.nome ?? ''}" será removido permanentemente. Usuários com registros relacionados não podem ser excluídos — nesse caso, considere inativá-lo.`}
        confirmLabel="Excluir"
        isLoading={isDeleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setUserToDelete(null)}
      />
    </>
  );
}
