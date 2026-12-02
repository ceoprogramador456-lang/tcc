/**
 * Lê a data de expiração (`exp`) de um JWT, só para exibição.
 *
 * O token é decodificado sem verificar a assinatura: quem valida o acesso é sempre o back-end.
 * Devolve `null` se o token não tiver o formato esperado.
 */
export function readTokenExpiry(token: string): Date | null {
  const payload = token.split('.')[1];
  if (!payload) return null;

  try {
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='));
    const claims: unknown = JSON.parse(json);

    if (typeof claims !== 'object' || claims === null || !('exp' in claims)) return null;
    const exp = (claims as { exp: unknown }).exp;
    return typeof exp === 'number' ? new Date(exp * 1000) : null;
  } catch {
    return null;
  }
}
