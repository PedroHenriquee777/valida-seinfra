import { Construction, Eye, FileText, Pencil } from "lucide-react";

import { WorkStatusBadge } from "@/components/works/work-status-badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { Work } from "@/types/work";

type WorksTableProps = {
  items: Work[];
};

const TITLE_ID = "works-list-title";

const HEAD_CLASS = "h-12 px-4 font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "h-12.5 px-4 whitespace-normal";

const ACTIONS = [
  { label: "Visualizar", icon: Eye },
  { label: "Editar", icon: Pencil },
  { label: "Documentos", icon: FileText },
] as const;

type WorkActionsProps = {
  work: Work;
  className?: string;
};

function WorkActions({ work, className }: WorkActionsProps) {
  return (
    <div className={cn("flex items-center justify-end gap-2", className)}>
      {ACTIONS.map(({ label, icon: Icon }) => (
        <Button
          key={label}
          type="button"
          variant="outline"
          size="icon"
          // TEMPORÁRIO: levar para as telas da obra quando elas existirem.
          aria-label={`${label} obra ${work.code}`}
          title={label}
          className="h-8 w-11 cursor-pointer rounded-sm border-[1.5px] border-blue-600 bg-card text-blue-600 hover:bg-blue-600/10 hover:text-blue-600"
        >
          <Icon aria-hidden className="size-5" />
        </Button>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
      <Construction aria-hidden className="size-10 text-muted-foreground" />
      <p className="font-bold text-primary">Nenhuma obra encontrada</p>
      <p className="text-sm text-muted-foreground">
        Tente ajustar a pesquisa, a data ou a empresa selecionada.
      </p>
    </div>
  );
}

export function WorksTable({ items }: WorksTableProps) {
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
        Obras
      </h2>

      {hasItems ? (
        <>
          <div className="hidden md:block">
            <Table aria-labelledby={TITLE_ID}>
              <TableHeader>
                <TableRow className="border-row-divider hover:bg-transparent">
                  <TableHead className={cn(HEAD_CLASS, "text-left")}>Nº da obra</TableHead>
                  <TableHead className={cn(HEAD_CLASS, "text-center")}>Título</TableHead>
                  <TableHead className={cn(HEAD_CLASS, "text-center")}>Empresa</TableHead>
                  <TableHead className={cn(HEAD_CLASS, "text-center")}>Status</TableHead>
                  <TableHead className={cn(HEAD_CLASS, "text-right")}>Ações</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {items.map((work) => (
                  <TableRow
                    key={work.id}
                    className="border-row-divider hover:bg-table-header/50"
                  >
                    <TableCell
                      className={cn(CELL_CLASS, "text-left font-bold text-foreground")}
                    >
                      {work.code}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-center text-gray-800")}>
                      {work.title}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-center text-gray-800")}>
                      {work.company.name}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-center")}>
                      <WorkStatusBadge status={work.status} />
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-right")}>
                      <WorkActions work={work} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <ul className="space-y-3 md:hidden">
            {items.map((work) => (
              <li
                key={work.id}
                className="rounded-lg border border-card-border bg-card p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 font-bold break-words text-primary">{work.code}</p>
                  <WorkStatusBadge status={work.status} />
                </div>

                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                  <dt className="text-muted-foreground">Título</dt>
                  <dd className="text-gray-800">{work.title}</dd>

                  <dt className="text-muted-foreground">Empresa</dt>
                  <dd className="text-gray-800">{work.company.name}</dd>
                </dl>

                <WorkActions work={work} className="mt-4 justify-start" />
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