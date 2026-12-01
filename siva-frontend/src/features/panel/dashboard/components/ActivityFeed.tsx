import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { Activity, Cpu, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { BentoTile } from '../../../../components/ui/Bento';
import { EmptyState } from '../../../../components/ui/EmptyState';
import type { DashboardAtividade } from '../../../../types/dashboard';
import { formatDateTime } from '../../../../utils/format';

const ICONES: Record<DashboardAtividade['tipo'], LucideIcon> = {
  leitura: Activity,
  manutencao: Wrench,
  dispositivo: Cpu,
};

/* Cor pelo significado: leitura (informação), manutenção (atenção), dispositivo (neutro). */
const TONES: Record<DashboardAtividade['tipo'], string> = {
  leitura: 'bg-tag-blue-bg text-tag-blue-text',
  manutencao: 'bg-tag-orange-bg text-tag-orange-text',
  dispositivo: 'bg-tag-gray-bg text-tag-gray-text',
};

interface ActivityFeedProps {
  atividades: DashboardAtividade[];
  index?: number;
  span?: 1 | 2 | 3 | 4;
  rows?: 1 | 2;
}

/**
 * Feed de atividades (lista animada do Trama DS).
 *
 * Os itens entram com fade + deslocamento curto, sem mola. A animação é suprimida quando o
 * usuário prefere menos movimento.
 */
export function ActivityFeed({ atividades, index, span, rows }: ActivityFeedProps) {
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? atividades : atividades.slice(0, 5);

  return (
    <BentoTile
      title="Atividades recentes"
      labelledBy="atividades-recentes"
      index={index}
      span={span}
      rows={rows}
      bare
    >
      <p className="-mt-2 px-[18px] pb-2 text-sm text-ink-tertiary">
        Eventos registrados pela plataforma: leituras, manutenções e dispositivos ativos.
      </p>

      {atividades.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="Nenhuma atividade registrada"
          description="As leituras e manutenções aparecerão aqui assim que forem registradas."
        />
      ) : (
        <ul className="trp-activity">
          <AnimatePresence initial={false}>
            {visible.map((atividade) => {
              const Icon = ICONES[atividade.tipo];

              return (
                <motion.li
                  key={atividade.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="trp-activity-item"
                >
                  <span className={`trp-activity-icon ${TONES[atividade.tipo]}`}>
                    <Icon aria-hidden="true" />
                  </span>

                  <div className="min-w-0">
                    <p className="trp-activity-title">{atividade.titulo}</p>
                    <p className="trp-activity-sub">{atividade.descricao}</p>
                  </div>

                  <time dateTime={atividade.occurredAt} className="shrink-0 text-sm text-ink-tertiary">
                    {formatDateTime(atividade.occurredAt)}
                  </time>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}

      {atividades.length > 5 ? (
        <div className="mt-auto border-t border-line-light px-[18px] py-3">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
            className="rounded-sm text-base font-medium text-accent-text hover:underline"
          >
            {expanded
              ? 'Mostrar apenas as 5 mais recentes'
              : `Ver mais atividades (${atividades.length})`}
          </button>
        </div>
      ) : null}
    </BentoTile>
  );
}
