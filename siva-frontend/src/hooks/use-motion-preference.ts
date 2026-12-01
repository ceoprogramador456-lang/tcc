import { useCallback, useSyncExternalStore } from 'react';

import {
  applyMotionPreference,
  readMotionPreference,
  saveMotionPreference,
} from '../theme/motion';
import type { MotionPreference } from '../theme/motion';

let current: MotionPreference | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): MotionPreference {
  current ??= readMotionPreference();
  return current;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useMotionPreference(): {
  preference: MotionPreference;
  setPreference: (next: MotionPreference) => void;
} {
  const preference = useSyncExternalStore(subscribe, getSnapshot, () => 'system' as const);

  const setPreference = useCallback((next: MotionPreference) => {
    current = next;
    saveMotionPreference(next);
    applyMotionPreference(next);
    listeners.forEach((listener) => listener());
  }, []);

  return { preference, setPreference };
}
