/**
 * Preferência de transparência.
 *
 * `system` mantém o vidro (Liquid Glass), exceto quando o aparelho pede menos transparência
 * (`prefers-reduced-transparency`); `reduce` troca o vidro por superfícies sólidas. A escolha fica
 * em `localStorage` (com fallback) e vira a classe `reduce-transparency` no <html>, tratada em
 * `styles/glass.css` e `styles/bento.css`.
 */

export type TransparencyPreference = 'system' | 'reduce';

export const TRANSPARENCY_STORAGE_KEY = 'siva.transparency';

export function readTransparencyPreference(): TransparencyPreference {
  try {
    return window.localStorage.getItem(TRANSPARENCY_STORAGE_KEY) === 'reduce' ? 'reduce' : 'system';
  } catch {
    return 'system';
  }
}

export function saveTransparencyPreference(preference: TransparencyPreference): void {
  try {
    window.localStorage.setItem(TRANSPARENCY_STORAGE_KEY, preference);
  } catch {
    /* sem persistência: a escolha vale só nesta sessão */
  }
}

export function applyTransparencyPreference(preference: TransparencyPreference): void {
  document.documentElement.classList.toggle('reduce-transparency', preference === 'reduce');
}
