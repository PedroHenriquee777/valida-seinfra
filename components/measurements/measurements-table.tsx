import { Eye, FileText, PencilRuler } from "lucide-react";

import { RowActionButton } from "@/components/shared/row-action-button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Measurement } from "@/types/measurement";

type MeasurementsTableProps = {
    items: Measurement[];
};

const TITLE_ID = "measurements-list-title";

const HEAD_CLASS = "h-12 px-4 text-center font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "h-12.5 px-4 text-center whitespace-normal";

const ACTIONS = [
    { label: "Visualizar", icon: Eye },
    { label: "Documentos", icon: FileText },
] as const;

function formatNumber (value: number) {
    return `Medição ${String(value).padStart(2, "0")}`;
}

type MeasurementActionsProps = {
    measurement: Measurement;
    className?: string;
};

function MeasurementActions({ measurement, className }: MeasurementActionsProps) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      {ACTIONS.map(({ label, icon }) => (
        // TEMPORÁRIO: levar para as telas da medição quando elas existirem.
        <RowActionButton
          key={label}
          icon={icon}
          title={label}
          label={`${label} ${formatNumber(measurement.number)} da obra ${measurement.work.title}`}
        />
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
      <PencilRuler aria-hidden className="size-10 text-muted-foreground" />
      <p className="font-bold text-primary">Nenhuma medição encontrada</p>
      <p className="text-sm text-muted-foreground">
        Tente escolher outra obra ou outra data.
      </p>
    </div>
  );
}

export function MeasurementsTable({ items }: MeasurementsTableProps) {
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
        Medições
      </h2>

      {hasItems ? (
        <>
          <div className="hidden md:block">
            <Table aria-labelledby={TITLE_ID}>
              <TableHeader>
                <TableRow className="border-row-divider hover:bg-transparent">
                  <TableHead className={cn(HEAD_CLASS, "text-left")}>Nº da medição</TableHead>
                  <TableHead className={HEAD_CLASS}>Obra</TableHead>
                  <TableHead className={HEAD_CLASS}>Data</TableHead>
                  <TableHead className={HEAD_CLASS}>Valor acumulado</TableHead>
                  <TableHead className={HEAD_CLASS}>Ações</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {items.map((measurement) => (
                  <TableRow
                    key={measurement.id}
                    className="border-row-divider hover:bg-table-header/50"
                  >
                    <TableCell
                      className={cn(CELL_CLASS, "text-left font-bold text-foreground")}
                    >
                      {formatNumber(measurement.number)}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                      {measurement.work.title}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                      {formatDate(measurement.date)}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                      {formatCurrency(measurement.accumulatedValue)}
                    </TableCell>
                    <TableCell className={CELL_CLASS}>
                      <MeasurementActions measurement={measurement} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <ul className="space-y-3 md:hidden">
            {items.map((measurement) => (
              <li
                key={measurement.id}
                className="rounded-lg border border-card-border bg-card p-4"
              >
                <p className="font-bold text-primary">
                  {formatNumber(measurement.number)}
                </p>

                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                  <dt className="text-muted-foreground">Obra</dt>
                  <dd className="min-w-0 break-words text-gray-800">
                    {measurement.work.title}
                  </dd>

                  <dt className="text-muted-foreground">Data</dt>
                  <dd className="text-gray-800">{formatDate(measurement.date)}</dd>

                  <dt className="text-muted-foreground">Valor acumulado</dt>
                  <dd className="text-gray-800">
                    {formatCurrency(measurement.accumulatedValue)}
                  </dd>
                </dl>

                <MeasurementActions
                  measurement={measurement}
                  className="mt-4 justify-start"
                />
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