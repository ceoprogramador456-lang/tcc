import { LogOut } from 'lucide-react';

import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Tag } from '../../components/ui/Tag';
import { env } from '../../config/env';
import { formatDate, formatDateTime } from '../../utils/format';
import { readTokenExpiry } from '../../utils/jwt';
import { useAuth } from '../auth/hooks/use-auth';
import { useAuthenticatedSession } from '../auth/hooks/use-authenticated-session';
import { ESPECIALIDADE_LABELS, USER_TYPE_LABELS } from '../auth/user-labels';
import { ConnectionStatus } from './components/ConnectionStatus';
import { MotionSetting } from './components/MotionSetting';
import { SettingsRow } from './components/SettingsRow';
import { SystemSummary } from './components/SystemSummary';
import { ThemeSetting } from './components/ThemeSetting';
import { TransparencySetting } from './components/TransparencySetting';

/**
 * Conteúdo da tela "Configurações do sistema", compartilhado pelas áreas administrativa e
 * operacional. Reúne os ajustes que o front-end controla (aparência e movimento), os dados da
 * própria conta, números reais do sistema, o estado da conexão e a sessão. O cadastro e as
 * permissões continuam sendo geridos pelo administrador.
 */
export function SettingsContent() {
  const session = useAuthenticatedSession();
  const { signOut } = useAuth();

  if (!session) return null;

  const { user, token } = session;
  const expiry = readTokenExpiry(token);

  const role =
    user.tipo === 'TECNICO' && user.especialidade
      ? `${USER_TYPE_LABELS[user.tipo]} · ${ESPECIALIDADE_LABELS[user.especialidade]}`
      : USER_TYPE_LABELS[user.tipo];

  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 px-4 py-6 sm:px-6 lg:py-8">
      <Card
        title="Aparência"
        subtitle="Escolha como o SIVA aparece para você. As escolhas ficam salvas neste navegador."
      >
        <div className="space-y-5">
          <ThemeSetting />
          <TransparencySetting />
          <MotionSetting />
        </div>
      </Card>

      <Card
        title="Minha conta"
        subtitle="Dados do seu acesso. Para alterá-los, fale com o administrador da plataforma."
      >
        <dl className="divide-y divide-line-light">
          <SettingsRow label="Nome">{user.nome}</SettingsRow>
          <SettingsRow label="E-mail">{user.email}</SettingsRow>
          <SettingsRow label="Perfil">{role}</SettingsRow>
          <SettingsRow label="Empresa">
            {user.empresaId === null
              ? 'Acesso global (todas as empresas)'
              : `Empresa vinculada (ID ${user.empresaId})`}
          </SettingsRow>
          <SettingsRow label="Conta criada em">{formatDate(user.criadoEm)}</SettingsRow>
          <SettingsRow label="Situação">
            <Tag color={user.status === 'ATIVO' ? 'green' : 'gray'} dot>
              {user.status === 'ATIVO' ? 'Ativa' : 'Inativa'}
            </Tag>
          </SettingsRow>
        </dl>
      </Card>

      <Card
        title={user.tipo === 'ADMIN' ? 'Dados da plataforma' : 'Dados da operação'}
        subtitle={
          user.tipo === 'ADMIN'
            ? 'Visão geral de tudo o que está cadastrado no SIVA.'
            : 'Visão geral da operação da sua empresa.'
        }
      >
        <SystemSummary user={user} token={token} />
      </Card>

      <Card
        title="Conexão com o servidor"
        subtitle="Confirma que o SIVA está respondendo e mostra o tempo de resposta."
      >
        <ConnectionStatus token={token} />
      </Card>

      <Card
        title="Sessão"
        subtitle="Seu acesso fica guardado neste navegador enquanto a sessão for válida e é descartado ao sair."
        footer={
          <Button variant="secondary" onClick={signOut}>
            <LogOut className="size-3.5" aria-hidden="true" />
            Sair deste navegador
          </Button>
        }
      >
        <dl className="divide-y divide-line-light">
          <SettingsRow label="Sessão válida até">
            {expiry ? formatDateTime(expiry.toISOString()) : 'Não informada'}
          </SettingsRow>
        </dl>
        <p className="mt-3 text-base text-ink-secondary">
          Em computadores compartilhados, saia ao terminar para proteger os dados da sua empresa.
        </p>
      </Card>

      <Card title="Sobre o sistema" subtitle="SIVA — monitoramento de vazão de água">
        <dl className="divide-y divide-line-light">
          <SettingsRow label="Servidor da API">
            <code className="font-mono text-sm">{env.apiBaseUrl}</code>
          </SettingsRow>
          <SettingsRow label="Ambiente">{env.isDevelopment ? 'Desenvolvimento' : 'Produção'}</SettingsRow>
          <SettingsRow label="Idioma">Português (Brasil)</SettingsRow>
          <SettingsRow label="Fuso horário">{Intl.DateTimeFormat().resolvedOptions().timeZone}</SettingsRow>
        </dl>
      </Card>
    </div>
  );
}
