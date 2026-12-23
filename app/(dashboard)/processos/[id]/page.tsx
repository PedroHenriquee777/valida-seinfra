import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProcessDocumentsTable } from "@/components/processes/process-documents-table";
import { ProcessHistory } from "@/components/processes/process-history";
import { ProcessTabs } from "@/components/processes/process-tabs";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Pagination } from "@/components/shared/pagination";
import {
  getProcessDocuments,
  getProcessHistory,
  HISTORY_EVENT_TYPES,
  PROCESS_TAB_QUERY,
} from "@/lib/processes";
import { firstValue, parsePage, type SearchParams } from "@/lib/search-params";
import type { HistoryEventFilter, ProcessTab } from "@/types/process";

export const metadata: Metadata = {
  title: "Processos | ValidaSEINFRA",
};

function parseTab(value: string | undefined): ProcessTab {
  return value === PROCESS_TAB_QUERY.history ? "history" : "documents";
}

function parseEventType(value: string | undefined): HistoryEventFilter {
  return HISTORY_EVENT_TYPES.find((type) => type === value) ?? "";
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

  const search = firstValue(query.search)?.trim() ?? "";
  const type = parseEventType(firstValue(query.type));
  const events = tab === "history" ? await getProcessHistory(id, { search, type }) : [];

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
        <div className="mt-6">
          <ProcessHistory basePath={basePath} events={events} defaultValues={{ search, type }} />
        </div>
      )}
    </main>
  );
}
