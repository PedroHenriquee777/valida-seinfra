import type { Metadata } from "next";

import { MeasurementFilters } from "@/components/measurements/measurement-filters";
import { MeasurementsTable } from "@/components/measurements/measurements-table";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Pagination } from "@/components/shared/pagination";
import { Button } from "@/components/ui/button";
import { getMeasurements } from "@/lib/measurements";
import { firstValue, parseIsoDate, type SearchParams } from "@/lib/search-params";
import { getWorkOptions } from "@/lib/works";
import type { MeasurementWork } from "@/types/measurement";

export const metadata: Metadata = {
  title: "Medições | ValidaSEINFRA",
};

function parseWork(value: string | undefined, works: MeasurementWork[]) {
  return value && works.some(({ id }) => id === value) ? value : "";
}

export default async function MeasurementsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const works = await getWorkOptions();

  const work = parseWork(firstValue(params.work), works);
  const date = parseIsoDate(firstValue(params.date));
  const requestedPage = Number(firstValue(params.page)) || 1;

  const { items, total, page, totalPages } = await getMeasurements({
    work,
    date,
    page: requestedPage,
  });

  // filtros ativos, repassados à paginação para não se perderem ao trocar de página
  const query: Record<string, string> = {};
  if (work) query.work = work;
  if (date) query.date = date;

  return (
    <main className="w-full flex-1 bg-background px-4 py-6 sm:px-8 sm:py-8">
      <section
        aria-label="Filtros"
        className="rounded-lg border border-card-border bg-card p-4 sm:p-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Breadcrumb current="Medições" />

            <h1 className="mt-1 text-2xl font-bold text-primary">Medições</h1>
          </div>

          <Button
            type="button"
            // TEMPORÁRIO: levar para o cadastro de medição quando ele existir.
            className="h-9 cursor-pointer rounded-sm bg-blue-600 px-6 text-sm text-white hover:bg-blue-600/90"
          >
            Criar Medição
          </Button>
        </div>

        <MeasurementFilters works={works} defaultWork={work} defaultDate={date} />
      </section>

      <div className="mt-4">
        <MeasurementsTable items={items} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-gray-800">
          Mostrando {items.length} de {total} {total === 1 ? "registro" : "registros"}
        </p>

        <Pagination page={page} totalPages={totalPages} basePath="/medicoes" query={query} />
      </div>
    </main>
  );
}
