import { useCallback, useEffect, useRef, useState } from 'react';

import { authService } from '../../../services/auth/auth.service';

export type ApiHealthStatus = 'checking' | 'online' | 'offline';

export interface ApiHealth {
  status: ApiHealthStatus;
  /** Tempo de resposta da última verificação, em ms. */
  latencyMs: number | null;
  checkedAt: Date | null;
  /** Nova verificação sob demanda. */
  check: () => void;
}

interface HealthState {
  status: ApiHealthStatus;
  latencyMs: number | null;
  checkedAt: Date | null;
}

/**
 * Verifica se o servidor responde, medindo o tempo de uma consulta leve (`GET /auth/me`).
 * Roda ao abrir a tela e quando a pessoa pede uma nova verificação.
 */
export function useApiHealth(token: string): ApiHealth {
  const [state, setState] = useState<HealthState>({
    status: 'checking',
    latencyMs: null,
    checkedAt: null,
  });
  const requestId = useRef(0);

  /* Dispara a consulta; o estado só muda quando ela termina (nunca de forma síncrona no efeito). */
  const probe = useCallback((): void => {
    const current = ++requestId.current;
    const startedAt = performance.now();

    authService
      .me(token)
      .then(() => 'online' as const)
      .catch(() => 'offline' as const)
      .then((status) => {
        if (current !== requestId.current) return;
        setState({
          status,
          latencyMs: Math.round(performance.now() - startedAt),
          checkedAt: new Date(),
        });
      });
  }, [token]);

  const check = useCallback((): void => {
    setState((previous) => ({ ...previous, status: 'checking' }));
    probe();
  }, [probe]);

  useEffect(() => {
    probe();
    return () => {
      requestId.current += 1;
    };
  }, [probe]);

  return { ...state, check };
}
