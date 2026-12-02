import type { ReactNode } from 'react';

interface AppShellProps {
  sidebar: ReactNode;
  children: ReactNode;
}

/**
 * Estrutura das áreas autenticadas (Trama DS): o shell (fundo) abriga a navegação lateral e a
 * página, que é um painel com borda de 1 px um degrau acima. No celular a página ocupa a tela toda.
 */
export function AppShell({ sidebar, children }: AppShellProps) {
  return (
    <div className="flex h-dvh overflow-hidden bg-shell text-ink">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-sm focus:bg-paper focus:px-3 focus:py-2 focus:text-base focus:text-ink focus:ring-2 focus:ring-accent"
      >
        Ir para o conteúdo
      </a>

      {sidebar}

      <div className="flex min-w-0 flex-1 flex-col lg:py-2 lg:pr-2">
        <main
          id="conteudo"
          tabIndex={-1}
          className="min-w-0 flex-1 overflow-y-auto bg-paper outline-none lg:rounded-md lg:border lg:border-line"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
