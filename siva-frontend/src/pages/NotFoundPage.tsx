import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';

import { BrandLogo } from '../components/brand/BrandLogo';
import { buttonStyles } from '../components/ui/button-styles';
import { EmptyState } from '../components/ui/EmptyState';
import { ThemeToggle } from '../components/ui/ThemeToggle';

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-shell px-4 py-12">
      <ThemeToggle className="absolute right-4 top-4" />

      <main className="flex w-full max-w-md flex-col items-center text-center">
        <Link to="/" aria-label="SIVA — voltar ao início" className="rounded-sm">
          <BrandLogo className="h-10 w-auto" />
        </Link>

        <p className="mt-8 text-sm font-medium uppercase tracking-wide text-accent-text">Erro 404</p>

        <div className="mt-4 w-full rounded-md border border-line bg-paper">
          <EmptyState
            icon={SearchX}
            title="Página não encontrada"
            description="O endereço acessado não existe no SIVA. Volte para a página inicial ou entre no sistema."
            action={
              <Link to="/" className={buttonStyles('primary', 'md')}>
                Voltar à página inicial
              </Link>
            }
          />
        </div>
      </main>
    </div>
  );
}
