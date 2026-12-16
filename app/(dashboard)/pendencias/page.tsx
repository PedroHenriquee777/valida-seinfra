import type { Metadata } from "next";

import { StatCard } from "@/components/dashboard/stat-card";
import { PendenciesTable } from "@/components/pendencies/pendencies-table";
import { PendencyFilters } from "@/components/pendencies/pendency-filters";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Pagination } from "@/components/shared/pagination";
import {
  getDepartmentOptions,
  getPendencies,
  getPendencyStats,
  PENDENCY_STATUSES,
} from "@/lib/pendencies";
import { firstValue, parseIsoDate, type SearchParams } from "@/lib/search-params";
import type { StatColor } from "@/types/dashboard";
import type { PendencyStatus, PendencyStatusFilter } from "@/types/pendency";

export const metadata: Metadata = {
  title: "Pendências | ValidaSEINFRA",
};

const STAT_CARDS: { status: PendencyStatus; label: string; color: StatColor }[] = [
  { status: "approved", label: "Aprovadas", color: "green" },
  { status: "rejected", label: "Reprovadas", color: "red" },
  { status: "in_review", label: "Em nova análise", color: "blue" },
  { status: "awaiting_correction", label: "Aguardando correção", color: "orange" },
  { status: "new_version_sent", label: "Novas versões enviadas", color: "purple" },
];

function parseDepartment(value: string | undefined, departments: string[]) {
  return departments.find((department) => department === value) ?? "";
}

function parseStatus(value: string | undefined): PendencyStatusFilter {
  return PENDENCY_STATUSES.find((status) => status === value) ?? "";
}

export default async function PendenciesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const departments = await getDepartmentOptions();

  const search = firstValue(params.search)?.trim() ?? "";
  const department = parseDepartment(firstValue(params.department), departments);
  const status = parseStatus(firstValue(params.status));
  const date = parseIsoDate(firstValue(params.date));
  const requestedPage = Number(firstValue(params.page)) || 1;

  const [stats, { items, total, page, totalPages }] = await Promise.all([
    getPendencyStats(),
    getPendencies({ search, department, status, date, page: requestedPage }),
  ]);

  // filtros ativos, repassados à paginação para não se perderem ao trocar de página
  const query: Record<string, string> = {};
  if (search) query.search = search;
  if (department) query.department = department;
  if (status) query.status = status;
  if (date) query.date = date;

  return (
    <main className="w-full flex-1 bg-background px-4 py-6 sm:px-8 sm:py-8">
      <div className="rounded-lg border border-card-border bg-card p-4 sm:p-5">
        <Breadcrumb current="Pendências" />

        <h1 className="mt-1 text-2xl font-bold text-primary">Pendências</h1>
      </div>

      <section
        aria-label="Resumo das pendências"
        className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5"
      >
        {STAT_CARDS.map(({ status: cardStatus, label, color }) => (
          <StatCard
            key={cardStatus}
            value={stats[cardStatus]}
            label={label}
            color={color}
            className="text-center last:col-span-2 lg:last:col-span-1"
          />
        ))}
      </section>

      <section
        aria-label="Filtros"
        className="mt-4 rounded-lg border border-card-border bg-card p-4 sm:p-5"
      >
        <PendencyFilters
          departments={departments}
          defaultValues={{ search, department, status, date }}
        />
      </section>

      <div className="mt-4">
        <PendenciesTable items={items} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-gray-800">
          Mostrando {items.length} de {total} {total === 1 ? "registro" : "registros"}
        </p>

        <Pagination page={page} totalPages={totalPages} basePath="/pendencias" query={query} />
      </div>
    </main>
  );
}
