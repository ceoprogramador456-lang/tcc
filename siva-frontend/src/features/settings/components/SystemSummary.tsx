import { BentoStat } from '../../../components/ui/Bento';
import { Skeleton } from '../../../components/ui/Skeleton';
import { AlertMessage } from '../../../components/ui/AlertMessage';
import { useAsyncData } from '../../../hooks/use-async-data';
import { dashboardService } from '../../../services/dashboard/dashboard.service';
import type { PublicUser } from '../../../types/auth';
import { formatNumber } from '../../../utils/format';

interface SystemSummaryProps {
  user: PublicUser;
  token: string;
}

interface SummaryItem {
  label: string;
  value: string;
  note: string;
}

/** Números reais que a API já informa: resumo global para o administrador, da operação para os demais. */
function useSummaryItems(user: PublicUser, token: string) {
  const isAdmin = user.tipo === 'ADMIN';

  const { data, isLoading, error } = useAsyncData<SummaryItem[]>(async () => {
    if (isAdmin) {
      const summary = await dashboardService.adminSummary(token);
      return [
        { label: 'Empresas', value: formatNumber(summary.nEmpresas), note: 'Empresas cadastradas' },
        {
          label: 'Contas de acesso',
          value: formatNumber(summary.nFuncionarios),
          note: `${formatNumber(summary.funcionarios.ativos)} ativas · ${formatNumber(summary.funcionarios.inativos)} inativas`,
        },
        { label: 'Sensores', value: formatNumber(summary.nSensores), note: 'Pontos de medição' },
        { label: 'Dispositivos', value: formatNumber(summary.nEsp32), note: 'Dispositivos IoT' },
      ];
    }

    const overview = await dashboardService.overview(token, null);
    return [
      {
        label: 'Sensores habilitados',
        value: formatNumber(overview.sensores.ativos),
        note: `${formatNumber(overview.sensores.total)} cadastrados`,
      },
      {
        label: 'Dispositivos com leitura',
        value: formatNumber(overview.esp32.online),
        note: `de ${formatNumber(overview.esp32.total)} nos últimos 10 min`,
      },
      {
        label: 'Manutenções pendentes',
        value: formatNumber(overview.manutencoes.pendentes),
        note: `${formatNumber(overview.manutencoes.total)} registradas`,
      },
      {
        label: 'Sensores sem leitura',
        value: formatNumber(overview.sensores.semLeituraNoPeriodo),
        note: 'Nas últimas 24 h',
      },
    ];
  }, `${token}:${isAdmin}`);

  return { items: data, isLoading, error };
}

export function SystemSummary({ user, token }: SystemSummaryProps) {
  const { items, isLoading, error } = useSummaryItems(user, token);

  if (error) {
    return <AlertMessage tone="danger" title="Não foi possível carregar o resumo">{error}</AlertMessage>;
  }

  if (isLoading || !items) {
    return (
      <div role="status" className="grid gap-3 sm:grid-cols-2">
        <span className="sr-only">Carregando resumo</span>
        {[0, 1, 2, 3].map((index) => (
          <Skeleton key={index} variant="block" className="h-20" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item, index) => (
        <BentoStat key={item.label} index={index} label={item.label} value={item.value} note={item.note} />
      ))}
    </div>
  );
}
