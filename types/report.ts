export type ReportType = "work_documents" | "works_by_period" | "documents_by_period";

export type ReportStatus = "ready" | "error";

export type ReportRecord = {
  id: string;
  name: string;
  type: ReportType;
  generatedBy: string;
  // data de geração no formato AAAA-MM-DD
  generatedAt: string;
  status: ReportStatus;
};
