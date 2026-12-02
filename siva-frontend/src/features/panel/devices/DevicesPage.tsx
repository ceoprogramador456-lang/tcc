import { useState } from 'react';
import { Pencil, Plus, Radio, RefreshCw, Trash2, Waypoints } from 'lucide-react';

import { AlertMessage } from '../../../components/ui/AlertMessage';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { ConfirmDialog } from '../../../components/ui/ConfirmDialog';
import { DataTable } from '../../../components/ui/DataTable';
import type { DataTableColumn } from '../../../components/ui/DataTable';
import { EmptyState } from '../../../components/ui/EmptyState';
import { IconButton } from '../../../components/ui/IconButton';
import { NativeSelect } from '../../../components/ui/NativeSelect';
import { Pagination } from '../../../components/ui/Pagination';
import { RecordChip } from '../../../components/ui/RecordChip';
import { RecordListHeader } from '../../../components/ui/RecordListHeader';
import { fieldLabelStyles } from '../../../components/ui/form-styles';
import { useAsyncData } from '../../../hooks/use-async-data';
import { deviceService } from '../../../services/devices/device.service';
import { sectorService } from '../../../services/sectors/sector.service';
import type { CreateDevicePayload, Device } from '../../../types/device';
import type { Sector } from '../../../types/sector';
import { formatDateTime } from '../../../utils/format';
import { useAuthenticatedSession } from '../../auth/hooks/use-authenticated-session';
import { PanelTopbar } from '../layout/PanelTopbar';
import { usePanelLayout } from '../layout/panel-layout-context';
import { usePanelScope } from '../hooks/use-panel-scope';
import { usePermissions } from '../hooks/use-permissions';
import { DeviceFormDialog } from './components/DeviceFormDialog';
import { DeviceTokenDialog } from './components/DeviceTokenDialog';

const PAGE_SIZE = 10;

