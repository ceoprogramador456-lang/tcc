import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Boxes, Cpu, Radio, RefreshCw, Users, Waypoints } from 'lucide-react';

import { AlertMessage } from '../../../components/ui/AlertMessage';
import { Badge } from '../../../components/ui/Badge';
import { BentoGrid, BentoRow, BentoStat, BentoTile } from '../../../components/ui/Bento';
import { Button } from '../../../components/ui/Button';
import { buttonStyles } from '../../../components/ui/button-styles';
import { EmptyState } from '../../../components/ui/EmptyState';
import { LoadingBlock } from '../../../components/ui/LoadingBlock';
import { useAsyncData } from '../../../hooks/use-async-data';
import { catalogService } from '../../../services/catalog/catalog.service';
import { companyService } from '../../../services/companies/company.service';
import type { Device } from '../../../types/catalog';
import type { CompanyDetails } from '../../../types/company';
import { formatDate, formatNumber } from '../../../utils/format';
import { useAuthenticatedSession } from '../../auth/hooks/use-authenticated-session';
import { USER_TYPE_LABELS } from '../../auth/user-labels';
import { AdminTopbar } from '../layout/AdminTopbar';
import { useAdminLayout } from '../layout/admin-layout-context';

interface CompanyDetailData {
  details: CompanyDetails;
  devices: Device[];
}

export default function CompanyDetailPage() {
  const { openMenu } = useAdminLayout();
  const session = useAuthenticatedSession();
  const { id } = useParams<{ id: string }>();
  const companyId = Number(id);

  const { data, isLoading, error, reload } = useAsyncData<CompanyDetailData>(
    () => {
      if (!session) return Promise.reject(new Error('Sessão expirada.'));

      return (async () => {
        const details = await companyService.details(session.token, companyId);

        // O agregado `details` do back-end não devolve a lista de dispositivos;
        // eles são consultados por setor (endpoint existente e já usado pela API).
        const devicesPerSector = await Promise.all(
          details.setores.map((sector) =>
            catalogService
              .devices(session.token, { setorId: sector.id })
              .then((result) => result.items),
          ),
        );

        return { details, devices: devicesPerSector.flat() };
      })();
    },
    `${session?.token ?? ''}:${companyId}`,
  );

  if (!session) return null;

  const resumo = data?.details.resumo;

  return (
    <>
      <AdminTopbar
        title={data?.details.empresa.nome ?? 'Empresa'}
        description="Consulte setores e equipe ou abra o monitoramento desta empresa"
        onOpenMenu={openMenu}
        actions={
          <>
            {data ? (
              <>
                <Link
                  to={`/admin/usuarios?empresaId=${companyId}`}
                  className={buttonStyles('secondary', 'md')}
                >
                  Usuários da empresa
                </Link>
                <Link
                  to={`/painel?empresaId=${companyId}`}
                  className={buttonStyles('secondary', 'md')}
                >
                  Painel da empresa
                </Link>
              </>
            ) : null}
            <Button variant="secondary" onClick={reload} loading={isLoading}>
              <RefreshCw className="size-4" aria-hidden="true" />
              Atualizar
            </Button>
            <Link to="/admin/empresas" className={buttonStyles('ghost', 'md')}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              Voltar
            </Link>
          </>
        }
      />

      <div className="space-y-6 px-4 py-8 sm:px-6 lg:px-10">
        {error ? (
          <AlertMessage tone="danger" title="Não foi possível carregar a empresa">
            {error}
          </AlertMessage>
        ) : null}

        {isLoading && !data ? (
          <LoadingBlock label="Carregando detalhes da empresa…" />
        ) : data ? (
          <>
            <BentoGrid>
              <BentoTile
                title={data.details.empresa.nome}
                labelledBy="empresa-identidade"
                span={4}
                index={0}
              >
                <p className="-mt-1 text-base text-ink-tertiary">
                  CNPJ {data.details.empresa.cnpj ?? 'não informado'} · criada em{' '}
                  {formatDate(data.details.empresa.criadoEm)}
                </p>
              </BentoTile>

              {[
                { label: 'Funcionários', value: resumo?.funcionarios ?? 0, icon: Users },
                { label: 'Setores', value: resumo?.setores ?? 0, icon: Boxes },
                { label: 'Equipamentos', value: resumo?.ativos ?? 0, icon: Cpu },
                { label: 'Dispositivos', value: resumo?.esp32 ?? 0, icon: Waypoints },
                { label: 'Sensores', value: resumo?.sensores ?? 0, icon: Radio },
              ].map((item, index) => (
                <BentoStat
                  key={item.label}
                  index={index + 1}
                  label={item.label}
                  icon={item.icon}
                  value={formatNumber(item.value)}
                />
              ))}
            </BentoGrid>

            <BentoGrid>
              <BentoTile title="Setores" labelledBy="empresa-setores" span={2} index={6} bare>
                {data.details.setores.length === 0 ? (
                  <EmptyState title="Nenhum setor cadastrado" />
                ) : (
                  <ul className="divide-y divide-line-light">
                    {data.details.setores.map((sector) => {
                      const sectorDevices = data.devices.filter((d) => d.setorId === sector.id);
                      return (
                        <BentoRow
                          key={sector.id}
                          sub={`${sectorDevices.length} dispositivo(s) ESP32 · criado em ${formatDate(sector.criadoEm)}`}
                          end={<Badge tone="neutral">{sectorDevices.length} ESP32</Badge>}
                        >
                          {sector.nome}
                        </BentoRow>
                      );
                    })}
                  </ul>
                )}
              </BentoTile>

              <BentoTile
                title="Funcionários"
                labelledBy="empresa-funcionarios"
                span={2}
                index={7}
                bare
              >
                {data.details.funcionarios.length === 0 ? (
                  <EmptyState title="Nenhum funcionário vinculado" />
                ) : (
                  <ul className="divide-y divide-line-light">
                    {data.details.funcionarios.map((funcionario) => (
                      <BentoRow
                        key={funcionario.id}
                        sub={funcionario.email}
                        end={
                          <div className="flex shrink-0 items-center gap-2">
                            <Badge tone="info">{USER_TYPE_LABELS[funcionario.tipo]}</Badge>
                            {funcionario.status === 'ATIVO' ? (
                              <Badge tone="success" dot>
                                Ativo
                              </Badge>
                            ) : (
                              <Badge tone="neutral" dot>
                                Inativo
                              </Badge>
                            )}
                          </div>
                        }
                      >
                        {funcionario.nome}
                      </BentoRow>
                    ))}
                  </ul>
                )}
              </BentoTile>
            </BentoGrid>
          </>
        ) : null}
      </div>
    </>
  );
}
