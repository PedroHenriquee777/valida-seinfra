import { ChevronRight, ShieldCheck } from "lucide-react";

import { AuditActionIcon } from "@/components/audit/audit-action-icon";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AUDIT_ACTION_LABEL } from "@/lib/audit";
import { formatRelativeDateTime } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { AuditRecord } from "@/types/audit";

type AuditTableProps = {
  items: AuditRecord[];
};

const TITLE_ID = "audit-list-title";

const HEAD_CLASS = "h-12 px-4 font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "px-4 py-3 break-words whitespace-normal";

function describe({ actor, document, work, company}: AuditRecord) {
  const target = work ?? (company ? `Empresa ${company}` : "");
  const details = [document, target].filter(Boolean).join(" - ");

  return details ? `${actor} · ${details}` : actor;
}

function DetailsButton({ record }: { record: AuditRecord }) {
  return (
    // TEMPORÁRIO: levar para os detalhes da ação quando eles existirem.
    <button
      type="button"
      aria-label={`Ver detalhes: ${AUDIT_ACTION_LABEL[record.action]}, ${describe(record)}`}
      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-sm text-gray-800 hover:bg-table-header"
    >
      <ChevronRight aria-hidden className="size-5" />
    </button>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
      <ShieldCheck aria-hidden className="size-10 text-muted-foreground" />
      <p className="font-bold text-primary">Nenhuma ação encontrada</p>
      <p className="text-sm text-muted-foreground">
        Tente ajustar a busca ou os filtros.
      </p>
    </div>
  );
}

export function AuditTable({ items }: AuditTableProps) {
  const hasItems = items.length > 0;

  return (
    <section
      aria-labelledby={TITLE_ID}
      className={cn(
        hasItems &&
          "md:overflow-hidden md:rounded-lg md:border md:border-card-border md:bg-card",
      )}
    >
      <h2
        id={TITLE_ID}
        className={cn(
          "mb-3 text-base font-bold text-gray-800",
          hasItems && "md:mb-0 md:px-4 md:pt-4",
        )}
      >
        Lista de ações
      </h2>

      {hasItems ? (
        <>
          <div className="hidden md:block">
            <Table aria-labelledby={TITLE_ID}>
              <TableHeader>
                <TableRow className="border-row-divider hover:bg-transparent">
                  <TableHead className={cn(HEAD_CLASS, "text-left")}>Ação</TableHead>
                  <TableHead className={cn(HEAD_CLASS, "w-48 text-center")}>Período</TableHead>
                  <TableHead className="w-14">
                    <span className="sr-only">Detalhes</span>
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {items.map((record) => (
                  <TableRow
                    key={record.id}
                    className="border-row-divider hover:bg-table-header/50"
                  >
                    <TableCell className={CELL_CLASS}>
                      <div className="flex items-center gap-3">
                        <AuditActionIcon action={record.action} />

                        <div className="min-w-0">
                          <p className="font-bold text-foreground">
                            {AUDIT_ACTION_LABEL[record.action]}
                          </p>
                          <p className="text-sm text-muted-foreground">{describe(record)}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-center font-semibold text-gray-800")}>
                      {formatRelativeDateTime(record.occurredAt)}
                    </TableCell>
                    <TableCell className="w-14 px-2 py-3">
                      <DetailsButton record={record} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <ul className="space-y-3 md:hidden">
            {items.map((record) => (
              <li
                key={record.id}
                className="flex items-center gap-3 rounded-lg border border-card-border bg-card p-4"
              >
                <AuditActionIcon action={record.action} />

                <div className="min-w-0 flex-1">
                  <p className="break-words font-bold text-foreground">
                    {AUDIT_ACTION_LABEL[record.action]}
                  </p>
                  <p className="mt-1 break-words text-sm text-muted-foreground">
                    {describe(record)}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-gray-800">
                    {formatRelativeDateTime(record.occurredAt)}
                  </p>
                </div>

                <DetailsButton record={record} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}
