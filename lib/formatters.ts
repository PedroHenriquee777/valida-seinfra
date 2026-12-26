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

export function formatPhone(value: string): string {
  return onlyDigits(value)
    .slice(0, 11)
    .replace(/^(\d{2})(\d)/, "$1 $2")
    .replace(/(\d{4,5})(\d{4})$/, "$1-$2");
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

const MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

export function formatDayMonth(isoDate: string): string {
  const [, month, day] = isoDate.split("-");

  return `${day} ${MONTHS[Number(month) - 1]}`;
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

const pad = (value: number) => String(value).padStart(2, "0");

function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// converte uma data para AAAA-MM-DDTHH:mm
export function toIsoDateTime(date: Date): string {
  return `${toIsoDate(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// data/hora (AAAA-MM-DDTHH:mm) de "N dias atrás" no horário informado;
// usada para montar dados que caiam dentro do período filtrado
export function getPeriodDateTime(daysAgo: number, time: string): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);

  return `${toIsoDate(date)}T${time}`;
}

// "Hoje, 10:40" e "Ontem, 09:02"; de dias anteriores em diante, a data completa
export function formatRelativeDateTime(isoDateTime: string): string {
  const [date, time = ""] = isoDateTime.split("T");
  const hour = time.slice(0, 5);

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date === toIsoDate(today)) return `Hoje, ${hour}`;
  if (date === toIsoDate(yesterday)) return `Ontem, ${hour}`;

  return formatDateTime(isoDateTime);
}
