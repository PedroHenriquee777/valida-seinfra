import { ShieldCheck } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AUDIT_ACTION_LABEL } from "@/lib/audit";
import { formatDateTime } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { AuditRecord } from "@/types/audit";

type AuditTableProps = {
  items: AuditRecord[];
};

const TITLE_ID = "audit-list-title";

const HEAD_CLASS = "h-12 px-4 font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "px-4 py-3 break-words whitespace-normal";

// "Processo · Empresa · por Fulano", omitindo o que não se aplica à ação
function describe({ process, company, actor }: AuditRecord) {
  return [process, company]
    .filter((value) => value !== "-")
    .concat(`por ${actor}`)
    .join(" · ");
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
                  <TableHead className={cn(HEAD_CLASS, "text-left")}>Ações</TableHead>
                  <TableHead className={cn(HEAD_CLASS, "w-48 text-right")}>Data</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {items.map((record) => (
                  <TableRow
                    key={record.id}
                    className="border-row-divider hover:bg-table-header/50"
                  >
                    <TableCell className={CELL_CLASS}>
                      <p className="font-bold text-foreground">
                        {AUDIT_ACTION_LABEL[record.action]}
                      </p>
                      <p className="text-sm text-muted-foreground">{describe(record)}</p>
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-right text-gray-800")}>
                      {formatDateTime(record.occurredAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <ul className="space-y-3 md:hidden">
            {items.map((record) => (
              <li key={record.id} className="rounded-lg border border-card-border bg-card p-4">
                <p className="break-words font-bold text-primary">
                  {AUDIT_ACTION_LABEL[record.action]}
                </p>
                <p className="mt-1 break-words text-sm text-muted-foreground">
                  {describe(record)}
                </p>
                <p className="mt-3 text-sm text-gray-800">{formatDateTime(record.occurredAt)}</p>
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
