import { ChevronLeft, History } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProcessDocumentsTable } from "@/components/processes/process-documents-table";
import { ProcessTabs } from "@/components/processes/process-tabs";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Pagination } from "@/components/shared/pagination";
import { getProcessDocuments, PROCESS_TAB_QUERY } from "@/lib/processes";
import { firstValue, parsePage, type SearchParams } from "@/lib/search-params";
import type { ProcessTab } from "@/types/process";

export const metadata: Metadata = {
  title: "Processos | ValidaSEINFRA",
};

function parseTab(value: string | undefined): ProcessTab {
  return value === PROCESS_TAB_QUERY.history ? "history" : "documents";
}

function HistoryPlaceholder() {
  return (
    // TEMPORÁRIO: construir o histórico do processo quando o figma dele existir.
    <div className="mt-6 flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
      <History aria-hidden className="size-10 text-muted-foreground" />
      <p className="font-bold text-primary">Histórico indisponível</p>
      <p className="text-sm text-muted-foreground">
        As movimentações do processo aparecerão aqui.
      </p>
    </div>
  );
}

export default async function ProcessPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: SearchParams;
}) {
  const { id } = await params;
  const query = await searchParams;

  const tab = parseTab(firstValue(query.tab));
  const requestedPage = parsePage(firstValue(query.page));

  const process = await getProcessDocuments(id, requestedPage);

  if (!process) notFound();

  const { work, items, total, page, totalPages } = process;
  const basePath = `/processos/${encodeURIComponent(id)}`;

  return (
    <main className="w-full flex-1 bg-background px-4 py-6 sm:px-8 sm:py-8">
      <Link
        href="/inicio"
        className="inline-flex h-9 cursor-pointer items-center justify-center gap-1 rounded-sm border-[1.5px] border-blue-600 bg-card px-4 text-sm font-medium text-blue-600 hover:bg-blue-600/10"
      >
        <ChevronLeft aria-hidden className="size-4" />
        Voltar
      </Link>

      <div className="mt-4 rounded-lg border border-card-border bg-card p-4 sm:p-5">
        <Breadcrumb current={work} />

        <h1 className="mt-1 text-2xl font-bold text-primary">Processos</h1>

        <ProcessTabs basePath={basePath} current={tab} />
      </div>

      {tab === "documents" ? (
        <>
          <div className="mt-6">
            <ProcessDocumentsTable items={items} />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-gray-800">
              Mostrando {items.length} de {total}
            </p>

            <Pagination page={page} totalPages={totalPages} basePath={basePath} query={{}} />
          </div>
        </>
      ) : (
        <HistoryPlaceholder />
      )}
    </main>
  );
}
