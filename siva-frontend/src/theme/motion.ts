/**
 * Preferência de movimento.
 *
 * `system` segue a opção "reduzir movimento" do aparelho; `reduce` força a interface a reduzir
 * animações mesmo sem essa opção. A escolha fica em `localStorage` (com fallback) e vira a classe
 * `reduce-motion` no <html>, tratada em `styles/motion.css` e em `index.css`.
 */

export type MotionPreference = 'system' | 'reduce';

export const MOTION_STORAGE_KEY = 'siva.motion';

export function readMotionPreference(): MotionPreference {
  try {
    return window.localStorage.getItem(MOTION_STORAGE_KEY) === 'reduce' ? 'reduce' : 'system';
  } catch {
    return 'system';
  }
}

export function saveMotionPreference(preference: MotionPreference): void {
  try {
    window.localStorage.setItem(MOTION_STORAGE_KEY, preference);
  } catch {
    /* sem persistência: a escolha vale só nesta sessão */
  }
}

export function applyMotionPreference(preference: MotionPreference): void {
  document.documentElement.classList.toggle('reduce-motion', preference === 'reduce');
}
