export type SearchParams = Promise<{
  [key: string]: string | string[] | undefined;
}>;

// quando o mesmo parâmetro aparece mais de uma vez na URL, considera o primeiro
export function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
