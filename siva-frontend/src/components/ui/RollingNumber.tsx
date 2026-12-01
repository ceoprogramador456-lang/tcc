import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

import { cn } from '../../utils/cn';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

/** Uma coluna de 0 a 9 que desliza até o algarismo; nasce em zero e rola ao montar. */
function DigitColumn({ digit, order }: { digit: number; order: number }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <span className="trp-roll-digit">
      <span
        className="trp-roll-strip"
        style={{ '--d': ready ? digit : 0, '--roll-order': order } as CSSProperties}
      >
        {DIGITS.map((value) => (
          <span key={value}>{value}</span>
        ))}
      </span>
    </span>
  );
}

interface RollingNumberProps {
  /** Texto já formatado, p.ex. "1.234,5". O que não é algarismo fica parado. */
  value: string;
  className?: string;
}

/**
 * Número com dígitos que rolam, como um odômetro (Trama DS). Entra rolando de zero e, ao mudar o
 * valor, rola de novo. As colunas são identificadas pela posição a partir da direita, então só a
 * coluna nova entra quando o número ganha uma casa. Leitores de tela leem o texto inteiro, e com
 * "reduzir movimento" no sistema as colunas não deslizam (CSS).
 */
export function RollingNumber({ value, className }: RollingNumberProps) {
  const chars = [...value];

  return (
    <span className={cn('trp-roll', className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="trp-roll-face">
        {chars.map((char, index) => {
          const fromRight = chars.length - index;
          return /\d/.test(char) ? (
            <DigitColumn key={`d${fromRight}`} digit={Number(char)} order={index} />
          ) : (
            <span key={`c${fromRight}`} className="trp-roll-char">
              {char === ' ' ? ' ' : char}
            </span>
          );
        })}
      </span>
    </span>
  );
}
