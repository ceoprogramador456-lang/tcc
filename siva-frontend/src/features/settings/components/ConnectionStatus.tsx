import { RefreshCw } from 'lucide-react';

import { Button } from '../../../components/ui/Button';
import { Skeleton } from '../../../components/ui/Skeleton';
import { Tag } from '../../../components/ui/Tag';
import type { TagColor } from '../../../components/ui/Tag';
import { formatDateTime } from '../../../utils/format';
import { useApiHealth } from '../hooks/use-api-health';
import type { ApiHealthStatus } from '../hooks/use-api-health';
import { SettingsRow } from './SettingsRow';

const STATUS: Record<ApiHealthStatus, { label: string; color: TagColor }> = {
  checking: { label: 'Verificando…', color: 'gray' },
  online: { label: 'Conectado', color: 'green' },
  offline: { label: 'Sem resposta', color: 'red' },
};

/** Estado da conexão com o servidor, com tempo de resposta e verificação sob demanda. */
export function ConnectionStatus({ token }: { token: string }) {
  const { status, latencyMs, checkedAt, check } = useApiHealth(token);
  const { label, color } = STATUS[status];
  /* Primeira verificação ainda sem resultado: esqueleto no lugar dos valores. */
  const waiting = status === 'checking' && latencyMs === null;

  return (
    <div>
      <dl className="divide-y divide-line-light" aria-live="polite">
        <SettingsRow label="Servidor">
          <Tag color={color} dot>
            {label}
          </Tag>
        </SettingsRow>
        <SettingsRow label="Tempo de resposta">
          {waiting ? <Skeleton className="ml-auto h-3 w-14" /> : latencyMs === null ? '—' : `${latencyMs} ms`}
        </SettingsRow>
        <SettingsRow label="Última verificação">
          {waiting ? <Skeleton className="ml-auto h-3 w-28" /> : formatDateTime(checkedAt?.toISOString())}
        </SettingsRow>
      </dl>

      <div className="mt-3 flex justify-end">
        <Button variant="secondary" onClick={check} disabled={status === 'checking'}>
          <RefreshCw
            className={status === 'checking' ? 'size-3.5 animate-spin' : 'size-3.5'}
            aria-hidden="true"
          />
          Verificar agora
        </Button>
      </div>
    </div>
  );
}
