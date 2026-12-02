import type { CSSProperties } from 'react';

import type { TagColor } from '../../components/ui/Tag';
import { cn } from '../../utils/cn';
import { REVIEWS } from './reviews';
import type { Review } from './reviews';

const COLUMNS = 7;

/* Durações e atrasos fixos por coluna: velocidades diferentes dão profundidade, sem aleatoriedade. */
const DURATIONS = [58, 74, 64, 80, 66, 72, 60];
const DELAYS = [0, -22, -9, -35, -15, -28, -4];

/* Avatar de iniciais no par fundo + texto da cor semântica (sem fotos de pessoas). */
const AVATAR: Record<TagColor, string> = {
  green: 'bg-tag-green-bg text-tag-green-text',
  red: 'bg-tag-red-bg text-tag-red-text',
  orange: 'bg-tag-orange-bg text-tag-orange-text',
  yellow: 'bg-tag-yellow-bg text-tag-yellow-text',
  blue: 'bg-tag-blue-bg text-tag-blue-text',
  gray: 'bg-tag-gray-bg text-tag-gray-text',
  turquoise: 'bg-tag-turquoise-bg text-tag-turquoise-text',
  purple: 'bg-tag-purple-bg text-tag-purple-text',
};

function initials(name: string): string {
  const parts = name.split(' ').filter(Boolean);
  return `${parts[0]?.[0] ?? ''}${parts.at(-1)?.[0] ?? ''}`.toUpperCase();
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="trp-wall-item">
      <figure className="rounded-lg border border-line bg-paper2 p-4">
        <figcaption className="flex items-center gap-3">
          <span
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
              AVATAR[review.color],
            )}
          >
            {initials(review.name)}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-semibold text-ink">{review.name}</span>
            <span className="block truncate text-sm text-ink-tertiary">{review.role}</span>
            <span className="block truncate text-sm text-ink-light">{review.handle}</span>
          </span>
        </figcaption>
        <blockquote className="mt-3 text-base font-medium text-ink">{review.quote}</blockquote>
      </figure>
    </div>
  );
}

/** Lista de cada coluna: as mesmas avaliações, começando em pontos diferentes para a parede não repetir linhas. */
function columnReviews(column: number): Review[] {
  const offset = (column * 5) % REVIEWS.length;
  return [...REVIEWS.slice(offset), ...REVIEWS.slice(0, offset)];
}

/**
 * Parede 3D de avaliações em movimento contínuo: as colunas alternam entre descer e subir, e
 * passar o mouse numa coluna a pausa. Decorativa: o texto é repetido na trilha (necessário para o
 * laço), então o conjunto fica oculto dos leitores de tela, que recebem a lista uma única vez em
 * `sr-only`.
 */
export function ShowcaseWall() {
  return (
    <>
      <ul className="sr-only">
        {REVIEWS.map((review) => (
          <li key={review.id}>
            {review.name}, {review.role}: {review.quote}
          </li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="trp-wall-stage absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      >
        <div className="trp-wall">
          {Array.from({ length: COLUMNS }, (_, column) => {
            const reviews = columnReviews(column);
            return (
              <div
                key={column}
                className="trp-wall-col"
                data-direction={column % 2 === 0 ? 'down' : 'up'}
              >
                <div
                  className="trp-wall-track"
                  style={
                    {
                      '--wall-duration': `${DURATIONS[column]}s`,
                      '--wall-delay': `${DELAYS[column]}s`,
                    } as CSSProperties
                  }
                >
                  {[...reviews, ...reviews].map((review, index) => (
                    <ReviewCard key={`${review.id}-${index}`} review={review} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
