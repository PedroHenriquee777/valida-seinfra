import { MOCK_MEASUREMENTS } from "./mock-data";
import type { Measurement } from "@/types/measurement"

export const MEASUREMENTS_PAGE_SIZE = 5;

type GetMeasurementsParams = {
    work: string;
    date: string;
    page: number;
};

type GetMeasurementsResult = {
    items: Measurement[];
    total: number;
    page: number;
    totalPages: number;
};

// temporario: substituir pela chamada à API (busca a paginação no backend)
export async function getMeasurements({
    work,
    date,
    page,
}: GetMeasurementsParams): Promise<GetMeasurementsResult> {
  const filtered = MOCK_MEASUREMENTS.filter(
    (measurement) =>
      (work === "" || measurement.work.id === work) &&
      (date === "" || measurement.date === date),
  );

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / MEASUREMENTS_PAGE_SIZE));

  // NaN e Infinity caem na primeira página
  const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);

  const start = (currentPage - 1) * MEASUREMENTS_PAGE_SIZE;
  const end = start + MEASUREMENTS_PAGE_SIZE;

  return {
    items: filtered.slice(start, end),
    total,
    page: currentPage,
    totalPages,
  };
}