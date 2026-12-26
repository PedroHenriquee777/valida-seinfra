export type SearchParams = Promise<{
  [key: string]: string | string[] | undefined;
}>;

// quando o mesmo parâmetro aparece mais de uma vez na URL, considera o primeiro
export function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function parsePage(value: string | undefined) {
  if (!value || !/^\d+$/.test(value)) return 1;

  const page = Number(value);

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function parseIsoDate(value: string | undefined) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";

  const date = new Date(`${value}T00:00:00Z`);
  const isRealDate =
    !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);

  return isRealDate ? value : "";
}