export default function DevicesPage() {
  const { openMenu } = usePanelLayout();
  const session = useAuthenticatedSession();
  const { empresaId } = usePanelScope();
  const { canWrite } = usePermissions();

  const [page, setPage] = useState(1);
  const [filterSetorId, setFilterSetorId] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<Device | null>(null);
  const [deviceToDelete, setDeviceToDelete] = useState<Device | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [revealedToken, setRevealedToken] = useState<{ token: string; espId: string } | null>(null);

  const { data: sectors } = useAsyncData(
    () => {
      if (!session) return Promise.reject(new Error('Sessão expirada.'));
      return sectorService.list(session.token, {
        page: 1,
        pageSize: 100,
        empresaId: empresaId ?? undefined,
      });
    },
    `${session?.token ?? ''}:${empresaId ?? 'todas'}`,
  );

  const { data, isLoading, error, reload } = useAsyncData(
    () => {
      if (!session) return Promise.reject(new Error('Sessão expirada.'));
      return deviceService.list(session.token, {
        page,
        pageSize: PAGE_SIZE,
        empresaId: empresaId ?? undefined,
        setorId: filterSetorId ? Number(filterSetorId) : null,
      });
    },
    `${session?.token ?? ''}:${page}:${empresaId ?? 'todas'}:${filterSetorId}`,
  );

  if (!session) return null;

  const sectorName = new Map<number, string>(
    (sectors?.items ?? []).map((sector: Sector) => [sector.id, sector.nome]),
  );

  const handleSubmit = async (payload: CreateDevicePayload): Promise<void> => {
    if (editing) {
      await deviceService.update(session.token, editing.id, payload);
      setActionSuccess(`Dispositivo "${payload.espId}" atualizado.`);
      setIsFormOpen(false);
    } else {
      // O token volta uma única vez, na resposta de criação.
      const created = await deviceService.create(session.token, payload);
      setActionSuccess(`Dispositivo "${created.espId}" cadastrado.`);
      setIsFormOpen(false);
      setRevealedToken({ token: created.token, espId: created.espId });
    }
    reload();
  };

  const handleDelete = async (): Promise<void> => {
    if (!deviceToDelete) return;

    setIsDeleting(true);
    setActionError(null);
    try {
      await deviceService.remove(session.token, deviceToDelete.id);
      setActionSuccess(`Dispositivo "${deviceToDelete.espId}" excluído.`);
      setDeviceToDelete(null);
      reload();
    } catch (deleteError: unknown) {
      setActionError(
        deleteError instanceof Error
          ? deleteError.message
          : 'Não foi possível excluir o dispositivo.',
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const columns: DataTableColumn<Device>[] = [
    {
      key: 'espId',
      header: 'Dispositivo',
      render: (device) => (
        <div className="min-w-0">
          <RecordChip label={device.espId} />
          <p className="mt-0.5 truncate text-sm font-normal text-ink-tertiary">
            {device.descricao ?? 'Sem descrição'}
          </p>
        </div>
      ),
    },
    {
      key: 'setor',
      header: 'Setor',
      render: (device) => (
        <span className="font-normal text-ink-secondary">
          {sectorName.get(device.setorId) ?? `Setor #${device.setorId}`}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Comunicação',
      render: (device) => (
        <div className="flex flex-col items-start gap-1">
          <Badge tone={device.online ? 'success' : 'neutral'} dot>
            {device.online ? 'Online' : 'Offline'}
          </Badge>
          <span className="text-sm font-normal text-ink-tertiary">
            {device.ultimoContato
              ? `Último contato ${formatDateTime(device.ultimoContato)}`
              : 'Nunca reportou'}
          </span>
        </div>
      ),
    },
    {
      key: 'criadoEm',
      header: 'Cadastrado em',
      render: (device) => (
        <span className="font-normal text-ink-tertiary">{formatDateTime(device.criadoEm)}</span>
      ),
    },
    {
      key: 'acoes',
      header: 'Ações',
      align: 'right',
      render: (device) =>
        canWrite ? (
          <div className="flex items-center justify-end gap-1">
            <IconButton
              aria-label={`Editar ${device.espId}`}
              title="Editar"
              onClick={() => {
                setEditing(device);
                setActionError(null);
                setIsFormOpen(true);
              }}
            >
              <Pencil className="size-4" aria-hidden="true" />
            </IconButton>
            <IconButton
              tone="danger"
              aria-label={`Excluir ${device.espId}`}
              title="Excluir"
              onClick={() => setDeviceToDelete(device)}
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </IconButton>
          </div>
        ) : null,
    },
  ];

  return (
    <>
      <PanelTopbar
        title="Dispositivos"
        description="Consulte os aparelhos que enviam leituras e configure sua identificação"
        onOpenMenu={openMenu}
        showScopeSelector
        actions={
          <>
            <Button variant="secondary" onClick={reload} disabled={isLoading}>
              <RefreshCw
                className={isLoading ? 'size-4 animate-spin' : 'size-4'}
                aria-hidden="true"
              />
              Atualizar
            </Button>
            {canWrite ? (
              <Button
                onClick={() => {
                  setEditing(null);
                  setActionError(null);
                  setIsFormOpen(true);
                }}
              >
                <Plus className="size-4" aria-hidden="true" />
                Cadastrar dispositivo
              </Button>
            ) : null}
          </>
        }
      />

      <div className="space-y-6 px-4 py-8 sm:px-6 lg:px-10">
        {actionError ? <AlertMessage tone="danger">{actionError}</AlertMessage> : null}
        {actionSuccess ? <AlertMessage tone="success">{actionSuccess}</AlertMessage> : null}
        {error ? (
          <AlertMessage tone="danger" title="Não foi possível carregar os dispositivos">
            {error}
          </AlertMessage>
        ) : null}

        <Card flat padding="none">
          <div>
            <RecordListHeader
              title="Todos os dispositivos"
              count={isLoading ? undefined : data?.meta.total}
              icon={Waypoints}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3 px-3 pb-3">
            <div className="min-w-40 flex-1 sm:flex-none">
              <label htmlFor="filtro-setor" className={fieldLabelStyles}>
                Setor
              </label>
              <NativeSelect
                id="filtro-setor"
                name="filtroSetor"
                value={filterSetorId}
                onChange={(event) => {
                  setFilterSetorId(event.target.value);
                  setPage(1);
                }}
              >
                <option value="">Todos os setores</option>
                {(sectors?.items ?? []).map((sector) => (
                  <option key={sector.id} value={String(sector.id)}>
                    {sector.nome}
                  </option>
                ))}
              </NativeSelect>
            </div>

            <Button
              variant="secondary"
              disabled={filterSetorId === ''}
              onClick={() => {
                setFilterSetorId('');
                setPage(1);
              }}
            >
              Limpar filtros
            </Button>
          </div>

          <DataTable
            loading={isLoading && !data}
            loadingLabel="Carregando dispositivos…"
            selectable
            columns={columns}
            rows={data?.items ?? []}
            rowKey={(device) => device.id}
            caption="Dispositivos ESP32 cadastrados"
            empty={
              <EmptyState
                icon={Radio}
                title="Nenhum dispositivo encontrado"
                description="Cadastre um dispositivo e vincule seus sensores para receber leituras de vazão."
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

      <DeviceFormDialog
        open={isFormOpen}
        device={editing}
        sectors={sectors?.items ?? []}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmit}
      />

      <DeviceTokenDialog
        open={revealedToken !== null}
        token={revealedToken?.token ?? null}
        espId={revealedToken?.espId ?? null}
        onClose={() => setRevealedToken(null)}
      />

      <ConfirmDialog
        open={deviceToDelete !== null}
        title="Excluir dispositivo"
        description={`O dispositivo "${deviceToDelete?.espId ?? ''}" será removido permanentemente. Dispositivos com sensores vinculados não podem ser excluídos — nesse caso, o servidor recusará a operação.`}
        confirmLabel="Excluir"
        isLoading={isDeleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeviceToDelete(null)}
      />
    </>
  );
}
