/**
 * Tema claro/escuro.
 *
 * A preferência (`light`, `dark` ou `system`) fica em `localStorage`, com fallback quando o
 * armazenamento está bloqueado. O tema resolvido vira uma classe no <html> (`.light` / `.dark`),
 * que seleciona os tokens de `index.css`.
 */

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'siva.theme';

const DARK_QUERY = '(prefers-color-scheme: dark)';

/** Cor do shell (`--bg-shell`) em cada tema, para a barra do navegador no celular. */
const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: '#f9f9f9',
  dark: '#191919',
};

function isPreference(value: string | null): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

export function readPreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isPreference(stored)) return stored;
  } catch {
    /* armazenamento indisponível: segue o sistema */
  }
  return 'system';
}

export function savePreference(preference: ThemePreference): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    /* sem persistência: a escolha vale só nesta sessão */
  }
}

export function systemTheme(): ResolvedTheme {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  return preference === 'system' ? systemTheme() : preference;
}

export function applyTheme(theme: ResolvedTheme): void {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(theme);

  document
    .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLORS[theme]);
}

export { DARK_QUERY };
