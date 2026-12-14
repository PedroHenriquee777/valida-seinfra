export type SearchParams = Promise<{
  [key: string]: string | string[] | undefined;
}>;

// quando o mesmo parâmetro aparece mais de uma vez na URL, considera o primeiro
export function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

// retorna a data (AAAA-MM-DD) somente se ela existir de fato, senão ""
export function parseIsoDate(value: string | undefined) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";

  const date = new Date(`${value}T00:00:00Z`);
  // datas inexistentes são inválidas ou "transbordam" para outro dia (ex.: 2026-02-30)
  const isRealDate =
    !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);

  return isRealDate ? value : "";
}
