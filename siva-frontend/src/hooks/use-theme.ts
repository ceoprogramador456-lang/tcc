import { useCallback, useSyncExternalStore } from 'react';

import {
  DARK_QUERY,
  applyTheme,
  readPreference,
  resolveTheme,
  savePreference,
} from '../theme/theme';
import type { ResolvedTheme, ThemePreference } from '../theme/theme';

/* Estado de tema fora do React: o toggle pode existir em mais de um lugar da tela. */
let preference: ThemePreference | null = null;
const listeners = new Set<() => void>();

function currentPreference(): ThemePreference {
  preference ??= readPreference();
  return preference;
}

function notify(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  const media = window.matchMedia(DARK_QUERY);
  const onSystemChange = (): void => {
    if (currentPreference() !== 'system') return;
    applyTheme(resolveTheme('system'));
    notify();
  };
  media.addEventListener('change', onSystemChange);

  return () => {
    listeners.delete(listener);
    media.removeEventListener('change', onSystemChange);
  };
}

function getResolved(): ResolvedTheme {
  return resolveTheme(currentPreference());
}

/* Snapshot em texto (estável para o React): muda quando a preferência OU o tema resolvido mudam. */
function getSnapshot(): string {
  return `${currentPreference()}|${getResolved()}`;
}

export interface UseTheme {
  /** Tema efetivamente aplicado (já resolvido a partir do sistema). */
  theme: ResolvedTheme;
  preference: ThemePreference;
  setPreference: (next: ThemePreference) => void;
  /** Alterna entre claro e escuro; a escolha passa a ser explícita. */
  toggle: () => void;
}

export function useTheme(): UseTheme {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => 'system|light');
  const [currentPref, theme] = snapshot.split('|') as [ThemePreference, ResolvedTheme];

  const setPreference = useCallback((next: ThemePreference) => {
    preference = next;
    savePreference(next);
    applyTheme(resolveTheme(next));
    notify();
  }, []);

  const toggle = useCallback(() => {
    setPreference(getResolved() === 'dark' ? 'light' : 'dark');
  }, [setPreference]);

  return { theme, preference: currentPref, setPreference, toggle };
}
