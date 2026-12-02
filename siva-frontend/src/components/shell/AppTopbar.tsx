import { Menu } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

import { cn } from '../../utils/cn';
import { IconButton } from '../ui/IconButton';
import { ThemeToggle } from '../ui/ThemeToggle';

const HEADER_VIDEO = '/login-agua.mp4';

interface AppTopbarProps {
  title: string;
  description?: ReactNode;
  onOpenMenu: () => void;
  /** Controles da barra fixa (p.ex. seletor de empresa). */
  leading?: ReactNode;
  /** Ações da tela, ao lado do título. */
  actions?: ReactNode;
  /** Nome da área, no caminho da barra fixa ("Painel operacional", "Administração"). */
  area?: string;
  /** Número da tela na navegação ("02"), usado no rótulo "02 / SETORES". */
  section?: string;
  /** Título grande no lugar de `title` (aceita `<em>` para o trecho em destaque). */
  headline?: ReactNode;
  /** Abertura com o vídeo de água à direita (painéis de resumo). Sempre escura. */
  cinematic?: boolean;
  /** Conteúdo extra no bloco do título (p.ex. números em destaque). */
  children?: ReactNode;
}

/**
 * Cabeçalho das telas, na linguagem da página inicial. Uma barra fixa fina com o caminho
 * ("SIVA / ÁREA / TELA"), os controles e o tema; abaixo, o bloco do título: rótulo numerado com
 * fio, título grande, descrição e as ações. Nas telas de resumo (`cinematic`), o bloco ganha o
 * vídeo de água dissolvendo no preto, como o topo da página inicial.
 */
export function AppTopbar({
  title,
  description,
  onOpenMenu,
  leading,
  actions,
  area,
  section,
  headline,
  cinematic = false,
  children,
}: AppTopbarProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <header>
      <div className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-line bg-paper/90 px-4 backdrop-blur-md sm:px-6 lg:px-10">
        <div className="flex min-w-0 items-center gap-2">
          <IconButton onClick={onOpenMenu} aria-label="Abrir menu" className="-ml-1.5 lg:hidden">
            <Menu className="size-4" aria-hidden="true" />
          </IconButton>
          <p className="trp-caps hidden min-w-0 truncate text-ink-tertiary sm:block">
            SIVA{area ? ` / ${area}` : ''} / <span className="text-ink">{title}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          {leading}
          <ThemeToggle />
        </div>
      </div>

      <div
        className={cn(
          'relative isolate overflow-hidden border-b border-line px-4 py-10 sm:px-6 lg:px-10 lg:py-14',
          cinematic && 'dark bg-black text-ink',
        )}
      >
        {cinematic ? (
          <div
            className="absolute inset-y-0 right-0 -z-20 w-full [mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.6)_30%,#000_70%)] sm:w-[70%]"
            aria-hidden="true"
          >
            <video
              className="size-full object-cover"
              src={prefersReducedMotion ? `${HEADER_VIDEO}#t=0.1` : HEADER_VIDEO}
              autoPlay={!prefersReducedMotion}
              loop
              muted
              playsInline
              preload={prefersReducedMotion ? 'metadata' : 'auto'}
              tabIndex={-1}
            />
            <div className="absolute inset-0 bg-black/55 sm:bg-black/35" />
          </div>
        ) : null}
        <div className="trp-grid-bg" aria-hidden="true" />

        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="min-w-0 max-w-3xl">
            <p className="trp-label">
              {section ? `${section} / ` : ''}
              {title}
            </p>
            <h1 className="trp-headline mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {headline ?? title}
            </h1>
            {description ? (
              <p className="mt-4 max-w-2xl text-lg text-ink-secondary">{description}</p>
            ) : null}
          </div>

          {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
        </div>

        {children}
      </div>
    </header>
  );
}
