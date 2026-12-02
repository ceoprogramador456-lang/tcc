import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building, Eye, Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';

import { AlertMessage } from '../../../components/ui/AlertMessage';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { ConfirmDialog } from '../../../components/ui/ConfirmDialog';
import { DataTable } from '../../../components/ui/DataTable';
import type { DataTableColumn } from '../../../components/ui/DataTable';
import { EmptyState } from '../../../components/ui/EmptyState';
import { IconButton } from '../../../components/ui/IconButton';
import { Pagination } from '../../../components/ui/Pagination';
import { RecordChip } from '../../../components/ui/RecordChip';
import { RecordListHeader } from '../../../components/ui/RecordListHeader';
import { useAsyncData } from '../../../hooks/use-async-data';
import { companyService } from '../../../services/companies/company.service';
import type { Company, CreateCompanyPayload } from '../../../types/company';
import { formatDate } from '../../../utils/format';
import { useAuthenticatedSession } from '../../auth/hooks/use-authenticated-session';
import { AdminTopbar } from '../layout/AdminTopbar';
import { useAdminLayout } from '../layout/admin-layout-context';
import { CompanyFormDialog } from './components/CompanyFormDialog';

const PAGE_SIZE = 10;

const ICON_LINK_STYLES =
  'inline-flex size-8 shrink-0 items-center justify-center rounded-sm text-ink-tertiary transition-colors duration-fast hover:bg-hover hover:text-ink';

export default function CompaniesPage() {
  const { openMenu } = useAdminLayout();
  const session = useAuthenticatedSession();

  const [page, setPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<Company | null>(null);
  const [companyToDelete, setCompanyToDelete] = useState<Company | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const { data, isLoading, error, reload } = useAsyncData(
    () => {
      if (!session) return Promise.reject(new Error('Sessão expirada.'));
      return companyService.list(session.token, { page, pageSize: PAGE_SIZE });
    },
    `${session?.token ?? ''}:${page}`,
  );

  if (!session) return null;

  const handleOpenCreate = (): void => {
    setEditing(null);
    setActionError(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (company: Company): void => {
    setEditing(company);
    setActionError(null);
    setIsFormOpen(true);
  };

  const handleSubmit = async (payload: CreateCompanyPayload): Promise<void> => {
    if (editing) {
      await companyService.update(session.token, editing.id, payload);
      setActionSuccess(`Empresa "${payload.nome}" atualizada.`);
    } else {
      await companyService.create(session.token, payload);
      setActionSuccess(`Empresa "${payload.nome}" cadastrada.`);
    }
    setIsFormOpen(false);
    reload();
  };

  const handleDelete = async (): Promise<void> => {
    if (!companyToDelete) return;

    setIsDeleting(true);
    setActionError(null);
    try {
      await companyService.remove(session.token, companyToDelete.id);
      setActionSuccess(`Empresa "${companyToDelete.nome}" excluída.`);
      setCompanyToDelete(null);
      if (data?.items.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (deleteError: unknown) {
      setActionError(
        deleteError instanceof Error ? deleteError.message : 'Não foi possível excluir a empresa.',
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const columns: DataTableColumn<Company>[] = [
    {
      key: 'nome',
      header: 'Empresa',
      render: (company) => <RecordChip label={company.nome} />,
    },
    {
      key: 'cnpj',
      header: 'CNPJ',
      render: (company) => (
        <span className="font-mono text-sm font-normal text-ink-secondary">{company.cnpj ?? '—'}</span>
      ),
    },
    {
      key: 'criadoEm',
      header: 'Cadastrada em',
      render: (company) => (
        <span className="font-normal text-ink-tertiary">{formatDate(company.criadoEm)}</span>
      ),
    },
    {
      key: 'acoes',
      header: 'Ações',
      align: 'right',
      render: (company) => (
        <div className="flex items-center justify-end gap-1">
          <Link
            to={`/admin/empresas/${company.id}`}
            className={ICON_LINK_STYLES}
            aria-label={`Ver detalhes de ${company.nome}`}
            title="Ver detalhes"
          >
            <Eye className="size-4" aria-hidden="true" />
          </Link>
          <IconButton
            aria-label={`Editar ${company.nome}`}
            title="Editar"
            onClick={() => handleOpenEdit(company)}
          >
            <Pencil className="size-4" aria-hidden="true" />
          </IconButton>
          <IconButton
            tone="danger"
            aria-label={`Excluir ${company.nome}`}
            title="Excluir"
            onClick={() => setCompanyToDelete(company)}
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </IconButton>
        </div>
      ),
    },
  ];

  return (
    <>
      <AdminTopbar
        title="Empresas"
        description="Localize empresas clientes e organize seus dados e acessos"
        onOpenMenu={openMenu}
        actions={
          <>
            <Button variant="secondary" onClick={reload} loading={isLoading}>
              <RefreshCw className="size-4" aria-hidden="true" />
              Atualizar
            </Button>
            <Button onClick={handleOpenCreate}>
              <Plus className="size-4" aria-hidden="true" />
              Cadastrar empresa
            </Button>
          </>
        }
      />

      <div className="space-y-6 px-4 py-8 sm:px-6 lg:px-10">
        {actionError ? <AlertMessage tone="danger">{actionError}</AlertMessage> : null}
        {actionSuccess ? <AlertMessage tone="success">{actionSuccess}</AlertMessage> : null}
        {error ? (
          <AlertMessage tone="danger" title="Não foi possível carregar as empresas">
            {error}
          </AlertMessage>
        ) : null}

        <Card flat padding="none">
          <div>
            <RecordListHeader
              title="Todas as empresas"
              count={isLoading ? undefined : data?.meta.total}
              icon={Building}
            />
          </div>

          <DataTable
            loading={isLoading && !data}
            loadingLabel="Carregando empresas…"
            selectable
            columns={columns}
            rows={data?.items ?? []}
            rowKey={(company) => company.id}
            caption="Empresas cadastradas"
            empty={
              <EmptyState
                icon={Building}
                title="Nenhuma empresa cadastrada"
                description="Cadastre a primeira empresa para começar a gerenciar usuários e sensores."
                action={
                  <Button variant="secondary" onClick={handleOpenCreate}>
                    <Plus className="size-4" aria-hidden="true" />
                    Cadastrar empresa
                  </Button>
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

      <CompanyFormDialog
        open={isFormOpen}
        company={editing}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={companyToDelete !== null}
        title="Excluir empresa"
        description={`A empresa "${companyToDelete?.nome ?? ''}" será removida permanentemente. Empresas com setores, usuários ou dispositivos vinculados não podem ser excluídas — nesse caso, o sistema recusará a operação.`}
        confirmLabel="Excluir"
        isLoading={isDeleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setCompanyToDelete(null)}
      />
    </>
  );
}
