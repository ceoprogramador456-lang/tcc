import { Link } from 'react-router-dom';

import { BrandLogo } from '../components/brand/BrandLogo';
import { buttonStyles } from '../components/ui/button-styles';
import { ShowcaseWall } from '../features/showcase/ShowcaseWall';

/** Página só com a parede 3D de avaliações descendo e subindo, sobre o fundo da marca. */
export default function ShowcasePage() {
  return (
    <div className="relative h-dvh overflow-hidden bg-paper text-ink">
      <ShowcaseWall />

      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5">
        <Link to="/" aria-label="SIVA — página inicial" className="rounded-sm">
          <BrandLogo className="h-8 w-auto" />
        </Link>

        <Link to="/login" className={buttonStyles('ink', 'md')}>
          Área do cliente
        </Link>
      </header>

      <h1 className="sr-only">Avaliações do SIVA</h1>

      {/* Aviso: os textos são de exemplo (ver features/showcase/reviews.ts). */}
      <p className="absolute inset-x-0 bottom-4 z-10 text-center text-sm text-ink-tertiary">
        Avaliações de exemplo
      </p>
    </div>
  );
}
