import type { Metadata } from "next";
import Link from "next/link";

import { CompaniesTable } from "@/components/companies/companies-table";
import { CompanyFilters } from "@/components/companies/company-filters";
import { Pagination } from "@/components/shared/pagination";
import { Button } from "@/components/ui/button";
import { getCompanies, type CompanyStatusFilter } from "@/lib/companies";

export const metadata: Metadata = {
  title: "Empresas | ValidaSEINFRA",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parseStatus(value: string | undefined): CompanyStatusFilter {
  return value === "active" || value === "inactive" ? value : "all";
}

export default async function CompaniesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  const search = firstValue(params.search)?.trim() ?? "";
  const status = parseStatus(firstValue(params.status));
  const requestedPage = Number(firstValue(params.page)) || 1;

  const { items, total, page, totalPages } = await getCompanies({
    search,
    status,
    page: requestedPage,
  });

  // filtros ativos, repassados à paginação para não se perderem ao trocar de página
  const query: Record<string, string> = {};
  if (search) query.search = search;
  if (status !== "all") query.status = status;

  return (
    <main className="w-full flex-1 bg-background px-4 py-6 sm:px-8 sm:py-8">
      <section
        aria-label="Filtros"
        className="rounded-lg border border-card-border bg-card p-4 sm:p-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <nav aria-label="Você está aqui" className="flex items-center gap-1 text-xs">
              <Link href="/inicio" className="font-semibold text-gray-800 hover:underline">
                Início
              </Link>
              <span aria-hidden className="text-muted-foreground">&gt;</span>
              <span aria-current="page" className="text-blue-600 underline">
                Empresas
              </span>
            </nav>

            <h1 className="mt-1 text-2xl font-bold text-primary">Empresas</h1>
          </div>

          <Button
            type="button"
            // TEMPORÁRIO: levar para o cadastro de empresa quando ele existir.
            className="h-9 cursor-pointer rounded-sm bg-blue-600 px-10 text-sm text-white hover:bg-blue-600/90"
          >
            Adicionar
          </Button>
        </div>

        <CompanyFilters defaultSearch={search} defaultStatus={status} total={total} />
      </section>

      <section className="mt-4">
        <h2 className="mb-3 text-base font-bold text-gray-800">Lista de empresas</h2>
        <CompaniesTable items={items} />
      </section>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-gray-800">
          Mostrando {items.length} de {total} {total === 1 ? "empresa" : "empresas"}
        </p>

        <Pagination page={page} totalPages={totalPages} basePath="/empresas" query={query} />
      </div>
    </main>
  );
}
