/**
 * Número da tela na navegação ("02"), igual ao número mostrado na barra lateral. A raiz de uma área
 * (`end`) só corresponde ao caminho exato; as demais, ao caminho e às subpáginas (p.ex. a ficha
 * de uma empresa fica com o número de Empresas). Fora da navegação (Configurações), sem número.
 */
export function sectionNumber(
  pathname: string,
  items: ReadonlyArray<{ to: string; end?: boolean }>,
): string | undefined {
  const index = items.findIndex((item) =>
    item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`),
  );
  return index < 0 ? undefined : String(index + 1).padStart(2, '0');
}
