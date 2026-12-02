import { useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { BrandLogo } from '../components/brand/BrandLogo';
import { SkeletonText } from '../components/ui/Skeleton';
import { AuthenticatedPanel } from '../features/auth/components/AuthenticatedPanel';
import { LoginForm } from '../features/auth/components/LoginForm';
import { useAuth } from '../features/auth/hooks/use-auth';

const LOGIN_VIDEO = '/login-agua.mp4';

export default function LoginPage() {
  const { status, user, signIn, signOut } = useAuth();
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  const isCheckingSession = status === 'loading';
  const isAuthenticated = status === 'authenticated' && user !== null;
  const isAdmin = user?.tipo === 'ADMIN';

  // ADMIN vai para a área administrativa; os demais perfis, para o painel operacional.
  useEffect(() => {
    if (isAuthenticated) {
      navigate(isAdmin ? '/admin' : '/painel', { replace: true });
    }
  }, [isAdmin, isAuthenticated, navigate]);

  return (
    // `dark`: o login é sempre escuro (texto e logo brancos), igual nos dois temas.
    <div className="dark relative isolate grid min-h-dvh overflow-hidden bg-black text-ink lg:grid-cols-2">
      {/*
        Vídeo decorativo no lado direito, com a borda esquerda dissolvendo no preto (máscara), sem
        corte seco. Com movimento reduzido fica no primeiro quadro, sem tocar.
      */}
      <div
        className="absolute inset-y-0 right-0 -z-10 hidden w-[68%] [mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.55)_28%,#000_62%)] lg:block"
        aria-hidden="true"
      >
        <video
          className="size-full object-cover"
          src={prefersReducedMotion ? `${LOGIN_VIDEO}#t=0.1` : LOGIN_VIDEO}
          autoPlay={!prefersReducedMotion}
          loop
          muted
          playsInline
          preload={prefersReducedMotion ? 'metadata' : 'auto'}
          tabIndex={-1}
        />
        {/* Véu leve para manter o texto legível sobre o vídeo. */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <main className="relative flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link
            to="/"
            aria-label="SIVA — voltar à página inicial"
            className="inline-block rounded-sm"
          >
            <BrandLogo className="h-14 w-auto" />
          </Link>

          {isCheckingSession ? (
            <div role="status" aria-busy="true" className="mt-12">
              <span className="sr-only">Verificando sua sessão…</span>
              <SkeletonText lines={3} />
            </div>
          ) : isAuthenticated && user ? (
            <div className="mt-12">
              <AuthenticatedPanel user={user} onSignOut={signOut} />
            </div>
          ) : (
            <>
              <h1 className="mt-12 text-2xl font-medium text-ink">Acesse sua conta</h1>
              <p className="mt-2 text-base text-ink-tertiary">
                Entre para acompanhar sua empresa ou administrar o SIVA.
              </p>

              <div className="mt-8">
                <LoginForm onSubmit={signIn} />
              </div>

              <p className="mt-8 text-base text-ink-tertiary">
                O acesso é criado pela administração do SIVA. Se você ainda não tem conta, peça a
                quem administra a plataforma.
              </p>
              <p className="mt-3 text-base text-ink-tertiary">
                <Link to="/" className="font-medium text-ink underline underline-offset-2">
                  Voltar à página inicial
                </Link>
              </p>
            </>
          )}
        </div>
      </main>

      {/* Painel da marca: texto sobre o vídeo, legível pelo degradê. */}
      <aside className="relative hidden items-center px-16 lg:flex">
        <div className="relative max-w-xl">
          <p className="text-5xl font-semibold tracking-tight text-ink">
            A água se move. O controle é seu.
          </p>
          <p className="mt-5 text-lg text-ink-secondary">
            Monitore a vazão, acompanhe os setores da sua operação e tome decisões com mais
            clareza.
          </p>
        </div>
      </aside>
    </div>
  );
}
