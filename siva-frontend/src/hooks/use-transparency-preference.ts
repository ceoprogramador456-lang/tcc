import { useCallback, useSyncExternalStore } from 'react';

import {
  applyTransparencyPreference,
  readTransparencyPreference,
  saveTransparencyPreference,
} from '../theme/transparency';
import type { TransparencyPreference } from '../theme/transparency';

let current: TransparencyPreference | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): TransparencyPreference {
  current ??= readTransparencyPreference();
  return current;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTransparencyPreference(): {
  preference: TransparencyPreference;
  setPreference: (next: TransparencyPreference) => void;
} {
  const preference = useSyncExternalStore(subscribe, getSnapshot, () => 'system' as const);

  const setPreference = useCallback((next: TransparencyPreference) => {
    current = next;
    saveTransparencyPreference(next);
    applyTransparencyPreference(next);
    listeners.forEach((listener) => listener());
  }, []);

  return { preference, setPreference };
}
