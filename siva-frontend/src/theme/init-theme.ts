import { applyMotionPreference, readMotionPreference } from './motion';
import { applyTransparencyPreference, readTransparencyPreference } from './transparency';
import { applyTheme, readPreference, resolveTheme } from './theme';

/**
 * Aplica tema, movimento e transparência antes do primeiro render, para a página não piscar no
 * tema errado nem animar contra a preferência. Importado primeiro em `main.tsx` (módulo, sem
 * script inline, compatível com CSP).
 */
applyTheme(resolveTheme(readPreference()));
applyMotionPreference(readMotionPreference());
applyTransparencyPreference(readTransparencyPreference());
