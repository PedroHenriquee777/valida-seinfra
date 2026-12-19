import type { Metadata } from "next";

import { AuditFilters } from "@/components/audit/audit-filters";
import { AuditTable } from "@/components/audit/audit-table";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Pagination } from "@/components/shared/pagination";
import {
  AUDIT_ACTIONS,
  AUDIT_DEFAULT_PERIOD,
  AUDIT_PERIODS,
  getAuditLogs,
} from "@/lib/audit";
import { firstValue, type SearchParams } from "@/lib/search-params";
import type { AuditActionFilter, AuditPeriod } from "@/types/audit";

export const metadata: Metadata = {
  title: "Auditoria | ValidaSEINFRA",
};

function parseAction(value: string | undefined): AuditActionFilter {
  return AUDIT_ACTIONS.find((action) => action === value) ?? "";
}

function parsePeriod(value: string | undefined): AuditPeriod {
  return AUDIT_PERIODS.find((period) => period === value) ?? AUDIT_DEFAULT_PERIOD;
}

export default async function AuditPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  const search = firstValue(params.search)?.trim() ?? "";
  const action = parseAction(firstValue(params.action));
  const period = parsePeriod(firstValue(params.period));
  const requestedPage = Number(firstValue(params.page)) || 1;

  const { items, total, page, totalPages } = await getAuditLogs({
    search,
    action,
    period,
    page: requestedPage,
  });

  // filtros ativos, repassados à paginação para não se perderem ao trocar de página
  const query: Record<string, string> = {};
  if (search) query.search = search;
  if (action) query.action = action;
  if (period !== AUDIT_DEFAULT_PERIOD) query.period = period;

  return (
    <main className="w-full flex-1 bg-background px-4 py-6 sm:px-8 sm:py-8">
      <div className="rounded-lg border border-card-border bg-card p-4 sm:p-5">
        <Breadcrumb current="Auditoria" />

        <h1 className="mt-1 text-2xl font-bold text-primary">Auditoria</h1>

        <section aria-label="Filtros" className="mt-4">
          <AuditFilters defaultValues={{ search, action, period }} />
        </section>
      </div>

      <div className="mt-4">
        <AuditTable items={items} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-gray-800">
          Mostrando {items.length} de {total} {total === 1 ? "registro" : "registros"}
        </p>

        <Pagination page={page} totalPages={totalPages} basePath="/auditoria" query={query} />
      </div>
    </main>
  );
}
