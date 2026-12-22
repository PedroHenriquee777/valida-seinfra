import { FileText } from "lucide-react";

import { DocumentStatusBadge } from "./document-status-badge";
import { Button } from "../ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { DocumentStatus, ProcessDocument } from "@/types/process";

type ProcessDocumentsTableProps = {
    items: ProcessDocument[];
};

const TITLE_ID = "process-documents-title";

const HEAD_CLASS = "h-12 px-4 font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "h-13 px-4 break-words whitespace-normal";

const NEEDS_EVALUATION: DocumentStatus[] = ["awaiting_correction", "rejected"];

type DocumentActionProps = {
    document: ProcessDocument;
    className?: string;
};

function DocumentAction({ document, className }: DocumentActionProps) {
    const evaluate = NEEDS_EVALUATION.includes(document.status);
    const label = evaluate ? "Avaliar" : "Ver";

    return (
        // TEMPORÁRIO: levar para a tela do documento quando ela existir.
        <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label={`${label} documento ${document.name}`}
            className={cn(
                "h-8 w-18 cursor-pointer rounded-sm border-[1.5px] border-blue-600 text-sm",
                evaluate
                    ? "bg-blue-600 text-white hover:bg-blue-600/90 hover:text-white"
                    : "bg-card text-blue-600 hover:bg-blue-600/10 hover:text-blue-600",
                className,
            )}
        >
            {label}
        </Button>
    );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
            <FileText aria-hidden className="size-10 text-muted-foreground" />
            <p className="font-bold text-primary">Nenhum documento obrigatório</p>
        </div>
    );
}

export function ProcessDocumentsTable({ items }: ProcessDocumentsTableProps) {
    return (
        <section aria-labelledby={TITLE_ID}>
            <h2 id={TITLE_ID} className="mb-4 text-lg font-bold text-primary">
                Documentos obrigatórios
            </h2>

            {items.length > 0 ? (
                <>
                    <div className="hidden overflow-hidden rounded-lg border border-card-border bg-card md:block">
                        <Table aria-labelledby={TITLE_ID}>
                            <TableHeader className="bg-table-header">
                                <TableRow className="border-row-divider hover:bg-transparent">
                                    <TableHead className={cn(HEAD_CLASS, "text-left")}>Documento</TableHead>
                                    <TableHead className={cn(HEAD_CLASS, "text-center")}>Status Geral</TableHead>
                                    <TableHead className={cn(HEAD_CLASS, "text-center")}>Ações</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {items.map((document) => (
                                    <TableRow
                                        key={document.id}
                                        className="border-row-divider hover:bg-table-header/50"
                                    >
                                        <TableCell className={cn(CELL_CLASS, "text-left font-bold text-foreground")}>
                                            {document.name}
                                        </TableCell>
                                        <TableCell className={cn(CELL_CLASS, "text-center")}>
                                            <DocumentStatusBadge status={document.status} />
                                        </TableCell>
                                        <TableCell className={cn(CELL_CLASS, "text-center")}>
                                            <DocumentAction document={document} />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    <ul className="space-y-3 md:hidden">
                        {items.map((document) => (
                            <li
                                key={document.id}
                                className="rounded-lg border border-card-border bg-card p-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <p className="min-w-0 break-words font-bold text-primary">{document.name}</p>
                                    <DocumentStatusBadge status={document.status} />
                                </div>

                                <DocumentAction document={document} className="mt-4 h-9 w-full" />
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
