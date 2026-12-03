import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ClipboardCheck } from "lucide-react";

import { formatDate } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { PendingAnalysis } from "@/types/dashboard";

type PendingAnalysesProps = {
  items: PendingAnalysis[];
};

const HEAD_CLASS = "h-12 px-4 text-center font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "h-15 px-4 text-center whitespace-normal";

type AnalyzeButtonProps = {
  item: PendingAnalysis;
  className?: string;
};

function AnalyzeButton({ item, className }: AnalyzeButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      // TEMPORÁRIO: levar para a tela de análise quando ela existir.
      aria-label={`Analisar ${item.document} da obra ${item.work}`}
      className={cn(
        "cursor-pointer rounded-sm border-[1.5px] border-blue-600 bg-card px-3 text-xs text-blue-600 hover:bg-blue-600/10 hover:text-blue-600",
        className,
      )}
    >
      Analisar
    </Button>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
      <ClipboardCheck aria-hidden className="size-10 text-green-500" />
      <p className="font-bold text-primary">Nenhuma análise pendente</p>
      <p className="text-sm text-muted-foreground">
        Você está em dia! Novos documentos enviados aparecerão aqui.
      </p>
    </div>
  );
}

export function PendingAnalyses({ items }: PendingAnalysesProps) {
  if (items.length === 0) {
    return <EmptyState />;
  }
  
  return (
    <>
      <div className="hidden overflow-hidden rounded-lg border border-card-border bg-card md:block">
        <Table>
          <TableHeader className="bg-table-header">
            <TableRow className="border-row-divider hover:bg-transparent">
              <TableHead className={HEAD_CLASS}>Obra</TableHead>
              <TableHead className={HEAD_CLASS}>Documento</TableHead>
              <TableHead className={HEAD_CLASS}>Empresa</TableHead>
              <TableHead className={HEAD_CLASS}>Enviado em</TableHead>
              <TableHead className={HEAD_CLASS}>Ação</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id} className="border-row-divider hover:bg-table-header/50">
                <TableCell className={cn(CELL_CLASS, "font-bold text-primary")}>
                  {item.work}
                </TableCell>
                <TableCell className={cn(CELL_CLASS, "text-foreground")}>
                  {item.document}
                </TableCell>
                <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                  {item.company}
                </TableCell>
                <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                  {formatDate(item.sentAt)}
                </TableCell>
                <TableCell className={CELL_CLASS}>
                  <AnalyzeButton item={item} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="space-y-3 md:hidden">
        {items.map((item) => (
          <li
            key={item.id}
            className="rounded-lg border border-card-border bg-card p-4"
          >
            <p className="font-bold text-primary">{item.work}</p>

            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              <dt className="text-muted-foreground">Documento</dt>
              <dd className="text-foreground">{item.document}</dd>

              <dt className="text-muted-foreground">Empresa</dt>
              <dd className="text-gray-800">{item.company}</dd>

              <dt className="text-muted-foreground">Enviado em</dt>
              <dd className="text-gray-800">{formatDate(item.sentAt)}</dd>
            </dl>

            <AnalyzeButton item={item} className="mt-4 h-9 w-full" />
          </li>
        ))}
      </ul>
    </>
  );
}