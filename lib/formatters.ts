export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

// padroniza textos para comparação em buscas (sem espaços extras e sem diferença de caixa)
export function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

export function formatCnpj(value: string): string {
  return onlyDigits(value)
    .slice(0, 14)
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

export function formatCode(value: string): string {
  return onlyDigits(value).slice(0, 6);
}

export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");

  return `${day}/${month}/${year}`;
}

// recebe AAAA-MM-DDTHH:mm e devolve DD/MM/AAAA HH:mm
export function formatDateTime(isoDateTime: string): string {
  const [date, time = ""] = isoDateTime.split("T");

  return `${formatDate(date)} ${time.slice(0, 5)}`.trim();
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}