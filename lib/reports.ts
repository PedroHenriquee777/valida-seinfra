import { MOCK_REPORTS } from "@/lib/mock-data";
import type { ReportRecord, ReportStatus, ReportType } from "@/types/report";

export const REPORT_TYPE_LABEL: Record<ReportType, string> = {
    work_documents: "Doc. Obra",
    works_by_period: "Período Obras",
    documents_by_period: "Doc. Período",
};

export const REPORT_STATUS_LABEL: Record<ReportStatus, string> = {
    ready: "Pronto",
    error: "Erro",
};

// temporario: substituir pela chamada à API
export async function getReports(): Promise<ReportRecord[]> {
    return MOCK_REPORTS;
}
