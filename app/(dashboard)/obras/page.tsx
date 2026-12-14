import type { Metadata } from "next";

import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Pagination } from "@/components/shared/pagination";
import { Button } from "@/components/ui/button";
import { WorkFilters } from "@/components/works/work-filters";
import { WorksTable } from "@/components/works/works-table";
import { firstValue, type SearchParams } from "@/lib/search-params";
import { getCompanyOptions } from "@/lib/companies";
import { getWorks } from "@/lib/works";
import type { WorkCompany } from "@/types/work";

export const metadata: Metadata = {
  title: "Obras | ValidaSEINFRA",
};

const ALL_COMPANIES = "all";

function parseCompany(value: string | undefined, companies: WorkCompany[]) {
  return value && companies.some(({ id }) => id === value) ? value : ALL_COMPANIES;
}

function parseDate(value: string | undefined) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";

  const date = new Date(`${value}T00:00:00Z`);
  // datas inexistentes são inválidas ou "transbordam" para outro dia (ex.: 2026-02-30)
  const isRealDate =
    !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);

  return isRealDate ? value : "";
}

export default async function WorksPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const companies = await getCompanyOptions();

  const company = parseCompany(firstValue(params.company), companies);
  const date = parseDate(firstValue(params.date));
  const search = firstValue(params.search)?.trim() ?? "";
  const requestedPage = Number(firstValue(params.page)) || 1;

  const { items, total, page, totalPages } = await getWorks({
    company,
    date,
    search,
    page: requestedPage,
  });

  // filtros ativos, repassados à paginação para não se perderem ao trocar de página
  const query: Record<string, string> = {};
  if (company !== ALL_COMPANIES) query.company = company;
  if (date) query.date = date;
  if (search) query.search = search;

  return (
    <main className="w-full flex-1 bg-background px-4 py-6 sm:px-8 sm:py-8">
      <section
        aria-label="Filtros"
        className="rounded-lg border border-card-border bg-card p-4 sm:p-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Breadcrumb current="Obras" />

            <h1 className="mt-1 text-2xl font-bold text-primary">Obras</h1>
          </div>

          <Button
            type="button"
            // TEMPORÁRIO: levar para o cadastro de obra quando ele existir.
            className="h-9 cursor-pointer rounded-sm bg-blue-600 px-6 text-sm text-white hover:bg-blue-600/90"
          >
            Criar Obra
          </Button>
        </div>

        <WorkFilters
          companies={companies}
          defaultValues={{ company, date, search }}
        />
      </section>

      <div className="mt-4">
        <WorksTable items={items} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-gray-800">
          Mostrando {items.length} de {total} {total === 1 ? "registro" : "registros"}
        </p>

        <Pagination page={page} totalPages={totalPages} basePath="/obras" query={query} />
      </div>
    </main>
  );
}
