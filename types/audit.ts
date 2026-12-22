export type AuditAction =
  | "approval"
  | "rejection"
  | "correction_request"
  | "document_submission"
  | "process_creation"
  | "data_change";

export type AuditActionFilter = AuditAction | "";

export type AuditPeriod = "7d" | "30d" | "90d" | "all";

export type AuditRecord = {
  id: string;
  action: AuditAction;
  actor: string;
  process?: string;
  work?: string;
  company?: string;
  document?: string;
  occurredAt: string;
};