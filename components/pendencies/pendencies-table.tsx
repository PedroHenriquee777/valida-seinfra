import { AlarmClock, Eye } from "lucide-react";

import { PendencyStatusBadge } from "./pendency-status-badge";
import { RowActionButton } from "../shared/row-action-button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Pendency } from "@/types/pendency";

type PendenciesTableProps = {
    items: Pendency[];
};

const TITLE_ID = "pendencies-list-title";

const HEAD_CLASS = "h-12 px-4 text-center font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "h-12.5 px-4 text-center break-words whitespace-normal";

function PendencyAction({ pendency }: { pendency: Pendency}) {
    return (
        // TEMPORÁRIO: levar para a tela da pendência quando ela existir.
        <RowActionButton
            icon={Eye}
            title="Visualizar"
            label={`Visualizar pendência do processo ${pendency.process}`}
        />
    );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
            <AlarmClock aria-hidden className="size-10 text-muted-foreground"/>
            <p className="font-bold text-primary">Nenhuma pendência encontrada</p>
            <p className="text-sm text-muted-foreground">Tente ajustar a busca ou os filtros.</p>
        </div>
    );
}

export function PendenciesTable({ items }: PendenciesTableProps) {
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
                Lista de pendências
            </h2>

            {hasItems ? (
                <>
                    <div className="hidden md:block">
                        <Table aria-labelledby={TITLE_ID}>
                            <TableHeader>
                                <TableRow className="border-row-divider hover:bg-transparent">
                                    <TableHead className={cn(HEAD_CLASS, "text-left")}>Processo</TableHead>
                                    <TableHead className={HEAD_CLASS}>Setor</TableHead>
                                    <TableHead className={HEAD_CLASS}>Respons.</TableHead>
                                    <TableHead className={HEAD_CLASS}>Motivo</TableHead>
                                    <TableHead className={HEAD_CLASS}>Data</TableHead>
                                    <TableHead className={HEAD_CLASS}>Status</TableHead>
                                    <TableHead className={HEAD_CLASS}>Ações</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {items.map((pendency) => (
                                    <TableRow
                                        key={pendency.id}
                                        className="border-row-divider hover:bg-table-header/50"
                                    >
                                        <TableCell
                                            className={cn(CELL_CLASS, "text-left font-bold text-foreground")}
                                        >
                                            {pendency.process}
                                        </TableCell>
                                        <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                                            {pendency.department}
                                        </TableCell>
                                        <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                                            {pendency.assignee}
                                        </TableCell>
                                        <TableCell className={cn(CELL_CLASS, "font-bold text-foreground")}>
                                            {pendency.reason}
                                        </TableCell>
                                        <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                                            {formatDate(pendency.date)}
                                        </TableCell>
                                        <TableCell className={CELL_CLASS}>
                                            <PendencyStatusBadge status={pendency.status} />
                                        </TableCell>
                                        <TableCell className={CELL_CLASS}>
                                            <PendencyAction pendency={pendency} />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    <ul className="space-y-3 md:hidden">
                        {items.map((pendency) => (
                            <li
                                key={pendency.id}
                                className="rounded-lg border border-card-border bg-card p-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <p className="min-w-0 break-words font-bold text-primary">
                                        {pendency.process}
                                    </p>
                                    <PendencyStatusBadge status={pendency.status} />
                                </div>

                                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                                    <dt className="text-muted-foreground">Setor</dt>
                                    <dd className="min-w-0 break-words text-gray-800">{pendency.department}</dd>

                                    <dt className="text-muted-foreground">Respons.</dt>
                                    <dd className="min-w-0 break-words text-gray-800">{pendency.assignee}</dd>

                                    <dt className="text-muted-foreground">Motivo</dt>
                                    <dd className="min-w-0 break-words text-gray-800">{pendency.reason}</dd>

                                    <dt className="text-muted-foreground">Data</dt>
                                    <dd className="text-gray-800">{formatDate(pendency.date)}</dd>
                                </dl>

                                <div className="mt-4">
                                    <PendencyAction pendency={pendency} />
                                </div>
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

