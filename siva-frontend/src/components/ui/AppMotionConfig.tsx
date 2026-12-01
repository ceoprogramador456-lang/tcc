import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

import { useMotionPreference } from '../../hooks/use-motion-preference';

/** Faz as animações do `motion` respeitarem a preferência de movimento escolhida em Configurações. */
export function AppMotionConfig({ children }: { children: ReactNode }) {
  const { preference } = useMotionPreference();

  return (
    <MotionConfig reducedMotion={preference === 'reduce' ? 'always' : 'user'}>{children}</MotionConfig>
  );
}
