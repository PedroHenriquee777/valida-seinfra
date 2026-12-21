import type { LucideIcon } from "lucide-react";

export type ReportType = "work_documents" | "works_by_period" | "documents_by_period";

export type ReportStatus = "ready" | "error";

export type ReportRecord = {
  id: string;
  name: string;
  type: ReportType;
  generatedBy: string;
  generatedAt: string;
  status: ReportStatus;
};

export type ReportTypeCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  color: "blue" | "green" | "purple";
};

