import { Activity, Bell, Radio, RefreshCw, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

import { AlertMessage } from '../../../components/ui/AlertMessage';
import { BentoGrid, BentoRow, BentoStat, BentoTile } from '../../../components/ui/Bento';
import { Button } from '../../../components/ui/Button';
import { buttonStyles } from '../../../components/ui/button-styles';
import { Progress } from '../../../components/ui/Progress';
import { Tag } from '../../../components/ui/Tag';
import { useAsyncData } from '../../../hooks/use-async-data';
import { dashboardService } from '../../../services/dashboard/dashboard.service';
import { formatDateTime, formatMetric } from '../../../utils/format';
import { useAuthenticatedSession } from '../../auth/hooks/use-authenticated-session';
import { PanelTopbar } from '../layout/PanelTopbar';
import { usePanelLayout } from '../layout/panel-layout-context';
import { usePanelScope } from '../hooks/use-panel-scope';
import { ActivityFeed } from './components/ActivityFeed';

export default function PanelDashboardPage() {
  const { openMenu } = usePanelLayout();
  const session = useAuthenticatedSession();
  const { empresaId } = usePanelScope();

  const { data, isLoading, error, reload } = useAsyncData(
    () => {
      if (!session) return Promise.reject(new Error('Sessão expirada.'));
      return dashboardService.overview(session.token, empresaId);
    },
    `${session?.token ?? ''}:${empresaId ?? 'todas'}`,
  );

  if (!session) return null;

  const scope = empresaId ? `?empresaId=${empresaId}` : '';
  const devicesOffline = data ? Math.max(0, data.esp32.total - data.esp32.online) : 0;
  const devicesOnlinePercent =
    data && data.esp32.total > 0 ? Math.round((data.esp32.online / data.esp32.total) * 100) : 0;

  return (
    <>
      <PanelTopbar
        title="Visão geral"
        description="Acompanhe o consumo de água e identifique pontos sem leitura recente"
        onOpenMenu={openMenu}
        showScopeSelector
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
        {error ? (
          <AlertMessage tone="danger" title="Não foi possível carregar o painel">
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
          <>
            <BentoGrid>
              <BentoTile span={4} index={0}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-ink-tertiary">Monitoramento da operação</p>
                    <p className="mt-0.5 text-base text-ink">
                      Últimas 24 horas · atualizado em {formatDateTime(data.periodo.fim)}
                    </p>
                  </div>
                  <Link to={`/painel/setores${scope}`} className={buttonStyles('primary')}>
                    Consultar setores
                  </Link>
                </div>
              </BentoTile>

              <BentoStat
                index={1}
                label="Vazão atual"
                icon={Activity}
                value={data.consumoAtual ? formatMetric(data.consumoAtual.valor) : null}
                unit={data.consumoAtual?.unidade}
                emptyText="Sem leituras no período"
                note={
                  data.consumoAtual?.atualizadoEm
                    ? `Última leitura ${formatDateTime(data.consumoAtual.atualizadoEm)}`
                    : 'Somando a vazão dos sensores ativos'
                }
                testId="metric-vazão-atual"
              />

              <BentoStat
                index={2}
                label="Volume nas últimas 24 h"
                icon={Activity}
                value={data.consumoDiario ? formatMetric(data.consumoDiario.valor) : null}
                unit={data.consumoDiario?.unidade}
                emptyText="Sem leituras no período"
                note="Volume integrado nas últimas 24 h"
                testId="metric-volume-nas-últimas-24-h"
              />

              <BentoStat
                index={3}
                label="Sensores habilitados"
                icon={Radio}
                value={formatMetric(data.sensores.ativos)}
                note={`${data.sensores.total} sensor(es) cadastrados`}
                testId="metric-sensores-habilitados"
              />

              {data.alertas.disponivel ? (
                <BentoStat
                  index={4}
                  label="Alertas"
                  icon={Bell}
                  value={data.alertas.total === null ? null : formatMetric(data.alertas.total)}
                  emptyText="Detecção não disponível"
                  note="Ocorrências identificadas no monitoramento"
                  testId="metric-alertas"
                />
              ) : null}

              <BentoStat
                index={5}
                label="Manutenções pendentes"
                icon={Wrench}
                value={formatMetric(data.manutencoes.pendentes)}
                note={`${data.manutencoes.total} manutenção(ões) registrada(s)`}
                testId="metric-manutenções-pendentes"
              />

              {data.sensores.semLeituraNoPeriodo > 0 ? (
                <div className="trp-enter col-span-full" style={{ '--i': 6 } as React.CSSProperties}>
                  <AlertMessage tone="warning" title="Sensores sem leitura recente">
                    {data.sensores.semLeituraNoPeriodo} sensor(es) ativo(s) não reportaram leitura
                    nas últimas 24 h e não entram no cálculo de consumo.
                  </AlertMessage>
                </div>
              ) : null}

              <ActivityFeed atividades={data.atividades} index={7} span={2} rows={2} />

              <BentoTile title="Pontos de atenção" span={2} index={8} bare labelledBy="pontos-atencao">
                <ul className="trp-bento-list px-[18px] pb-3">
                  <BentoRow
                    to={`/painel/sensores${scope}`}
                    sub="Consulte os pontos de medição e seus vínculos"
                    end={
                      <Tag color={data.sensores.semLeituraNoPeriodo > 0 ? 'orange' : 'green'} size="sm">
                        {data.sensores.semLeituraNoPeriodo}
                      </Tag>
                    }
                  >
                    {data.sensores.semLeituraNoPeriodo} sensores habilitados sem leitura em 24 h
                  </BentoRow>
                  <BentoRow
                    to={`/painel/esp32${scope}`}
                    sub="Consulte os aparelhos e verifique a comunicação"
                    end={
                      <Tag color={devicesOffline > 0 ? 'orange' : 'green'} size="sm">
                        {devicesOffline}
                      </Tag>
                    }
                  >
                    {devicesOffline} dispositivos sem leitura nos últimos 10 min
                  </BentoRow>
                </ul>
              </BentoTile>

              <BentoTile title="Comunicação dos dispositivos" index={9} labelledBy="comunicacao">
                <p className="text-base text-ink-secondary">
                  {data.esp32.online} de {data.esp32.total} dispositivo(s) reportaram leitura nos
                  últimos 10 minutos.
                </p>
                <Progress
                  className="mt-3"
                  label="Dispositivos com leitura recente"
                  value={devicesOnlinePercent}
                  tone={devicesOffline > 0 ? 'warning' : 'success'}
                />
              </BentoTile>

              <BentoTile title="Período analisado" index={10} labelledBy="periodo">
                <p className="text-base text-ink-secondary">
                  Os indicadores cobrem as leituras entre{' '}
                  <span className="font-medium text-ink">{formatDateTime(data.periodo.inicio)}</span>{' '}
                  e <span className="font-medium text-ink">{formatDateTime(data.periodo.fim)}</span>.
                </p>
                <p className="mt-2 text-sm text-ink-tertiary">
                  Vazão (L/min) indica o ritmo do fluxo. Volume (L) indica a quantidade de água
                  consumida no período. Sem leitura não significa consumo zero.
                </p>
              </BentoTile>
            </BentoGrid>
          </>
        ) : null}
      </div>
    </>
  );
}
