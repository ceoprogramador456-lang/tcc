import { NavLink } from 'react-router-dom';
import { ExternalLink, LogOut, Settings, X } from 'lucide-react';

import { useAuth } from '../../features/auth/hooks/use-auth';
import { USER_TYPE_LABELS } from '../../features/auth/user-labels';
import { cn } from '../../utils/cn';
import { BrandLogo } from '../brand/BrandLogo';
import { IconButton } from '../ui/IconButton';
import type { NavEntry, NavSection } from './navigation';

interface AppSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  /** Nome da região de navegação, lido por leitores de tela. */
  navLabel: string;
  sections: NavSection[];
  /** Ajusta o destino de cada item (p.ex. preservar a empresa selecionada). */
  resolveTo?: (item: NavEntry) => string;
  /** Destino do item "Configurações" no rodapé. */
  settingsTo: string;
}

/* Linha de navegação compacta (Trama DS): ícone + rótulo numa linha de 36 px. */
const ROW =
  'flex h-9 w-full items-center gap-3 rounded-md px-3 text-base transition-colors duration-fast';
const ROW_IDLE = 'text-ink-secondary hover:bg-hover hover:text-ink';
const ROW_ACTIVE = 'bg-pressed font-medium text-ink';

/**
 * Navegação lateral do shell (Trama DS): itens de uma linha, grupos com título em caixa alta e
 * rodapé com a conta e a saída. No desktop fica fixa ao lado da página; no celular vira uma
 * gaveta aberta pelo botão do cabeçalho. A explicação de cada item fica no `title` (dica ao
 * passar o ponteiro) e na ajuda "Como usar esta tela".
 */
export function AppSidebar({ isOpen, onClose, navLabel, sections, resolveTo, settingsTo }: AppSidebarProps) {
  const { user, signOut } = useAuth();

  return (
    <>
      {isOpen ? (
        <div className="fixed inset-0 z-30 bg-scrim lg:hidden" onClick={onClose} aria-hidden="true" />
      ) : null}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex h-dvh w-64 flex-col border-r border-line bg-shell transition-transform duration-200 lg:static lg:z-auto lg:w-60 lg:shrink-0 lg:translate-x-0 lg:border-r-0',
          isOpen ? 'translate-x-0 shadow-strong lg:shadow-none' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4">
          <NavLink to="/" aria-label="SIVA — página inicial" className="rounded-sm">
            <BrandLogo className="h-7 w-auto" />
          </NavLink>

          <IconButton onClick={onClose} aria-label="Fechar menu" className="lg:hidden">
            <X className="size-4" aria-hidden="true" />
          </IconButton>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label={navLabel}>
          {sections.map((section, index) => (
            <div key={section.id} className={cn(index > 0 && 'mt-5')}>
              {section.label ? (
                <p className="px-3 pb-1.5 text-xs font-medium uppercase tracking-wider text-ink-light">
                  {section.label}
                </p>
              ) : null}
              <ul className="space-y-0.5">
                {section.items.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={resolveTo ? resolveTo(item) : item.to}
                      end={item.end}
                      onClick={onClose}
                      title={item.description}
                      className={({ isActive }) => cn(ROW, isActive ? ROW_ACTIVE : ROW_IDLE)}
                    >
                      <item.icon className="size-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                      <span className="sr-only">. {item.description}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="px-3 py-3">
          {user ? (
            <div className="mb-2 px-3" title={user.email}>
              <p className="truncate text-base font-medium text-ink">{user.nome}</p>
              <p className="truncate text-sm text-ink-tertiary">{USER_TYPE_LABELS[user.tipo]}</p>
            </div>
          ) : null}

          <ul className="space-y-0.5">
            <li>
              <NavLink to="/" className={cn(ROW, ROW_IDLE)}>
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                Página inicial
              </NavLink>
            </li>
            <li>
              <NavLink
                to={settingsTo}
                onClick={onClose}
                className={({ isActive }) => cn(ROW, isActive ? ROW_ACTIVE : ROW_IDLE)}
              >
                <Settings className="size-4 shrink-0" aria-hidden="true" />
                Configurações
              </NavLink>
            </li>
            <li>
              <button type="button" onClick={signOut} className={cn(ROW, ROW_IDLE)}>
                <LogOut className="size-4 shrink-0" aria-hidden="true" />
                Sair
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}
