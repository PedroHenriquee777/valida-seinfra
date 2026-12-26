import { normalizeText } from "@/lib/formatters";
import { MOCK_PROCESSES } from "@/lib/mock-data";
import type {
    DocumentStatus,
    HistoryEvent,
    HistoryEventFilter,
    HistoryEventType,
    HistoryStatus,
    ProcessDocument,
    ProcessTab,
} from "@/types/process";

export const PROCESS_DOCUMENTS_PAGE_SIZE = 6;

export const DOCUMENT_STATUS_LABEL: Record<DocumentStatus, string> = {
    approved: "Aprovada",
    in_review: "Análise",
    pending: "Pendente",
    awaiting_correction: "Correção",
    rejected: "Reprovado",
};
export const HISTORY_EVENT_LABEL: Record<HistoryEventType, string> = {
    process_created: "Processo criado",
    certificate_sent: "Certidão enviada",
    fgts_sent: "FGTS enviado",
    correction_requested: "Correção solicitada",
    documents_approved: "Documentos aprovados",
};

export const HISTORY_EVENT_TYPES = Object.keys(HISTORY_EVENT_LABEL) as HistoryEventType[];

export const HISTORY_STATUS_LABEL: Record<HistoryStatus, string> = {
    approved: "Aprovado",
    sent: "Enviado",
    correction: "Correção",
};

export const PROCESS_TAB_LABEL: Record<ProcessTab, string> = {
    documents: "Documentos",
    history: "Históricos",
};

export const PROCESS_TAB_QUERY: Record<ProcessTab, string> = {
    documents: "documentos",
    history: "historico",
};

export const PROCESS_TABS = Object.keys(PROCESS_TAB_LABEL) as ProcessTab[];

type GetProcessDocumentsResult = {
    work: string;
    items: ProcessDocument[];
    total: number;
    page: number;
    totalPages: number;
};

//temporario: substituir pela chamada à API (paginação no backend)
export async function getProcessDocuments(
    processId: string,
    page: number,
): Promise<GetProcessDocumentsResult | null> {
    const process = MOCK_PROCESSES.find(({ id }) => id  === processId);

    if (!process) return null;

    const total = process.documents.length;
    const totalPages = Math.max(1, Math.ceil(total / PROCESS_DOCUMENTS_PAGE_SIZE));

    const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1
    const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);

    const start = (currentPage - 1) * PROCESS_DOCUMENTS_PAGE_SIZE;

    return {
        work: process.work,
        items: process.documents.slice(start, start + PROCESS_DOCUMENTS_PAGE_SIZE),
        total,
        page: currentPage,
        totalPages,
    };
}

type GetProcessHistoryParams = {
    search: string;
    type: HistoryEventFilter;
};

//temporario: substituir pela chamada à API (busca no backend)
export async function getProcessHistory(
    processId: string,
    { search, type }: GetProcessHistoryParams,
): Promise<HistoryEvent[]> {
    const process = MOCK_PROCESSES.find(({ id }) => id === processId);
    const term = normalizeText(search);

    return (process?.history ?? []).filter((event) => {
        const matchesType = type === "" || event.type === type;

        const matchesSearch =
            term === "" ||
            normalizeText(event.title).includes(term) ||
            normalizeText(event.author).includes(term);

        return matchesType && matchesSearch;
    });
}
