import { ArrowDownToLine, Eye, FileText, RefreshCw } from "lucide-react";

import { RowActionButton } from "@/components/shared/row-action-button";
import { ReportStatusBadge } from "@/components/reports/report-status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatters";
import { REPORT_TYPE_LABEL } from "@/lib/reports";
import { cn } from "@/lib/utils";
import type { ReportRecord } from "@/types/report";

type ReportsTableProps = {
  items: ReportRecord[];
};

const TITLE_ID = "reports-list-title";

const HEAD_CLASS = "h-12 px-4 text-center font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "h-14 px-4 text-center break-words whitespace-normal";

// o report define a acao exibida (baixar quando esta pronto, gerar novamente quando ha erro)
// e o rotulo acessivel com o nome do relatorio. com a api, o id sera usado para baixar,
// gerar novamente ou visualizar. por enquanto os botoes nao tem acao.
function ReportActions({ report, className }: { report: ReportRecord; className?: string }) {
  const isReady = report.status === "ready";

  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <RowActionButton
        icon={isReady ? ArrowDownToLine : RefreshCw}
        title={isReady ? "Baixar" : "Gerar novamente"}
        label={`${isReady ? "Baixar" : "Gerar novamente"} relatório ${report.name}`}
      />
      <RowActionButton
        icon={Eye}
        title="Visualizar"
        label={`Visualizar relatório ${report.name}`}
      />
    </div>
  );
}

export function ReportsTable({ items }: ReportsTableProps) {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="md:overflow-hidden md:rounded-lg md:border md:border-card-border md:bg-card"
    >
      <h2
        id={TITLE_ID}
        className="mb-3 text-base font-bold text-gray-800 md:mb-0 md:px-4 md:pt-4"
      >
        Relatórios
      </h2>

      {items.length > 0 ? (
        <>
          <div className="hidden md:block">
            <Table aria-labelledby={TITLE_ID}>
              <TableHeader>
                <TableRow className="border-row-divider hover:bg-transparent">
                  <TableHead className={cn(HEAD_CLASS, "text-left")}>Relatório</TableHead>
                  <TableHead className={cn(HEAD_CLASS, "text-left")}>Tipo</TableHead>
                  <TableHead className={cn(HEAD_CLASS, "text-left")}>Gerado por</TableHead>
                  <TableHead className={HEAD_CLASS}>Data</TableHead>
                  <TableHead className={HEAD_CLASS}>Status</TableHead>
                  <TableHead className={cn(HEAD_CLASS, "text-right")}>Ações</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {items.map((report) => (
                  <TableRow key={report.id} className="border-row-divider hover:bg-table-header/50">
                    <TableCell className={cn(CELL_CLASS, "text-left font-bold text-foreground")}>
                      <span className="block max-w-44">{report.name}</span>
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-left text-gray-800")}>
                      {REPORT_TYPE_LABEL[report.type]}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-left text-gray-800")}>
                      {report.generatedBy}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                      {formatDate(report.generatedAt)}
                    </TableCell>
                    <TableCell className={CELL_CLASS}>
                      <ReportStatusBadge status={report.status} />
                    </TableCell>
                    <TableCell className={CELL_CLASS}>
                      <ReportActions report={report} className="justify-end" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <ul className="space-y-3 md:hidden">
            {items.map((report) => (
              <li key={report.id} className="rounded-lg border border-card-border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 break-words font-bold text-primary">{report.name}</p>
                  <ReportStatusBadge status={report.status} />
                </div>

                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                  <dt className="text-muted-foreground">Tipo</dt>
                  <dd className="text-gray-800">{REPORT_TYPE_LABEL[report.type]}</dd>

                  <dt className="text-muted-foreground">Gerado por</dt>
                  <dd className="text-gray-800">{report.generatedBy}</dd>

                  <dt className="text-muted-foreground">Data</dt>
                  <dd className="text-gray-800">{formatDate(report.generatedAt)}</dd>
                </dl>

                <ReportActions report={report} className="mt-4 justify-start" />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
          <FileText aria-hidden className="size-10 text-muted-foreground" />
          <p className="font-bold text-primary">Nenhum relatório gerado</p>
        </div>
      )}
    </section>
  );
}
